import os
import django

# 1. Configurar el entorno de Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mysite.settings')
django.setup()

from api.models import Producto

def seed_productos():
    print("Iniciando la carga masiva de productos con imágenes...")

    # Borramos los productos anteriores para no duplicar si corrés el script varias veces
    Producto.objects.all().delete() 

    productos_mock = [
        {
            "name": "Remera Oversized Classic", 
            "price": 25000, 
            "stock": 15, 
            "category": "remeras", 
            "gender": "hombre", 
            "img": "productos/remera_clasica.jpg"
        },
        {
            "name": "Buzo Canguro Essential", 
            "price": 45000, 
            "stock": 8, 
            "category": "buzos", 
            "gender": "hombre", 
            "img": "productos/buzo_canguro.jpg"
        },
        {
            "name": "Sneakers Urban Pro", 
            "price": 85000, 
            "stock": 20, 
            "category": "sneakers", 
            "gender": "hombre", 
            "img": "productos/sneakers_urban.jpg"
        },
        {
            "name": "Top Deportivo Seamless", 
            "price": 18000, 
            "stock": 30, 
            "category": "tops", 
            "gender": "mujer", 
            "img": "productos/top_seamless.jpg"
        },
        {
            "name": "Pantalón Cargo Wide Leg", 
            "price": 55000, 
            "stock": 12, 
            "category": "pantalones", 
            "gender": "mujer", 
            "img": "productos/cargo_wide.jpg"
        },
        {
            "name": "Zapatillas Running X", 
            "price": 92000, 
            "stock": 5, 
            "category": "running", 
            "gender": "mujer", 
            "img": "productos/running_x.jpg"
        },
        {
            "name": "Camiseta Fútbol Alternativa", 
            "price": 60000, 
            "stock": 50, 
            "category": "camisetas", 
            "gender": "hombre", 
            "img": "productos/camiseta_futbol.jpg"
        }
    ]

    # Preparamos los objetos de Django (SIN el campo description)
    nuevos_productos = [
        Producto(
            name=item["name"],
            price=item["price"],
            stock=item["stock"],
            category=item["category"],
            gender=item["gender"],
            image=item["img"]
        )
        for item in productos_mock
    ]

    # Guardamos todo de un solo golpe
    Producto.objects.bulk_create(nuevos_productos)
    print(f"¡Éxito! Se cargaron {len(nuevos_productos)} productos a la base de datos.")

if __name__ == '__main__':
    seed_productos()