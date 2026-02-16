from django.urls import path
from . import views

urlpatterns = [
    # Auth
    path("auth/register/", views.RegisterView.as_view(), name="register"),
    path("auth/login/", views.LoginView.as_view(), name="login"),
    path("auth/logout/", views.logout_view, name="logout"),
    path("auth/profile/", views.ProfileView.as_view(), name="profile"),

    # Addresses
    path("addresses/", views.AddressListCreateView.as_view(), name="address-list"),
    path("addresses/<uuid:pk>/", views.AddressDeleteView.as_view(), name="address-delete"),

    # Catalog
    path("categories/", views.CategoryListView.as_view(), name="category-list"),
    path("offers/", views.OfferListView.as_view(), name="offer-list"),
    path("restaurants/", views.RestaurantListView.as_view(), name="restaurant-list"),
    path("restaurants/<uuid:pk>/", views.RestaurantDetailView.as_view(), name="restaurant-detail"),
    path("restaurants/<uuid:pk>/menu/", views.RestaurantMenuView.as_view(), name="restaurant-menu"),

    # Cart
    path("cart/", views.CartView.as_view(), name="cart"),
    path("cart/items/", views.CartItemView.as_view(), name="cart-items"),

    # Orders
    path("orders/", views.OrderListCreateView.as_view(), name="order-list"),
    path("orders/all/", views.AllOrdersView.as_view(), name="order-all"),
    path("orders/<uuid:pk>/", views.OrderDetailView.as_view(), name="order-detail"),
    path("orders/<uuid:pk>/assign/", views.assign_delivery_partner, name="order-assign"),
    path("orders/<uuid:pk>/status-history/", views.order_status_history, name="order-status-history"),

    # Delivery
    path("delivery-profile/", views.DeliveryProfileView.as_view(), name="delivery-profile"),
    path("delivery-profile/location/", views.update_partner_location, name="partner-location"),

    # Payments
    path("payments/", views.PaymentListView.as_view(), name="payment-list"),

    # Promo Codes
    path("promo-codes/", views.PromoCodeListView.as_view(), name="promo-list"),
    path("promo-codes/apply/", views.apply_promo, name="promo-apply"),

    # Reviews
    path("reviews/", views.ReviewListCreateView.as_view(), name="review-list"),

    # Notifications
    path("notifications/", views.NotificationListView.as_view(), name="notification-list"),
    path("notifications/<uuid:pk>/read/", views.mark_notification_read, name="notification-read"),

    # API Keys
    path("api-keys/", views.ApiKeyListCreateDeleteView.as_view(), name="apikey-list"),
    path("api-keys/<uuid:pk>/", views.ApiKeyDeleteView.as_view(), name="apikey-delete"),

    # Admin
    path("admin/stats/", views.admin_stats, name="admin-stats"),
]
