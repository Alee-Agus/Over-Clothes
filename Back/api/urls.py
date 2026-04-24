from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ProductoViewSet, RegisterView
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

router = DefaultRouter()
router.register(r'Productos', ProductoViewSet)

urlpatterns = [
    # Rutas de tu tienda (Productos)
    path('', include(router.urls)),
    
    # Rutas de Autenticación y Usuarios
    path('register/', RegisterView.as_view(), name='auth_register'),
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'), # ESTE ES EL LOGIN
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]