from rest_framework import viewsets, generics
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.db import transaction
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

# NUEVO: Vista para simular el pago y descontar el stock
@api_view(['POST'])
def checkout(request):
    product_ids = request.data.get('product_ids', [])
    
    if not product_ids:
        return Response({"error": "El carrito está vacío"}, status=400)

    try:
        # transaction.atomic asegura que si falla un producto, se cancela todo el pago
        with transaction.atomic():
            for pid in product_ids:
                # select_for_update() bloquea la fila un milisegundo para que no haya compras duplicadas
                producto = Producto.objects.select_for_update().get(id=pid)
                if producto.stock > 0:
                    producto.stock -= 1
                    producto.save()
                else:
                    raise Exception(f"Lo sentimos, alguien acaba de comprar la última unidad de: {producto.name}")
                    
        return Response({"message": "¡Pago aprobado! El stock fue descontado correctamente."}, status=200)
        
    except Producto.DoesNotExist:
        return Response({"error": "Uno de los productos en tu carrito ya no existe en el sistema."}, status=404)
    except Exception as e:
        return Response({"error": str(e)}, status=400)