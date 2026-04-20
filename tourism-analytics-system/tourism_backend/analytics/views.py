from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import TourismData

@api_view(['GET'])
def tourism_data(request):
    data = TourismData.objects.all().values()
    return Response(list(data))