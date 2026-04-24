from django.contrib import admin
from import_export.admin import ImportExportModelAdmin
from .models import Producto

# Al usar ImportExportModelAdmin, automáticamente te aparecen los botones 
# de "Importar" y "Exportar" arriba a la derecha en tu panel de Django.
@admin.register(Producto)
class ProductoAdmin(ImportExportModelAdmin):
    # Esto también mejora cómo ves los productos en la lista del admin
    list_display = ('id', 'name', 'price', 'stock', 'category', 'gender')
    search_fields = ('name', 'description')
    list_filter = ('category', 'gender')
    
    # Si querés que el ID se asigne solo al importar, no hace falta tocar más nada.