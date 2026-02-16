from rest_framework import serializers
from api.models import (
    Order, OrderItem, OrderAddress, OrderStatusHistory,
    Restaurant, MenuItem, Payment,
)


class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ["id", "name", "item_name", "price", "quantity", "total_price", "image", "is_veg"]

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["id"] = str(data["id"])
        data["isVeg"] = data.pop("is_veg")
        data["itemName"] = data.pop("item_name")
        data["totalPrice"] = data.pop("total_price")
        if not data.get("name") and data.get("itemName"):
            data["name"] = data["itemName"]
        return data


class OrderAddressSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderAddress
        fields = ["id", "address_line", "city", "pincode", "lat", "lng"]
        read_only_fields = ["id"]

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["id"] = str(data["id"])
        data["addressLine"] = data.pop("address_line")
        return data


class OrderStatusHistorySerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderStatusHistory
        fields = ["id", "status", "changed_at"]
        read_only_fields = ["id", "changed_at"]

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["id"] = str(data["id"])
        data["changedAt"] = data.pop("changed_at")
        return data


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    restaurantName = serializers.CharField(source="restaurant.name", read_only=True)
    restaurantId = serializers.CharField(source="restaurant.id", read_only=True)
    userId = serializers.CharField(source="customer.id", read_only=True)
    deliveryPartnerId = serializers.CharField(
        source="partner.id", read_only=True, allow_null=True
    )
    status_history = OrderStatusHistorySerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            "id", "order_number", "userId", "restaurantId", "restaurantName", "items",
            "subtotal", "delivery_fee", "tax", "total", "status",
            "total_amount", "delivery_charge", "tax_amount", "discount_amount", "final_amount",
            "payment_method", "addr_full_name", "addr_phone", "addr_line1",
            "addr_line2", "addr_city", "addr_pincode", "deliveryPartnerId",
            "placed_at", "delivered_at", "cancelled_at",
            "created_at", "updated_at", "status_history",
        ]

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["id"] = str(data["id"])
        data["orderNumber"] = data.pop("order_number")
        data["deliveryFee"] = data.pop("delivery_fee")
        data["paymentMethod"] = data.pop("payment_method")
        data["totalAmount"] = data.pop("total_amount")
        data["deliveryCharge"] = data.pop("delivery_charge")
        data["taxAmount"] = data.pop("tax_amount")
        data["discountAmount"] = data.pop("discount_amount")
        data["finalAmount"] = data.pop("final_amount")
        data["placedAt"] = data.pop("placed_at")
        data["deliveredAt"] = data.pop("delivered_at")
        data["cancelledAt"] = data.pop("cancelled_at")
        data["createdAt"] = data.pop("created_at")
        data["updatedAt"] = data.pop("updated_at")
        data["statusHistory"] = data.pop("status_history")
        data["deliveryAddress"] = {
            "fullName": data.pop("addr_full_name"),
            "phone": data.pop("addr_phone"),
            "line1": data.pop("addr_line1"),
            "line2": data.pop("addr_line2"),
            "city": data.pop("addr_city"),
            "pincode": data.pop("addr_pincode"),
        }
        return data


class PlaceOrderSerializer(serializers.Serializer):
    restaurantId = serializers.CharField()
    items = serializers.ListField(child=serializers.DictField())
    subtotal = serializers.DecimalField(max_digits=10, decimal_places=2)
    deliveryFee = serializers.DecimalField(max_digits=10, decimal_places=2)
    tax = serializers.DecimalField(max_digits=10, decimal_places=2)
    total = serializers.DecimalField(max_digits=10, decimal_places=2)
    paymentMethod = serializers.ChoiceField(choices=["cod", "card", "upi"])
    deliveryAddress = serializers.DictField()

    def create(self, validated_data):
        from django.utils import timezone
        user = self.context["request"].user
        restaurant = Restaurant.objects.get(id=validated_data["restaurantId"])
        addr = validated_data["deliveryAddress"]

        order = Order.objects.create(
            customer=user,
            restaurant=restaurant,
            subtotal=validated_data["subtotal"],
            delivery_fee=validated_data["deliveryFee"],
            tax=validated_data["tax"],
            total=validated_data["total"],
            total_amount=validated_data["subtotal"],
            delivery_charge=validated_data["deliveryFee"],
            tax_amount=validated_data["tax"],
            final_amount=validated_data["total"],
            payment_method=validated_data["paymentMethod"],
            placed_at=timezone.now(),
            addr_full_name=addr.get("fullName", ""),
            addr_phone=addr.get("phone", ""),
            addr_line1=addr.get("line1", ""),
            addr_line2=addr.get("line2", ""),
            addr_city=addr.get("city", ""),
            addr_pincode=addr.get("pincode", ""),
        )

        OrderAddress.objects.create(
            order=order,
            address_line=f"{addr.get('line1', '')} {addr.get('line2', '')}".strip(),
            city=addr.get("city", ""),
            pincode=addr.get("pincode", ""),
        )
        OrderStatusHistory.objects.create(order=order, status="placed")
        Payment.objects.create(
            order=order,
            payment_method=validated_data["paymentMethod"],
            amount=validated_data["total"],
            status="pending",
        )

        for item_data in validated_data["items"]:
            menu_item = None
            menu_item_id = item_data.get("id")
            if menu_item_id:
                try:
                    menu_item = MenuItem.objects.get(id=menu_item_id)
                except (MenuItem.DoesNotExist, ValueError):
                    pass

            price = item_data.get("price", 0)
            quantity = item_data.get("quantity", 1)
            OrderItem.objects.create(
                order=order,
                menu_item=menu_item,
                name=item_data.get("name", ""),
                item_name=item_data.get("name", ""),
                price=price,
                quantity=quantity,
                total_price=float(price) * int(quantity),
                image=item_data.get("image", ""),
                is_veg=item_data.get("isVeg", True),
            )

        return order
