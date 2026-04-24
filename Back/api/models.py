from django.db import models

class Usuario(models.Model):
    email = models.EmailField(unique=True)
    fullName = models.CharField(max_length=255)
    password = models.CharField(max_length=255)

    def __str__(self):
        return self.email

class Producto(models.Model):
    # Definición de opciones para los campos de selección
    GENDER_CHOICES = [
        ('hombre', 'Hombre'),
        ('mujer', 'Mujer'),
        ('unisex', 'Unisex'),
    ]
    
    CATEGORY_CHOICES = [
        ('calzado', 'Calzado'),
        ('ropa', 'Ropa'),
        ('accesorios', 'Accesorios'),
        ('deportes', 'Deportes'),
    ]

    name = models.CharField(max_length=200)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    image = models.ImageField(upload_to='productos/', null=True, blank=True)
    gender = models.CharField(max_length=10, choices=GENDER_CHOICES)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)
    featured = models.BooleanField(default=False)
    stock = models.PositiveIntegerField(default=0)
    
    def __str__(self):
        return self.name