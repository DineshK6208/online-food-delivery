from rest_framework import serializers
from api.models import Cart, CartItem


class CartItemSerializer(serializers.ModelSerializer):
    menuItemId = serializers.CharField(source="menu_item.id", read_only=True)
    menuItemName = serializers.CharField(source="menu_item.name", read_only=True)

    class Meta:
        model = CartItem
        fields = ["id", "menuItemId", "menuItemName", "quantity", "price", "created_at"]
        read_only_fields = ["id", "created_at"]

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["id"] = str(data["id"])
        data["createdAt"] = data.pop("created_at")
        return data


class CartSerializer(serializers.ModelSerializer):
    items = CartItemSerializer(many=True, read_only=True)
    restaurantName = serializers.CharField(source="restaurant.name", read_only=True)

    class Meta:
        model = Cart
        fields = ["id", "restaurant", "restaurantName", "is_active", "items", "created_at", "updated_at"]
        read_only_fields = ["id", "created_at", "updated_at"]

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["id"] = str(data["id"])
        data["restaurant"] = str(data["restaurant"])
        data["isActive"] = data.pop("is_active")
        data["createdAt"] = data.pop("created_at")
        data["updatedAt"] = data.pop("updated_at")
        return data
