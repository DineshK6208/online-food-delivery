from rest_framework import generics, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.utils import timezone
from api.models import Payment, PromoCode, OrderPromo, Order
from api.serializers import PaymentSerializer, PromoCodeSerializer, OrderPromoSerializer


class PaymentListView(generics.ListAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = PaymentSerializer

    def get_queryset(self):
        return Payment.objects.filter(order__customer=self.request.user)


class PromoCodeListView(generics.ListCreateAPIView):
    permission_classes = [permissions.AllowAny]
    serializer_class = PromoCodeSerializer

    def get_queryset(self):
        return PromoCode.objects.filter(is_active=True)

    def get_permissions(self):
        if self.request.method == "POST":
            return [permissions.IsAuthenticated()]
        return [permissions.AllowAny()]


@api_view(["POST"])
@permission_classes([permissions.IsAuthenticated])
def apply_promo(request):
    code = request.data.get("code", "").strip()
    order_id = request.data.get("orderId")

    try:
        promo = PromoCode.objects.get(code=code, is_active=True)
    except PromoCode.DoesNotExist:
        return Response({"detail": "Invalid promo code"}, status=400)

    if promo.expiry_date and promo.expiry_date < timezone.now():
        return Response({"detail": "Promo code expired"}, status=400)

    try:
        order = Order.objects.get(id=order_id, customer=request.user)
    except Order.DoesNotExist:
        return Response({"detail": "Order not found"}, status=404)

    if OrderPromo.objects.filter(order=order).exists():
        return Response({"detail": "Promo already applied"}, status=400)

    if float(order.total_amount) < float(promo.min_order_amount):
        return Response(
            {"detail": f"Minimum order amount is {promo.min_order_amount}"},
            status=400,
        )

    if promo.discount_type == "percentage":
        discount = float(order.total_amount) * float(promo.discount_value) / 100
    else:
        discount = float(promo.discount_value)

    order_promo = OrderPromo.objects.create(
        order=order, promo_code=promo, discount_amount=discount
    )
    order.discount_amount = discount
    order.final_amount = float(order.total_amount) - discount + float(order.delivery_charge)
    order.save()

    return Response(OrderPromoSerializer(order_promo).data, status=201)
