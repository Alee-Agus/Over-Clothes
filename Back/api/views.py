from rest_framework import viewsets, generics
from django.contrib.auth.models import User
from .models import Producto
from .serializers import ProductoSerializer, RegisterSerializer

# Vista para los productos
class ProductoViewSet(viewsets.ModelViewSet):
    queryset = Producto.objects.all()
    serializer_class = ProductoSerializer

# Vista para registrar usuarios
class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer