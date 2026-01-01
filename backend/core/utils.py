
# core/utils.py

DAYS_PER_YEAR = 365
WEEKS_PER_YEAR = 52

def calculate_level1(user, input_data):
    remaining_years = user.life_expectancy - user.age

    sleep_years = (
        input_data.sleep_hours_per_day * DAYS_PER_YEAR * remaining_years
    ) / (24 * DAYS_PER_YEAR)

    work_years = (
        input_data.work_hours_per_day *
        input_data.work_days_per_week *
        WEEKS_PER_YEAR *
        remaining_years
    ) / (24 * DAYS_PER_YEAR)

    commute_years = (
        input_data.commute_hours_per_workday *
        input_data.work_days_per_week *
        WEEKS_PER_YEAR *
        remaining_years
    ) / (24 * DAYS_PER_YEAR)

    routine_years = (
        input_data.daily_routine_hours * DAYS_PER_YEAR * remaining_years
    ) / (24 * DAYS_PER_YEAR)

    free_years = remaining_years - (
        sleep_years + work_years + commute_years + routine_years
    )

    return {
        "remaining_years": remaining_years,
        "sleep_years": sleep_years,
        "work_years": work_years,
        "commute_years": commute_years,
        "routine_years": routine_years,
        "free_years": max(free_years, 0),
    }