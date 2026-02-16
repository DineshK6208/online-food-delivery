from rest_framework import generics, permissions
from rest_framework.response import Response
from api.models import Cart, CartItem, MenuItem
from api.serializers import CartSerializer, CartItemSerializer


class CartView(generics.GenericAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = CartSerializer

    def get(self, request):
        cart = Cart.objects.filter(user=request.user, is_active=True).prefetch_related("items").first()
        if not cart:
            return Response({"items": [], "isActive": False})
        return Response(CartSerializer(cart).data)

    def post(self, request):
        restaurant_id = request.data.get("restaurantId")
        if not restaurant_id:
            return Response({"detail": "restaurantId required"}, status=400)
        Cart.objects.filter(user=request.user, is_active=True).update(is_active=False)
        cart = Cart.objects.create(
            user=request.user,
            restaurant_id=restaurant_id,
            is_active=True,
        )
        return Response(CartSerializer(cart).data, status=201)

    def delete(self, request):
        Cart.objects.filter(user=request.user, is_active=True).update(is_active=False)
        return Response(status=204)


class CartItemView(generics.GenericAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        cart = Cart.objects.filter(user=request.user, is_active=True).first()
        if not cart:
            return Response({"detail": "No active cart"}, status=400)

        menu_item_id = request.data.get("menuItemId")
        quantity = int(request.data.get("quantity", 1))

        try:
            menu_item = MenuItem.objects.get(id=menu_item_id)
        except MenuItem.DoesNotExist:
            return Response({"detail": "Menu item not found"}, status=404)

        cart_item, created = CartItem.objects.get_or_create(
            cart=cart, menu_item=menu_item,
            defaults={"quantity": quantity, "price": menu_item.price},
        )
        if not created:
            cart_item.quantity += quantity
            cart_item.save()

        return Response(CartItemSerializer(cart_item).data, status=201)

    def delete(self, request):
        cart_item_id = request.data.get("cartItemId")
        if cart_item_id:
            CartItem.objects.filter(
                id=cart_item_id, cart__user=request.user, cart__is_active=True
            ).delete()
        return Response(status=204)
