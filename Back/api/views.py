from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.contrib.auth import authenticate

@api_view(['POST'])
def login_view(request):
    email = request.data.get('email')
    password = request.data.get('password')

    user = authenticate(username=email, password=password)
    if user is not None:
        return Response({"message": "Login correcto", "user": user.username})
    else:
        return Response({"error": "Credenciales inválidas"}, status=400)


# Create your views here.
