from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404
from rest_framework.exceptions import ValidationError

from .models import UserProfile, Level1TimeInput, Level1ComputedResult
from .serializers import (
    UserProfileSerializer,
    Level1TimeInputSerializer,
    Level1ComputedResultSerializer,
)
from .utils import calculate_level1


class UserProfileView(APIView):

    def get(self, request):
        return Response(
            {"message": "POST age and life_expectancy to create a user profile."},
            status=status.HTTP_200_OK,
        )

    def post(self, request):
        serializer = UserProfileSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class Level1InputView(APIView):
    def post(self, request, user_id):
        user = UserProfile.objects.get(id=user_id)

        serializer = Level1TimeInputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        input_obj, _ = Level1TimeInput.objects.update_or_create(
            user=user,
            defaults=serializer.validated_data
        )

        result_data = calculate_level1(user, input_obj)

        result_obj, _ = Level1ComputedResult.objects.update_or_create(
            user=user,
            defaults=result_data
        )

        return Response(
            Level1ComputedResultSerializer(result_obj).data,
            status=status.HTTP_200_OK
        )