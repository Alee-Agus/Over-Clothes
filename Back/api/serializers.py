from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Producto

# Serializador para los productos de la tienda
class ProductoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Producto
        fields = '__all__'

# Serializador para ver datos de un usuario
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'username', 'email')

# Serializador para REGISTRAR un usuario
class RegisterSerializer(serializers.ModelSerializer):
    # Forzamos a que el email sea obligatorio y válido
    email = serializers.EmailField(required=True)

    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'password')
        extra_kwargs = {'password': {'write_only': True}}

    # NUEVO: Validación estricta para evitar correos duplicados
    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("Este correo electrónico ya está registrado.")
        return value

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )
        return user