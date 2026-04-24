from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ProductoViewSet, RegisterView, checkout
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

router = DefaultRouter()
router.register(r'Productos', ProductoViewSet)

urlpatterns = [
    path('', include(router.urls)),
    
    # Rutas de Autenticación
    path('register/', RegisterView.as_view(), name='auth_register'),
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    
    # Ruta de Simulación de Pago
    path('checkout/', checkout, name='checkout'),
]
