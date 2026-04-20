import pandas as pd
from analytics.models import TourismData

def import_data():
    df = pd.read_csv("tourism_dataset.csv")

    for index, row in df.iterrows():
        TourismData.objects.create(
            year=2024,
            month="january",
            country=row['country'],
            visitors=row['visitors'],
            revenue=row['revenue']
        )

    print("Data imported successfully!")