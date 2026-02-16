from rest_framework import generics, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from api.models import DeliveryProfile, PartnerLocation
from api.serializers import DeliveryProfileSerializer, PartnerLocationSerializer


class DeliveryProfileView(generics.GenericAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = DeliveryProfileSerializer

    def get(self, request):
        try:
            profile = DeliveryProfile.objects.get(user=request.user)
            return Response(DeliveryProfileSerializer(profile).data)
        except DeliveryProfile.DoesNotExist:
            return Response({"detail": "No delivery profile"}, status=404)

    def post(self, request):
        profile, created = DeliveryProfile.objects.get_or_create(
            user=request.user,
            defaults={
                "vehicle_type": request.data.get("vehicleType", ""),
                "license_number": request.data.get("licenseNumber", ""),
            }
        )
        if not created:
            profile.vehicle_type = request.data.get("vehicleType", profile.vehicle_type)
            profile.license_number = request.data.get("licenseNumber", profile.license_number)
            profile.save()
        return Response(DeliveryProfileSerializer(profile).data, status=201 if created else 200)


@api_view(["PATCH"])
@permission_classes([permissions.IsAuthenticated])
def update_partner_location(request):
    location, _ = PartnerLocation.objects.get_or_create(partner=request.user)
    location.lat = request.data.get("lat", location.lat)
    location.lng = request.data.get("lng", location.lng)
    location.save()
    return Response(PartnerLocationSerializer(location).data)
