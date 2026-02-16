"""
Management command to populate the database with real restaurant data.
Usage: python manage.py seed
"""

from django.core.management.base import BaseCommand
from api.models import User, Category, Offer, Restaurant, MenuItem, PromoCode


class Command(BaseCommand):
    help = "Seed the database with initial QuickBite data"

    def handle(self, *args, **options):
        self.stdout.write("Seeding database...")

        # ── Global Categories ────────────────────────────
        cats = [
            ("Pizza", ""),  ("Burger", ""),  ("Sushi", ""),  ("Indian", ""),
            ("Chinese", ""), ("Salad", ""),   ("Dessert", ""), ("Biryani", ""),
        ]
        cat_objs = {}
        for name, icon in cats:
            obj, _ = Category.objects.get_or_create(
                name=name, restaurant=None,
                defaults={"icon": icon, "is_active": True},
            )
            cat_objs[name] = obj
        self.stdout.write(self.style.SUCCESS(f"  [OK] {len(cats)} categories"))

        # ── Offers ────────────────────────────────────
        offers_data = [
            {"title": "50% OFF", "subtitle": "up to Rs.100", "code": "WELCOME50", "bg_color": "primary"},
            {"title": "FREE Delivery", "subtitle": "on orders above Rs.199", "code": "FREEDEL", "bg_color": "secondary"},
            {"title": "Rs.75 OFF", "subtitle": "on first order", "code": "NEW75", "bg_color": "accent"},
        ]
        for o in offers_data:
            Offer.objects.get_or_create(code=o["code"], defaults=o)
        self.stdout.write(self.style.SUCCESS(f"  [OK] {len(offers_data)} offers"))

        # ── Promo Codes ──────────────────────────────
        promos = [
            {"code": "WELCOME50", "discount_type": "percentage", "discount_value": 50, "min_order_amount": 200, "is_active": True},
            {"code": "FLAT100", "discount_type": "flat", "discount_value": 100, "min_order_amount": 500, "is_active": True},
            {"code": "FREEDEL", "discount_type": "flat", "discount_value": 50, "min_order_amount": 199, "is_active": True},
        ]
        for p in promos:
            PromoCode.objects.get_or_create(code=p["code"], defaults=p)
        self.stdout.write(self.style.SUCCESS(f"  [OK] {len(promos)} promo codes"))

        # ── Restaurants + Menus ───────────────────────
        restaurant_data = [
            {
                "name": "Pizza Paradise",
                "image": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop",
                "description": "Authentic wood-fired pizzas and Italian favorites",
                "address": "12 MG Road, Bangalore",
                "cuisine": ["Italian", "Pizza"],
                "rating": 4.5, "review_count": 1240,
                "delivery_time": "25-30 min", "delivery_fee": 30,
                "distance": "1.2 km", "is_veg": False, "price_for_two": 400,
                "offers": ["50% OFF up to Rs.100"],
                "menu": [
                    {"name": "Margherita Pizza", "description": "Classic tomato, mozzarella, fresh basil", "price": 249, "image": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&h=200&fit=crop", "category": "Pizza", "is_veg": True, "rating": 4.5, "is_popular": True},
                    {"name": "Pepperoni Pizza", "description": "Loaded pepperoni with mozzarella", "price": 349, "image": "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300&h=200&fit=crop", "category": "Pizza", "is_veg": False, "rating": 4.7, "is_popular": True},
                    {"name": "Garlic Bread", "description": "Crispy garlic bread with herbs", "price": 129, "image": "https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?w=300&h=200&fit=crop", "category": "Dessert", "is_veg": True, "rating": 4.2},
                    {"name": "BBQ Chicken Pizza", "description": "Smoky BBQ chicken with onions", "price": 399, "image": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=200&fit=crop", "category": "Pizza", "is_veg": False, "rating": 4.6, "is_popular": True},
                    {"name": "Tiramisu", "description": "Classic Italian coffee dessert", "price": 199, "image": "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300&h=200&fit=crop", "category": "Dessert", "is_veg": True, "rating": 4.8},
                    {"name": "Farmhouse Pizza", "description": "Loaded with fresh vegetables and cheese", "price": 299, "image": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=200&fit=crop", "category": "Pizza", "is_veg": True, "rating": 4.4},
                    {"name": "Cheesy Pasta", "description": "Penne in creamy cheese sauce", "price": 229, "image": "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=300&h=200&fit=crop", "category": "Italian", "is_veg": True, "rating": 4.3},
                ],
            },
            {
                "name": "Sushi Sensations",
                "image": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&h=400&fit=crop",
                "description": "Premium Japanese sushi and authentic cuisine",
                "address": "45 Indiranagar, Bangalore",
                "cuisine": ["Japanese", "Sushi"],
                "rating": 4.8, "review_count": 890,
                "delivery_time": "30-40 min", "delivery_fee": 50,
                "distance": "2.5 km", "is_veg": False, "price_for_two": 800,
                "offers": ["FREE delivery"],
                "menu": [
                    {"name": "Salmon Nigiri", "description": "Fresh Atlantic salmon on seasoned rice", "price": 299, "image": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=300&h=200&fit=crop", "category": "Sushi", "is_veg": False, "rating": 4.9, "is_popular": True},
                    {"name": "California Roll", "description": "Crab, avocado, cucumber", "price": 349, "image": "https://images.unsplash.com/photo-1553621042-f6e147245754?w=300&h=200&fit=crop", "category": "Sushi", "is_veg": False, "rating": 4.6},
                    {"name": "Miso Soup", "description": "Traditional Japanese miso soup with tofu and wakame", "price": 149, "image": "https://images.unsplash.com/photo-1607301405390-d831c242f59b?w=300&h=200&fit=crop", "category": "Salad", "is_veg": True, "rating": 4.3},
                    {"name": "Dragon Roll", "description": "Shrimp tempura, eel, avocado", "price": 449, "image": "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=300&h=200&fit=crop", "category": "Sushi", "is_veg": False, "rating": 4.7, "is_popular": True},
                    {"name": "Edamame", "description": "Steamed soybeans with sea salt", "price": 129, "image": "https://images.unsplash.com/photo-1564834744159-ff0ea41ba4b9?w=300&h=200&fit=crop", "category": "Salad", "is_veg": True, "rating": 4.2},
                ],
            },
            {
                "name": "Spice Garden",
                "image": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&h=400&fit=crop",
                "description": "Authentic North Indian vegetarian cuisine",
                "address": "78 JP Nagar, Bangalore",
                "cuisine": ["Indian", "North Indian"],
                "rating": 4.3, "review_count": 2100,
                "delivery_time": "20-25 min", "delivery_fee": 20,
                "distance": "0.8 km", "is_veg": True, "price_for_two": 350,
                "offers": ["Rs.75 OFF on first order"],
                "menu": [
                    {"name": "Paneer Butter Masala", "description": "Rich creamy tomato gravy with soft paneer cubes", "price": 249, "image": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&h=200&fit=crop", "category": "Indian", "is_veg": True, "rating": 4.5, "is_popular": True},
                    {"name": "Dal Makhani", "description": "Slow-cooked black lentils in creamy butter sauce", "price": 199, "image": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&h=200&fit=crop", "category": "Indian", "is_veg": True, "rating": 4.4},
                    {"name": "Garlic Naan", "description": "Freshly baked naan with garlic and coriander", "price": 49, "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop", "category": "Indian", "is_veg": True, "rating": 4.6},
                    {"name": "Palak Paneer", "description": "Cottage cheese in spinach gravy", "price": 229, "image": "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=300&h=200&fit=crop", "category": "Indian", "is_veg": True, "rating": 4.3, "is_popular": True},
                    {"name": "Jeera Rice", "description": "Basmati rice tempered with cumin seeds", "price": 99, "image": "https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=300&h=200&fit=crop", "category": "Biryani", "is_veg": True, "rating": 4.1},
                    {"name": "Gulab Jamun", "description": "Deep-fried dumplings soaked in sugar syrup", "price": 89, "image": "https://images.unsplash.com/photo-1666190050275-d65e8cf5f6bf?w=300&h=200&fit=crop", "category": "Dessert", "is_veg": True, "rating": 4.7},
                ],
            },
            {
                "name": "Burger Barn",
                "image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop",
                "description": "Gourmet burgers and craft shakes",
                "address": "23 Koramangala, Bangalore",
                "cuisine": ["American", "Burgers"],
                "rating": 4.1, "review_count": 760,
                "delivery_time": "15-20 min", "delivery_fee": 25,
                "distance": "0.5 km", "is_veg": False, "price_for_two": 300,
                "offers": [],
                "menu": [
                    {"name": "Classic Cheeseburger", "description": "Juicy beef patty with cheddar, lettuce, tomato", "price": 199, "image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop", "category": "Burger", "is_veg": False, "rating": 4.3, "is_popular": True},
                    {"name": "Crispy Chicken Burger", "description": "Crunchy fried chicken with mayo and coleslaw", "price": 179, "image": "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=300&h=200&fit=crop", "category": "Burger", "is_veg": False, "rating": 4.2, "is_popular": True},
                    {"name": "Veggie Supreme Burger", "description": "Grilled veggie patty with avocado and cheese", "price": 169, "image": "https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?w=300&h=200&fit=crop", "category": "Burger", "is_veg": True, "rating": 4.0},
                    {"name": "Loaded Fries", "description": "Crispy fries topped with cheese sauce", "price": 149, "image": "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300&h=200&fit=crop", "category": "Burger", "is_veg": True, "rating": 4.4},
                    {"name": "Chocolate Shake", "description": "Rich chocolate milkshake with whipped cream", "price": 129, "image": "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=300&h=200&fit=crop", "category": "Dessert", "is_veg": True, "rating": 4.5},
                ],
            },
            {
                "name": "Dragon Wok",
                "image": "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=600&h=400&fit=crop",
                "description": "Authentic Chinese and Pan-Asian cuisine",
                "address": "56 HSR Layout, Bangalore",
                "cuisine": ["Chinese", "Asian"],
                "rating": 4.4, "review_count": 1560,
                "delivery_time": "25-35 min", "delivery_fee": 35,
                "distance": "1.8 km", "is_veg": False, "price_for_two": 450,
                "offers": ["20% OFF"],
                "menu": [
                    {"name": "Kung Pao Chicken", "description": "Spicy diced chicken with peanuts and vegetables", "price": 279, "image": "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=300&h=200&fit=crop", "category": "Chinese", "is_veg": False, "rating": 4.5, "is_popular": True},
                    {"name": "Veg Manchurian", "description": "Crispy vegetable balls in tangy sauce", "price": 199, "image": "https://images.unsplash.com/photo-1645696301019-35adcc18b253?w=300&h=200&fit=crop", "category": "Chinese", "is_veg": True, "rating": 4.2},
                    {"name": "Hakka Noodles", "description": "Stir-fried noodles with vegetables and soy sauce", "price": 179, "image": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&h=200&fit=crop", "category": "Chinese", "is_veg": True, "rating": 4.3, "is_popular": True},
                    {"name": "Fried Rice", "description": "Classic fried rice with eggs and vegetables", "price": 169, "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300&h=200&fit=crop", "category": "Chinese", "is_veg": False, "rating": 4.1},
                    {"name": "Spring Rolls", "description": "Crispy rolls stuffed with vegetables", "price": 149, "image": "https://images.unsplash.com/photo-1548507200-b4e4e100a5fe?w=300&h=200&fit=crop", "category": "Chinese", "is_veg": True, "rating": 4.4},
                    {"name": "Hot & Sour Soup", "description": "Spicy and tangy soup with mushrooms and tofu", "price": 119, "image": "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=300&h=200&fit=crop", "category": "Chinese", "is_veg": True, "rating": 4.0},
                ],
            },
            {
                "name": "Green Bowl",
                "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop",
                "description": "Healthy salads, bowls, and fresh juices",
                "address": "9 Whitefield, Bangalore",
                "cuisine": ["Healthy", "Salads"],
                "rating": 4.6, "review_count": 430,
                "delivery_time": "15-20 min", "delivery_fee": 15,
                "distance": "0.3 km", "is_veg": True, "price_for_two": 350,
                "offers": ["FREE delivery"],
                "menu": [
                    {"name": "Quinoa Power Bowl", "description": "Quinoa with roasted vegetables, avocado, and tahini dressing", "price": 299, "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=200&fit=crop", "category": "Salad", "is_veg": True, "rating": 4.7, "is_popular": True},
                    {"name": "Classic Caesar Salad", "description": "Romaine lettuce, croutons, parmesan, caesar dressing", "price": 199, "image": "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=300&h=200&fit=crop", "category": "Salad", "is_veg": True, "rating": 4.4},
                    {"name": "Greek Salad", "description": "Cucumber, tomato, olives, feta cheese, olive oil", "price": 229, "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=300&h=200&fit=crop", "category": "Salad", "is_veg": True, "rating": 4.5, "is_popular": True},
                    {"name": "Avocado Toast", "description": "Sourdough toast with smashed avocado and cherry tomatoes", "price": 179, "image": "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=300&h=200&fit=crop", "category": "Salad", "is_veg": True, "rating": 4.3},
                    {"name": "Smoothie Bowl", "description": "Acai berry smoothie with granola, banana, and berries", "price": 249, "image": "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=300&h=200&fit=crop", "category": "Dessert", "is_veg": True, "rating": 4.6},
                ],
            },
        ]

        for rdata in restaurant_data:
            menu = rdata.pop("menu")
            r, created = Restaurant.objects.get_or_create(
                name=rdata["name"],
                defaults=rdata,
            )
            if created:
                for m in menu:
                    cat_name = m.pop("category", "")
                    cat = cat_objs.get(cat_name)
                    MenuItem.objects.create(restaurant=r, category=cat, **m)

        self.stdout.write(self.style.SUCCESS(f"  [OK] {len(restaurant_data)} restaurants with menus"))

        # ── Admin user ────────────────────────────────
        if not User.objects.filter(email="admin@quickbite.com").exists():
            User.objects.create_superuser(
                username="admin@quickbite.com",
                email="admin@quickbite.com",
                password="admin123",
                first_name="Admin",
                last_name="QuickBite",
                role="admin",
            )
            self.stdout.write(self.style.SUCCESS("  [OK] Admin user (admin@quickbite.com / admin123)"))

        # ── Delivery Partner ─────────────────────────
        if not User.objects.filter(email="driver@quickbite.com").exists():
            driver = User.objects.create_user(
                username="driver@quickbite.com",
                email="driver@quickbite.com",
                password="driver123",
                first_name="Ravi",
                last_name="Kumar",
                role="delivery",
                mobile="9876543210",
            )
            from api.models import DeliveryProfile
            DeliveryProfile.objects.create(
                user=driver,
                vehicle_type="Bike",
                license_number="KA01AB1234",
            )
            self.stdout.write(self.style.SUCCESS("  [OK] Delivery partner (driver@quickbite.com / driver123)"))

        self.stdout.write(self.style.SUCCESS("\nDone! Database seeded successfully."))
