from django.db import models

class UserProfile(models.Model):
    age = models.PositiveIntegerField()
    life_expectancy = models.PositiveIntegerField(default=80)
    created_at = models.DateTimeField(auto_now_add=True)


class Level1TimeInput(models.Model):
    user = models.OneToOneField(UserProfile, on_delete=models.CASCADE)

    sleep_hours_per_day = models.FloatField()
    work_hours_per_day = models.FloatField()
    work_days_per_week = models.PositiveIntegerField()
    commute_hours_per_workday = models.FloatField()
    daily_routine_hours = models.FloatField()

    created_at = models.DateTimeField(auto_now_add=True)



class Level1ComputedResult(models.Model):
    user = models.OneToOneField(UserProfile, on_delete=models.CASCADE)

    remaining_years = models.FloatField()
    sleep_years = models.FloatField()
    work_years = models.FloatField()
    commute_years = models.FloatField()
    routine_years = models.FloatField()
    free_years = models.FloatField()

    updated_at = models.DateTimeField(auto_now=True)
