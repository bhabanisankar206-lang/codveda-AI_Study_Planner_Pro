from django.contrib.auth.models import User

from rest_framework import serializers


# =====================================================
# REGISTER SERIALIZER
# =====================================================

class RegisterSerializer(
    serializers.ModelSerializer
):

    password = serializers.CharField(
        write_only=True,
        min_length=6
    )


    class Meta:

        model = User

        fields = [
            "username",
            "email",
            "password"
        ]


    # =================================================
    # VALIDATE EMAIL
    # =================================================

    def validate_email(
        self,
        value
    ):

        email = value.strip().lower()


        if User.objects.filter(
            email__iexact=email
        ).exists():

            raise serializers.ValidationError(
                "An account with this email already exists."
            )


        return email


    # =================================================
    # CREATE USER
    # =================================================

    def create(
        self,
        validated_data
    ):

        user = User.objects.create_user(
            username=validated_data[
                "username"
            ],
            email=validated_data[
                "email"
            ],
            password=validated_data[
                "password"
            ]
        )


        return user