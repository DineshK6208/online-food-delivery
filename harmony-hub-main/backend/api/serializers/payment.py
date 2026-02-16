from rest_framework import serializers
from api.models import Payment, PromoCode, OrderPromo


class PaymentSerializer(serializers.ModelSerializer):
    orderId = serializers.CharField(source="order.id", read_only=True)

    class Meta:
        model = Payment
        fields = ["id", "orderId", "payment_method", "transaction_id", "amount", "status", "created_at"]
        read_only_fields = ["id", "created_at"]

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["id"] = str(data["id"])
        data["paymentMethod"] = data.pop("payment_method")
        data["transactionId"] = data.pop("transaction_id")
        data["createdAt"] = data.pop("created_at")
        return data


class PromoCodeSerializer(serializers.ModelSerializer):
    class Meta:
        model = PromoCode
        fields = [
            "id", "code", "discount_type", "discount_value",
            "min_order_amount", "expiry_date", "is_active",
        ]
        read_only_fields = ["id"]

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["id"] = str(data["id"])
        data["discountType"] = data.pop("discount_type")
        data["discountValue"] = data.pop("discount_value")
        data["minOrderAmount"] = data.pop("min_order_amount")
        data["expiryDate"] = data.pop("expiry_date")
        data["isActive"] = data.pop("is_active")
        return data


class OrderPromoSerializer(serializers.ModelSerializer):
    promoCode = serializers.CharField(source="promo_code.code", read_only=True)

    class Meta:
        model = OrderPromo
        fields = ["id", "order", "promo_code", "promoCode", "discount_amount"]
        read_only_fields = ["id"]

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["id"] = str(data["id"])
        data["discountAmount"] = data.pop("discount_amount")
        return data
