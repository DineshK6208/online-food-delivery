# Views package
from .auth import RegisterView, LoginView, logout_view, ProfileView, AddressListCreateView, AddressDeleteView
from .catalog import CategoryListView, OfferListView, RestaurantListView, RestaurantDetailView, RestaurantMenuView
from .cart import CartView, CartItemView
from .order import OrderListCreateView, OrderDetailView, assign_delivery_partner, AllOrdersView, order_status_history
from .delivery import DeliveryProfileView, update_partner_location
from .payment import PaymentListView, PromoCodeListView, apply_promo
from .review import ReviewListCreateView
from .notification import NotificationListView, mark_notification_read
from .admin import ApiKeyListCreateDeleteView, ApiKeyDeleteView, admin_stats

__all__ = [
    "RegisterView", "LoginView", "logout_view", "ProfileView",
    "AddressListCreateView", "AddressDeleteView",
    "CategoryListView", "OfferListView", "RestaurantListView", "RestaurantDetailView", "RestaurantMenuView",
    "CartView", "CartItemView",
    "OrderListCreateView", "OrderDetailView", "assign_delivery_partner", "AllOrdersView", "order_status_history",
    "DeliveryProfileView", "update_partner_location",
    "PaymentListView", "PromoCodeListView", "apply_promo",
    "ReviewListCreateView",
    "NotificationListView", "mark_notification_read",
    "ApiKeyListCreateDeleteView", "ApiKeyDeleteView", "admin_stats",
]
