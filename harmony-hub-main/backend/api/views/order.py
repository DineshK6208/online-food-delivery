from rest_framework import status, generics, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.utils import timezone
from api.models import Order, OrderStatusHistory, User
from api.serializers import OrderSerializer, PlaceOrderSerializer, OrderStatusHistorySerializer


class OrderListCreateView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def get_serializer_class(self):
        if self.request.method == "POST":
            return PlaceOrderSerializer
        return OrderSerializer

    def get_queryset(self):
        return Order.objects.filter(customer=self.request.user).prefetch_related("items", "status_history")

    def create(self, request, *args, **kwargs):
        serializer = PlaceOrderSerializer(data=request.data, context={"request": request})
        serializer.is_valid(raise_exception=True)
        order = serializer.save()
        return Response(
            OrderSerializer(order).data,
            status=status.HTTP_201_CREATED,
        )


class OrderDetailView(generics.RetrieveUpdateAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = OrderSerializer

    def get_queryset(self):
        user = self.request.user
        if user.role in ("admin", "manager"):
            return Order.objects.all().prefetch_related("items", "status_history")
        return Order.objects.filter(customer=user).prefetch_related("items", "status_history")

    def patch(self, request, *args, **kwargs):
        order = self.get_object()
        new_status = request.data.get("status")
        if new_status:
            order.status = new_status
            order.save()
            OrderStatusHistory.objects.create(order=order, status=new_status)
            if new_status == "delivered":
                order.delivered_at = timezone.now()
                order.save()
            elif new_status == "cancelled":
                order.cancelled_at = timezone.now()
                order.save()
        return Response(OrderSerializer(order).data)


@api_view(["PATCH"])
@permission_classes([permissions.IsAuthenticated])
def assign_delivery_partner(request, pk):
    try:
        order = Order.objects.get(id=pk)
    except Order.DoesNotExist:
        return Response({"detail": "Not found"}, status=404)

    partner_id = request.data.get("deliveryPartnerId")
    new_status = request.data.get("status", "out_for_delivery")
    if partner_id:
        try:
            partner = User.objects.get(id=partner_id, role="delivery")
            order.partner = partner
        except User.DoesNotExist:
            order.partner = None

    order.status = new_status
    order.save()
    OrderStatusHistory.objects.create(order=order, status=new_status)
    return Response(OrderSerializer(order).data)


class AllOrdersView(generics.ListAPIView):
    """Admin-only: all orders across users."""
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = OrderSerializer

    def get_queryset(self):
        return Order.objects.all().prefetch_related("items", "status_history")


@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def order_status_history(request, pk):
    histories = OrderStatusHistory.objects.filter(order_id=pk)
    return Response(OrderStatusHistorySerializer(histories, many=True).data)
