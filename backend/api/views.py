import requests
from rest_framework.response import Response
from rest_framework.decorators import api_view

# Create your views here.
@api_view(['GET'])
def weather(request):
    city = request.GET.get('city')

    if not city:
        return Response({"error": "City is required"}, status=400)

    apiKey = 'e5069faa1b3edd120f0fe3159fc7a8d2'
        
    url = f'https://api.openweathermap.org/data/2.5/weather?q={city}&appid={apiKey}&units=metric'

    response = requests.get(url)
    data = response.json()

    if response.status_code != 200:
        return Response({"error": "City not found"}, status=404)

    weather = {
        "city": city,
        "temperature": data["main"]["temp"],
        "description": data["weather"][0]["description"],
        "humidity": data["main"]["humidity"],
        "wind": data["wind"]["speed"],
        "icon": data["weather"][0]["icon"],
    }

    return Response(weather)



    