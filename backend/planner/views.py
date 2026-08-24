from django.utils import timezone

from rest_framework import status
from rest_framework.authentication import TokenAuthentication
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import (
    Task,
    StudySession,
    FocusSession,
)

from .serializers import (
    TaskSerializer,
    StudySessionSerializer,
    FocusSessionSerializer,
)


# =====================================================
# TASK LIST + CREATE
# =====================================================

class TaskListCreateView(APIView):

    authentication_classes = [
        TokenAuthentication
    ]

    permission_classes = [
        IsAuthenticated
    ]

    # -------------------------------------------------
    # GET TASKS
    # -------------------------------------------------

    def get(self, request):

        tasks = Task.objects.filter(
            user=request.user
        ).order_by(
            "due_date",
            "-created_at"
        )

        serializer = TaskSerializer(
            tasks,
            many=True
        )

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )

    # -------------------------------------------------
    # CREATE TASK
    # -------------------------------------------------

    def post(self, request):

        # DEBUG: show data received from React
        print("\n========================================")
        print("TASK REQUEST DATA:")
        print(request.data)
        print("========================================")

        serializer = TaskSerializer(
            data=request.data
        )

        if serializer.is_valid():

            task = serializer.save(
                user=request.user
            )

            print("TASK CREATED SUCCESSFULLY:")
            print(task)

            return Response(
                TaskSerializer(task).data,
                status=status.HTTP_201_CREATED
            )

        # DEBUG: show exact serializer error
        print("\n========================================")
        print("TASK VALIDATION ERROR:")
        print(serializer.errors)
        print("========================================")

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


# =====================================================
# TASK DETAIL
# =====================================================

class TaskDetailView(APIView):

    authentication_classes = [
        TokenAuthentication
    ]

    permission_classes = [
        IsAuthenticated
    ]

    def get_object(
        self,
        request,
        task_id
    ):

        try:

            return Task.objects.get(
                id=task_id,
                user=request.user
            )

        except Task.DoesNotExist:

            return None

    # -------------------------------------------------
    # UPDATE TASK
    # -------------------------------------------------

    def patch(
        self,
        request,
        task_id
    ):

        task = self.get_object(
            request,
            task_id
        )

        if task is None:

            return Response(
                {
                    "error": "Task not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = TaskSerializer(
            task,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():

            task = serializer.save()

            return Response(
                TaskSerializer(task).data,
                status=status.HTTP_200_OK
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    # -------------------------------------------------
    # DELETE TASK
    # -------------------------------------------------

    def delete(
        self,
        request,
        task_id
    ):

        task = self.get_object(
            request,
            task_id
        )

        if task is None:

            return Response(
                {
                    "error": "Task not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        task.delete()

        return Response(
            status=status.HTTP_204_NO_CONTENT
        )


# =====================================================
# STUDY SESSION LIST + CREATE
# =====================================================

class StudySessionListCreateView(APIView):

    authentication_classes = [
        TokenAuthentication
    ]

    permission_classes = [
        IsAuthenticated
    ]

    # -------------------------------------------------
    # GET STUDY SESSIONS
    # -------------------------------------------------

    def get(self, request):

        sessions = StudySession.objects.filter(
            user=request.user
        ).order_by(
            "date",
            "start_time"
        )

        serializer = StudySessionSerializer(
            sessions,
            many=True
        )

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )

    # -------------------------------------------------
    # CREATE STUDY SESSION
    # -------------------------------------------------

    def post(self, request):

        # DEBUG: show data received from React
        print("\n========================================")
        print("SESSION REQUEST DATA:")
        print(request.data)
        print("========================================")

        serializer = StudySessionSerializer(
            data=request.data
        )

        if serializer.is_valid():

            session = serializer.save(
                user=request.user
            )

            print("SESSION CREATED SUCCESSFULLY:")
            print(session)

            return Response(
                StudySessionSerializer(
                    session
                ).data,
                status=status.HTTP_201_CREATED
            )

        # DEBUG: show exact serializer error
        print("\n========================================")
        print("SESSION VALIDATION ERROR:")
        print(serializer.errors)
        print("========================================")

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


# =====================================================
# STUDY SESSION DETAIL
# =====================================================

class StudySessionDetailView(APIView):

    authentication_classes = [
        TokenAuthentication
    ]

    permission_classes = [
        IsAuthenticated
    ]

    def get_object(
        self,
        request,
        session_id
    ):

        try:

            return StudySession.objects.get(
                id=session_id,
                user=request.user
            )

        except StudySession.DoesNotExist:

            return None

    # -------------------------------------------------
    # UPDATE STUDY SESSION
    # -------------------------------------------------

    def patch(
        self,
        request,
        session_id
    ):

        session = self.get_object(
            request,
            session_id
        )

        if session is None:

            return Response(
                {
                    "error": "Study session not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = StudySessionSerializer(
            session,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():

            session = serializer.save()

            return Response(
                StudySessionSerializer(
                    session
                ).data,
                status=status.HTTP_200_OK
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    # -------------------------------------------------
    # DELETE STUDY SESSION
    # -------------------------------------------------

    def delete(
        self,
        request,
        session_id
    ):

        session = self.get_object(
            request,
            session_id
        )

        if session is None:

            return Response(
                {
                    "error": "Study session not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        session.delete()

        return Response(
            status=status.HTTP_204_NO_CONTENT
        )


# =====================================================
# FOCUS SESSION
# =====================================================

class FocusSessionCreateView(APIView):

    authentication_classes = [
        TokenAuthentication
    ]

    permission_classes = [
        IsAuthenticated
    ]

    def post(self, request):

        data = request.data.copy()

        # If startedAt is not provided by React,
        # Django automatically uses the current time.
        if not data.get("startedAt"):

            data["startedAt"] = (
                timezone.now().isoformat()
            )

        serializer = FocusSessionSerializer(
            data=data
        )

        if serializer.is_valid():

            focus_session = serializer.save(
                user=request.user
            )

            return Response(
                FocusSessionSerializer(
                    focus_session
                ).data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )