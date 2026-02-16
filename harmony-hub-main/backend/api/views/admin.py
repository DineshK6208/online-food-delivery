from rest_framework import generics, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.db.models import Sum, Avg
from api.models import ApiKey, Order, Review, Restaurant
from api.serializers import ApiKeySerializer


class ApiKeyListCreateDeleteView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = ApiKeySerializer

    def get_queryset(self):
        return ApiKey.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class ApiKeyDeleteView(generics.DestroyAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = ApiKeySerializer

    def get_queryset(self):
        return ApiKey.objects.filter(user=self.request.user)


@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def admin_stats(request):
    orders = Order.objects.all()
    total_orders = orders.count()
    total_revenue = orders.aggregate(s=Sum("total"))["s"] or 0
    delivered = orders.filter(status="delivered").count()
    avg_rating = Review.objects.aggregate(a=Avg("rating"))["a"]
    restaurant_count = Restaurant.objects.count()

    return Response({
        "totalOrders": total_orders,
        "totalRevenue": total_revenue,
        "deliveredOrders": delivered,
        "avgRating": round(avg_rating, 1) if avg_rating else None,
        "restaurantCount": restaurant_count,
    })
