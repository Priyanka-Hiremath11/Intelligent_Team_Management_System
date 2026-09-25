from django.contrib.auth import authenticate
from django.contrib.auth.models import User

from rest_framework import (
    viewsets,
    status
)

from rest_framework.authtoken.models import Token

from rest_framework.response import Response

from rest_framework.decorators import (
    api_view,
    permission_classes,
    action
)

from rest_framework.permissions import (
    IsAuthenticated,
    IsAdminUser
)

from rest_framework.exceptions import (
    PermissionDenied
)

from .models import (
    Team,
    Project,
    Task,
    DailyProgress
)

from .serializers import (
    TeamSerializer,
    ProjectSerializer,
    TaskSerializer,
    UserSerializer,
    DailyProgressSerializer
)


class TeamViewSet(viewsets.ModelViewSet):

    serializer_class = TeamSerializer

    permission_classes = [
        IsAuthenticated
    ]

    def get_queryset(self):

        return Team.objects.filter(
            members=self.request.user
        ).distinct()

    def perform_create(self, serializer):

        team = serializer.save()

        team.members.add(
            self.request.user
        )

    @action(
        detail=False,
        methods=['get'],
        url_path='users',
        permission_classes=[IsAdminUser]
    )
    def users(self, request):

        users = User.objects.all()

        serializer = UserSerializer(
            users,
            many=True
        )

        return Response(
            serializer.data
        )

    @action(
        detail=True,
        methods=['post'],
        url_path='add-member',
        permission_classes=[IsAdminUser]
    )
    def add_member(self, request, pk=None):

        team = self.get_object()

        user_id = request.data.get(
            'user_id'
        )

        if not user_id:

            return Response(
                {
                    'error': 'user_id is required'
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        try:

            user = User.objects.get(
                id=user_id
            )

        except User.DoesNotExist:

            return Response(
                {
                    'error': 'User not found'
                },
                status=status.HTTP_404_NOT_FOUND
            )

        if team.members.filter(
            id=user.id
        ).exists():

            return Response(
                {
                    'message': 'User is already a team member'
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        team.members.add(user)

        return Response(
            {
                'message': f'{user.username} added to team'
            },
            status=status.HTTP_200_OK
        )

    @action(
        detail=True,
        methods=['post'],
        url_path='remove-member',
        permission_classes=[IsAdminUser]
    )
    def remove_member(self, request, pk=None):

        team = self.get_object()

        user_id = request.data.get(
            'user_id'
        )

        if not user_id:

            return Response(
                {
                    'error': 'user_id is required'
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        try:

            user = User.objects.get(
                id=user_id
            )

        except User.DoesNotExist:

            return Response(
                {
                    'error': 'User not found'
                },
                status=status.HTTP_404_NOT_FOUND
            )

        if not team.members.filter(
            id=user.id
        ).exists():

            return Response(
                {
                    'error': 'User is not a member of this team'
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        team.members.remove(user)

        return Response(
            {
                'message': f'{user.username} removed from team'
            },
            status=status.HTTP_200_OK
        )


class ProjectViewSet(viewsets.ModelViewSet):

    serializer_class = ProjectSerializer

    permission_classes = [
        IsAuthenticated
    ]

    def get_queryset(self):

        return Project.objects.filter(
            team__members=self.request.user
        ).distinct()

    def perform_create(self, serializer):

        team = serializer.validated_data['team']

        if not team.members.filter(
            id=self.request.user.id
        ).exists():

            raise PermissionDenied(
                'You are not a member of this team.'
            )

        serializer.save()


class TaskViewSet(viewsets.ModelViewSet):

    serializer_class = TaskSerializer

    permission_classes = [
        IsAuthenticated
    ]

    def get_queryset(self):

        return Task.objects.filter(
            project__team__members=self.request.user
        ).distinct()

    def perform_create(self, serializer):

        project = serializer.validated_data['project']

        if not project.team.members.filter(
            id=self.request.user.id
        ).exists():

            raise PermissionDenied(
                'You are not a member of this project team.'
            )

        assigned_user = serializer.validated_data.get(
            'assigned_to'
        )

        if assigned_user:

            if not project.team.members.filter(
                id=assigned_user.id
            ).exists():

                raise PermissionDenied(
                    'Assigned user must be a member of the project team.'
                )

        serializer.save()


class DailyProgressViewSet(viewsets.ModelViewSet):

    serializer_class = DailyProgressSerializer

    permission_classes = [
        IsAuthenticated
    ]

    def get_queryset(self):

        if self.request.user.is_staff:

            return DailyProgress.objects.all()

        return DailyProgress.objects.filter(
            user=self.request.user
        )

    def perform_create(self, serializer):

        task = serializer.validated_data['task']

        # User must be assigned to this task
        if task.assigned_to != self.request.user:

            raise PermissionDenied(
                'You can only update progress for your assigned tasks.'
            )

        # Save current logged-in user automatically
        serializer.save(
            user=self.request.user
        )

    def perform_update(self, serializer):

        progress = self.get_object()

        if progress.user != self.request.user:

            raise PermissionDenied(
                'You can only update your own progress.'
            )

        serializer.save()

    def perform_destroy(self, instance):

        if instance.user != self.request.user and not self.request.user.is_staff:

            raise PermissionDenied(
                'You can only delete your own progress.'
            )

        instance.delete()


@api_view(['POST'])
def login(request):

    username = request.data.get(
        'username'
    )

    password = request.data.get(
        'password'
    )

    user = authenticate(
        username=username,
        password=password
    )

    if user is not None:

        token, created = Token.objects.get_or_create(
            user=user
        )

        return Response({

            'token': token.key,

            'username': user.username,

            'user_id': user.id,

            'is_staff': user.is_staff

        })

    return Response(
        {
            'error': 'Invalid username or password'
        },
        status=status.HTTP_401_UNAUTHORIZED
    )


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def me(request):

    return Response({

        'id': request.user.id,

        'username': request.user.username,

        'email': request.user.email,

        'is_staff': request.user.is_staff

    })


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def my_tasks(request):

    tasks = Task.objects.filter(
        assigned_to=request.user
    )

    serializer = TaskSerializer(
        tasks,
        many=True
    )

    return Response(
        serializer.data
    )