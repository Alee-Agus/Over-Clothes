from django.urls import path
from .views import login_view

urlpatterns = [
    path('Usuarios/', login_view, name='usuarios'),
]


# Create your url patterns here.
