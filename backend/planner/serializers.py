from rest_framework import serializers

from .models import (
    Task,
    StudySession,
    FocusSession,
)


# =====================================================
# TASK SERIALIZER
# =====================================================

class TaskSerializer(serializers.ModelSerializer):

    dueDate = serializers.DateField(
        source="due_date"
    )

    class Meta:

        model = Task

        fields = [
            "id",
            "text",
            "dueDate",
            "completed",
            "created_at",
        ]

        read_only_fields = [
            "id",
            "created_at",
        ]


# =====================================================
# STUDY SESSION SERIALIZER
# =====================================================

class StudySessionSerializer(serializers.ModelSerializer):

    startTime = serializers.TimeField(
        source="start_time"
    )

    endTime = serializers.TimeField(
        source="end_time"
    )

    class Meta:

        model = StudySession

        fields = [
            "id",
            "subject",
            "date",
            "startTime",
            "endTime",
            "completed",
            "created_at",
        ]

        read_only_fields = [
            "id",
            "created_at",
        ]


# =====================================================
# FOCUS SESSION SERIALIZER
# =====================================================

class FocusSessionSerializer(serializers.ModelSerializer):

    startedAt = serializers.DateTimeField(
        source="started_at",
        required=False
    )

    class Meta:

        model = FocusSession

        fields = [
            "id",
            "duration",
            "startedAt",
            "completed",
        ]

        read_only_fields = [
            "id",
        ]