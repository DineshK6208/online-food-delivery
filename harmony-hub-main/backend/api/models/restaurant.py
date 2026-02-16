import uuid
from django.db import models
from django.conf import settings


class Restaurant(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="owned_restaurants",
        limit_choices_to={"role": "manager"},
    )
    name = models.CharField(max_length=255)
    description = models.TextField(blank=True, default="")
    address = models.TextField(blank=True, default="")
    image = models.URLField(blank=True, default="")
    lat = models.DecimalField(max_digits=10, decimal_places=7, null=True, blank=True)
    lng = models.DecimalField(max_digits=10, decimal_places=7, null=True, blank=True)
    rating = models.FloatField(default=0)
    is_approved = models.BooleanField(default=True)

    # Frontend-compat fields
    cuisine = models.JSONField(default=list, help_text="List of cuisine tags")
    review_count = models.PositiveIntegerField(default=0)
    delivery_time = models.CharField(max_length=50, default="30-40 min")
    delivery_fee = models.PositiveIntegerField(default=30)
    distance = models.CharField(max_length=20, default="1.0 km")
    is_veg = models.BooleanField(default=False)
    is_open = models.BooleanField(default=True)
    price_for_two = models.PositiveIntegerField(default=400)
    offers = models.JSONField(default=list, help_text="Offer descriptions")

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-rating"]

    def __str__(self):
        return self.name


class Category(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    restaurant = models.ForeignKey(
        Restaurant,
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name="categories",
    )
    name = models.CharField(max_length=100)
    is_active = models.BooleanField(default=True)
    icon = models.CharField(max_length=10, blank=True, default="")
    image = models.URLField(blank=True, default="")

    class Meta:
        verbose_name_plural = "categories"
        ordering = ["name"]

    def __str__(self):
        return self.name


class Offer(models.Model):
    title = models.CharField(max_length=100)
    subtitle = models.CharField(max_length=200)
    code = models.CharField(max_length=50, unique=True)
    bg_color = models.CharField(max_length=50, default="primary")

    def __str__(self):
        return f"{self.title} ({self.code})"


class MenuItem(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    restaurant = models.ForeignKey(
        Restaurant, on_delete=models.CASCADE, related_name="menu_items"
    )
    category = models.ForeignKey(
        Category,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="menu_items",
    )
    name = models.CharField(max_length=255)
    description = models.TextField(blank=True, default="")
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    is_veg = models.BooleanField(default=True)
    is_available = models.BooleanField(default=True)
    image_url = models.URLField(blank=True, default="")
    # Frontend-compat fields
    image = models.URLField(blank=True, default="")
    rating = models.DecimalField(max_digits=3, decimal_places=1, default=0)
    is_popular = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-is_popular", "name"]

    def __str__(self):
        return f"{self.name} — {self.restaurant.name}"
