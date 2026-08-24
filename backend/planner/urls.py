from django.urls import path

from .views import (
    TaskListCreateView,
    TaskDetailView,
    StudySessionListCreateView,
    StudySessionDetailView,
    FocusSessionCreateView,
)


urlpatterns = [

    # =================================================
    # TASKS
    # =================================================

    path(
        "tasks/",
        TaskListCreateView.as_view(),
        name="tasks"
    ),

    path(
        "tasks/<int:task_id>/",
        TaskDetailView.as_view(),
        name="task-detail"
    ),


    # =================================================
    # STUDY SESSIONS
    # =================================================

    path(
        "sessions/",
        StudySessionListCreateView.as_view(),
        name="sessions"
    ),

    path(
        "sessions/<int:session_id>/",
        StudySessionDetailView.as_view(),
        name="session-detail"
    ),


    # =================================================
    # FOCUS
    # =================================================

    path(
        "focus/",
        FocusSessionCreateView.as_view(),
        name="focus"
    ),

]