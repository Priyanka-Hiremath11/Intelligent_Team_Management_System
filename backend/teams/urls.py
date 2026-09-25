from rest_framework.routers import DefaultRouter
from django.urls import path

from .views import (
    TeamViewSet,
    ProjectViewSet,
    TaskViewSet,
    DailyProgressViewSet,
    login,
    me,
    my_tasks
)


router = DefaultRouter()

router.register(
    'teams',
    TeamViewSet,
    basename='team'
)

router.register(
    'projects',
    ProjectViewSet,
    basename='project'
)

router.register(
    'tasks',
    TaskViewSet,
    basename='task'
)

router.register(
    'progress',
    DailyProgressViewSet,
    basename='progress'
)


urlpatterns = router.urls

urlpatterns += [

    path(
        'login/',
        login
    ),

    path(
        'me/',
        me
    ),

    path(
        'my-tasks/',
        my_tasks
    ),

]
#rahul:dbcc98fc8604b3ffc3e031087784108838ea5ee9