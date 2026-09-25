from rest_framework import serializers
from django.contrib.auth.models import User

from .models import (
    Team,
    Project,
    Task,
    DailyProgress
)


class UserSerializer(serializers.ModelSerializer):

    class Meta:
        model = User

        fields = [
            'id',
            'username',
            'email'
        ]


class TeamSerializer(serializers.ModelSerializer):

    members = UserSerializer(
        many=True,
        read_only=True
    )

    class Meta:
        model = Team

        fields = [
            'id',
            'name',
            'description',
            'members',
            'created_at'
        ]


class ProjectSerializer(serializers.ModelSerializer):

    class Meta:
        model = Project

        fields = '__all__'


class TaskSerializer(serializers.ModelSerializer):

    assigned_to_username = serializers.CharField(
        source='assigned_to.username',
        read_only=True
    )

    class Meta:
        model = Task

        fields = [
            'id',
            'title',
            'description',
            'project',
            'assigned_to',
            'assigned_to_username',
            'priority',
            'status',
            'deadline',
            'created_at'
        ]


class DailyProgressSerializer(serializers.ModelSerializer):

    username = serializers.CharField(
        source='user.username',
        read_only=True
    )

    task_title = serializers.CharField(
        source='task.title',
        read_only=True
    )

    class Meta:
        model = DailyProgress

        fields = [
            'id',
            'task',
            'task_title',
            'user',
            'username',
            'date',
            'progress_percentage',
            'description',
            'blocker',
            'created_at'
        ]

        read_only_fields = [
            'user'
        ]