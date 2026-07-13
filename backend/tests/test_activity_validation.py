import pytest
from pydantic import ValidationError
from app.schemas.activity_schema import (
    CreateActivity,
    ActivityType,
)

def test_valid_quiz_activity():

    activity = CreateActivity(
        type=ActivityType.quiz_attempted,
        score=85,
    )

    assert activity.score == 85


def test_valid_non_quiz_activity():

    activity = CreateActivity(
        type=ActivityType.lesson_completed,
    )

    assert activity.score is None


def test_non_quiz_cannot_have_score():

    with pytest.raises(ValidationError):

        CreateActivity(
            type=ActivityType.lesson_completed,
            score=75,
        )


def test_quiz_requires_score():

    with pytest.raises(ValidationError):

        CreateActivity(
            type=ActivityType.quiz_attempted,
        )


def test_quiz_score_must_be_between_0_and_100():

    with pytest.raises(ValidationError):

        CreateActivity(
            type=ActivityType.quiz_attempted,
            score=150,
        )