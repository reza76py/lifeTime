from django.urls import path
from .views import UserProfileView, Level1InputView

urlpatterns = [
    # Create user profile (age, life expectancy)
    path("user-profile/", UserProfileView.as_view(), name="user-profile"),

    # Submit / update Level 1 inputs and get computed result
    path(
        "level1/<int:user_id>/",
        Level1InputView.as_view(),
        name="level1-input",
    ),
]
