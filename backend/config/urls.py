from django.contrib import admin
from django.urls import path, include


urlpatterns = [

    # =================================================
    # ADMIN
    # =================================================

    path(
        "admin/",
        admin.site.urls
    ),


    # =================================================
    # ACCOUNT APIs
    # =================================================

    path(
        "api/accounts/",
        include("accounts.urls")
    ),


    # =================================================
    # PLANNER APIs
    # =================================================

    path(
        "api/planner/",
        include("planner.urls")
    ),

]