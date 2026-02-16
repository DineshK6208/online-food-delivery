from rest_framework import serializers
from api.models import DeliveryProfile, PartnerLocation


class DeliveryProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = DeliveryProfile
        fields = ["id", "vehicle_type", "license_number", "is_available", "created_at"]
        read_only_fields = ["id", "created_at"]

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["id"] = str(data["id"])
        data["vehicleType"] = data.pop("vehicle_type")
        data["licenseNumber"] = data.pop("license_number")
        data["isAvailable"] = data.pop("is_available")
        data["createdAt"] = data.pop("created_at")
        return data


class PartnerLocationSerializer(serializers.ModelSerializer):
    class Meta:
        model = PartnerLocation
        fields = ["id", "lat", "lng", "updated_at"]
        read_only_fields = ["id", "updated_at"]

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["id"] = str(data["id"])
        data["updatedAt"] = data.pop("updated_at")
        return data
