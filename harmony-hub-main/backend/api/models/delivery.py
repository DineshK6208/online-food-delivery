import uuid
from django.db import models
from django.conf import settings


class DeliveryProfile(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="delivery_profile"
    )
    vehicle_type = models.CharField(max_length=50, blank=True, default="")
    license_number = models.CharField(max_length=50, blank=True, default="")
    is_available = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Delivery: {self.user.email}"


class PartnerLocation(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    partner = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="location",
        limit_choices_to={"role": "delivery"},
    )
    lat = models.DecimalField(max_digits=10, decimal_places=7, default=0)
    lng = models.DecimalField(max_digits=10, decimal_places=7, default=0)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Location: {self.partner.email}"
