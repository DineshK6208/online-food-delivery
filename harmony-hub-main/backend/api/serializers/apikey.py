from rest_framework import serializers
from api.models import ApiKey


class ApiKeySerializer(serializers.ModelSerializer):
    class Meta:
        model = ApiKey
        fields = ["id", "key", "name", "created_at"]
        read_only_fields = ["id", "key", "created_at"]

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["id"] = str(data["id"])
        data["createdAt"] = data.pop("created_at")
        return data

    def create(self, validated_data):
        return ApiKey.objects.create(
            user=self.context["request"].user,
            name=validated_data["name"],
        )
