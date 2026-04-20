from django.urls import path
from .views import tourism_data

urlpatterns = [
    path('tourism-data/', tourism_data),
]