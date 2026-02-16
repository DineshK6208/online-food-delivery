from django.contrib import admin
from .models import (
    User, Address, Category, Offer, Restaurant, MenuItem,
    Order, OrderItem, OrderAddress, OrderStatusHistory,
    Review, ApiKey,
    Cart, CartItem, DeliveryProfile, PartnerLocation,
    Payment, PromoCode, OrderPromo, Notification,
)


@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ["email", "get_full_name", "phone", "mobile", "role", "is_active", "date_joined"]
    list_filter = ["role", "is_active"]
    search_fields = ["email", "first_name", "last_name"]


@admin.register(Address)
class AddressAdmin(admin.ModelAdmin):
    list_display = ["user", "address_line", "city", "pincode", "is_default"]
    list_filter = ["is_default"]


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ["name", "restaurant", "is_active", "icon"]
    list_filter = ["is_active"]


@admin.register(Offer)
class OfferAdmin(admin.ModelAdmin):
    list_display = ["title", "code", "bg_color"]


@admin.register(Restaurant)
class RestaurantAdmin(admin.ModelAdmin):
    list_display = ["name", "owner", "rating", "is_approved", "is_open", "is_veg"]
    list_filter = ["is_approved", "is_open", "is_veg"]
    search_fields = ["name"]


@admin.register(MenuItem)
class MenuItemAdmin(admin.ModelAdmin):
    list_display = ["name", "restaurant", "price", "category", "is_veg", "is_available"]
    list_filter = ["is_veg", "is_available", "restaurant"]
    search_fields = ["name"]


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = ["name", "item_name", "price", "quantity", "total_price"]


class OrderAddressInline(admin.StackedInline):
    model = OrderAddress
    extra = 0


class OrderStatusHistoryInline(admin.TabularInline):
    model = OrderStatusHistory
    extra = 0
    readonly_fields = ["status", "changed_at"]


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ["order_number", "customer", "restaurant", "status", "final_amount", "created_at"]
    list_filter = ["status", "payment_method"]
    search_fields = ["order_number", "customer__email"]
    inlines = [OrderItemInline, OrderAddressInline, OrderStatusHistoryInline]


@admin.register(Cart)
class CartAdmin(admin.ModelAdmin):
    list_display = ["user", "restaurant", "is_active", "created_at"]
    list_filter = ["is_active"]


@admin.register(CartItem)
class CartItemAdmin(admin.ModelAdmin):
    list_display = ["cart", "menu_item", "quantity", "price"]


@admin.register(DeliveryProfile)
class DeliveryProfileAdmin(admin.ModelAdmin):
    list_display = ["user", "vehicle_type", "license_number", "is_available"]
    list_filter = ["is_available"]


@admin.register(PartnerLocation)
class PartnerLocationAdmin(admin.ModelAdmin):
    list_display = ["partner", "lat", "lng", "updated_at"]


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = ["order", "payment_method", "amount", "status", "created_at"]
    list_filter = ["status", "payment_method"]


@admin.register(PromoCode)
class PromoCodeAdmin(admin.ModelAdmin):
    list_display = ["code", "discount_type", "discount_value", "min_order_amount", "is_active"]
    list_filter = ["discount_type", "is_active"]


@admin.register(OrderPromo)
class OrderPromoAdmin(admin.ModelAdmin):
    list_display = ["order", "promo_code", "discount_amount"]


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ["customer", "restaurant", "rating", "created_at"]
    list_filter = ["rating"]


@admin.register(Notification)
class NotificationAdmin(admin.ModelAdmin):
    list_display = ["user", "title", "is_read", "created_at"]
    list_filter = ["is_read"]


@admin.register(ApiKey)
class ApiKeyAdmin(admin.ModelAdmin):
    list_display = ["name", "user", "key", "created_at"]
    readonly_fields = ["key"]
