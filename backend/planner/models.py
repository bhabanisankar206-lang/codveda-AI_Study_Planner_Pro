from django.db import models
from django.contrib.auth.models import User


class Task(models.Model):
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="tasks"
    )

    text = models.CharField(max_length=255)

    due_date = models.DateField()

    completed = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.text


class StudySession(models.Model):
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="study_sessions"
    )

    subject = models.CharField(max_length=255)

    date = models.DateField()

    start_time = models.TimeField()

    end_time = models.TimeField()

    completed = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.subject} - {self.date}"


class FocusSession(models.Model):
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="focus_sessions"
    )

    duration = models.PositiveIntegerField(
        help_text="Duration in minutes"
    )

    started_at = models.DateTimeField()

    completed = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.duration} minute focus session"