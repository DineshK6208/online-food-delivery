from rest_framework import serializers
from api.models import Category, Offer, MenuItem, Restaurant


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["id", "name", "icon", "image", "is_active"]

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["id"] = str(data["id"])
        data["isActive"] = data.pop("is_active")
        return data


class OfferSerializer(serializers.ModelSerializer):
    class Meta:
        model = Offer
        fields = ["id", "title", "subtitle", "code", "bg_color"]

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["id"] = str(data["id"])
        data["bgColor"] = data.pop("bg_color")
        return data


class MenuItemSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source="category.name", read_only=True, default="General")

    class Meta:
        model = MenuItem
        fields = [
            "id", "name", "description", "price", "image", "image_url",
            "category", "category_name", "is_veg", "is_available", "rating", "is_popular",
        ]

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["id"] = str(data["id"])
        data["isVeg"] = data.pop("is_veg")
        data["isAvailable"] = data.pop("is_available")
        data["isPopular"] = data.pop("is_popular")
        data["rating"] = float(data["rating"])
        data["imageUrl"] = data.pop("image_url")
        data["category"] = data.pop("category_name") or "General"
        data.pop("category_name", None)
        if not data.get("image") and data.get("imageUrl"):
            data["image"] = data["imageUrl"]
        return data


class RestaurantSerializer(serializers.ModelSerializer):
    class Meta:
        model = Restaurant
        fields = [
            "id", "name", "description", "address", "image", "lat", "lng",
            "cuisine", "rating", "review_count", "is_approved",
            "delivery_time", "delivery_fee", "distance", "is_veg", "is_open",
            "price_for_two", "offers",
        ]

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["id"] = str(data["id"])
        data["reviewCount"] = data.pop("review_count")
        data["deliveryTime"] = data.pop("delivery_time")
        data["deliveryFee"] = data.pop("delivery_fee")
        data["isVeg"] = data.pop("is_veg")
        data["isOpen"] = data.pop("is_open")
        data["isApproved"] = data.pop("is_approved")
        data["priceForTwo"] = data.pop("price_for_two")
        data["rating"] = float(data["rating"])
        return data


class RestaurantDetailSerializer(RestaurantSerializer):
    menu_items = MenuItemSerializer(many=True, read_only=True)

    class Meta(RestaurantSerializer.Meta):
        fields = RestaurantSerializer.Meta.fields + ["menu_items"]

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["menuItems"] = data.pop("menu_items")
        return data
