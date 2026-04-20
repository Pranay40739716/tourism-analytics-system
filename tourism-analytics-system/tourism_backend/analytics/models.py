from django.db import models

class TourismData(models.Model):
    year = models.IntegerField()
    month = models.CharField(max_length=20)
    country = models.CharField(max_length=100)
    visitors = models.IntegerField()
    revenue = models.FloatField()

    def __str__(self):
        return f"{self.country} - {self.year}"