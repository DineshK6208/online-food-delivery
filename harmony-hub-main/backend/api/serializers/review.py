from rest_framework import serializers
from api.models import Review, Order


class ReviewSerializer(serializers.ModelSerializer):
    userName = serializers.CharField(source="customer.get_full_name", read_only=True)
    userId = serializers.CharField(source="customer.id", read_only=True)
    orderId = serializers.CharField(source="order.id", read_only=True)
    restaurantId = serializers.CharField(source="restaurant.id", read_only=True)
    partnerId = serializers.CharField(source="partner.id", read_only=True, allow_null=True)

    class Meta:
        model = Review
        fields = [
            "id", "orderId", "userId", "userName", "restaurantId", "partnerId",
            "rating", "comment", "created_at",
        ]

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["id"] = str(data["id"])
        data["createdAt"] = data.pop("created_at")
        return data


class CreateReviewSerializer(serializers.Serializer):
    orderId = serializers.CharField()
    rating = serializers.IntegerField(min_value=1, max_value=5)
    comment = serializers.CharField(allow_blank=True, default="")

    def validate_orderId(self, value):
        try:
            Order.objects.get(id=value)
        except Order.DoesNotExist:
            raise serializers.ValidationError("Order not found")
        if Review.objects.filter(order_id=value).exists():
            raise serializers.ValidationError("Already reviewed")
        return value

    def create(self, validated_data):
        user = self.context["request"].user
        order = Order.objects.get(id=validated_data["orderId"])
        review = Review.objects.create(
            order=order,
            customer=user,
            restaurant=order.restaurant,
            partner=order.partner,
            rating=validated_data["rating"],
            comment=validated_data["comment"],
        )
        return review
