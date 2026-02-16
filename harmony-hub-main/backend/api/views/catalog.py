from rest_framework import generics, permissions
from api.models import Category, Offer, Restaurant, MenuItem
from api.serializers import (
    CategorySerializer, OfferSerializer,
    RestaurantSerializer, RestaurantDetailSerializer, MenuItemSerializer,
)


class CategoryListView(generics.ListAPIView):
    permission_classes = [permissions.AllowAny]
    serializer_class = CategorySerializer
    queryset = Category.objects.filter(is_active=True)


class OfferListView(generics.ListAPIView):
    permission_classes = [permissions.AllowAny]
    serializer_class = OfferSerializer
    queryset = Offer.objects.all()


class RestaurantListView(generics.ListAPIView):
    permission_classes = [permissions.AllowAny]
    serializer_class = RestaurantSerializer
    queryset = Restaurant.objects.filter(is_approved=True)


class RestaurantDetailView(generics.RetrieveAPIView):
    permission_classes = [permissions.AllowAny]
    serializer_class = RestaurantDetailSerializer
    queryset = Restaurant.objects.prefetch_related("menu_items")


class RestaurantMenuView(generics.ListAPIView):
    permission_classes = [permissions.AllowAny]
    serializer_class = MenuItemSerializer

    def get_queryset(self):
        return MenuItem.objects.filter(restaurant_id=self.kwargs["pk"], is_available=True)
