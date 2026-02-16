from rest_framework import serializers
from django.contrib.auth import authenticate
from api.models import User, Address


class RegisterSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=255)
    email = serializers.EmailField()
    phone = serializers.CharField(max_length=20, required=False, default="")
    password = serializers.CharField(min_length=6, write_only=True)

    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("An account with this email already exists")
        return value

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data["email"],
            email=validated_data["email"],
            password=validated_data["password"],
            first_name=validated_data["name"].split()[0] if validated_data["name"] else "",
            last_name=" ".join(validated_data["name"].split()[1:]) if len(validated_data["name"].split()) > 1 else "",
            phone=validated_data.get("phone", ""),
            mobile=validated_data.get("phone", ""),
            role="customer",
        )
        return user


class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    def validate(self, data):
        user = authenticate(username=data["email"], password=data["password"])
        if not user:
            if not User.objects.filter(email=data["email"]).exists():
                raise serializers.ValidationError({"email": "No account found with this email"})
            raise serializers.ValidationError({"password": "Incorrect password"})
        data["user"] = user
        return data


class AddressSerializer(serializers.ModelSerializer):
    class Meta:
        model = Address
        fields = [
            "id", "address_line", "city", "pincode", "lat", "lng",
            "is_default", "full_name", "phone", "line1", "line2", "created_at",
        ]
        read_only_fields = ["id", "created_at"]

    def to_representation(self, instance):
        data = super().to_representation(instance)
        return {
            "id": str(data["id"]),
            "fullName": data["full_name"] or "",
            "phone": data["phone"] or "",
            "line1": data["line1"] or data["address_line"] or "",
            "line2": data["line2"] or "",
            "city": data["city"] or "",
            "pincode": data["pincode"] or "",
            "addressLine": data["address_line"] or "",
            "lat": data["lat"],
            "lng": data["lng"],
            "isDefault": data["is_default"],
        }


class UserSerializer(serializers.ModelSerializer):
    name = serializers.SerializerMethodField()
    addresses = AddressSerializer(many=True, read_only=True)

    class Meta:
        model = User
        fields = ["id", "name", "email", "phone", "mobile", "role", "date_joined", "addresses"]
        read_only_fields = ["id", "email", "role", "date_joined"]

    def get_name(self, obj):
        return obj.get_full_name() or obj.username

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["id"] = str(data["id"])
        data["createdAt"] = data.pop("date_joined")
        return data
