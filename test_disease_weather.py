import unittest

import app


class DiseaseWeatherTests(unittest.TestCase):
    def test_disease_recommendations_are_disease_specific(self):
        early_blight = app.generate_fertilizer_recommendation('Tomato___Early_blight', 19.076, 72.8777, app.weather_api_key)
        yellow_leaf = app.generate_fertilizer_recommendation('Tomato___Tomato_Yellow_Leaf_Curl_Virus', 19.076, 72.8777, app.weather_api_key)
        bacterial_spot = app.generate_fertilizer_recommendation('Tomato___Bacterial_spot', 19.076, 72.8777, app.weather_api_key)

        self.assertEqual(early_blight['fertilizer'], 'Chlorothalonil or Mancozeb')
        self.assertEqual(yellow_leaf['fertilizer'], 'General-purpose Fertilizer')
        self.assertEqual(bacterial_spot['fertilizer'], 'Copper + Mancozeb spray')
        self.assertNotEqual(early_blight['fertilizer'], yellow_leaf['fertilizer'])

    def test_weather_api_returns_success_for_valid_city(self):
        client = app.app.test_client()
        response = client.get('/api/weather?city=Hyderabad')
        payload = response.get_json()

        self.assertEqual(response.status_code, 200)
        self.assertTrue(payload['success'])
        self.assertEqual(payload['city'], 'Hyderabad')

    def test_disease_recommendation_mentions_city_weather_not_default_location(self):
        recommendation = app.generate_fertilizer_recommendation(
            'Tomato___Septoria_leaf_spot',
            19.076,
            72.8777,
            app.weather_api_key,
            city_name='Pune',
            weather_data={'city': 'Pune', 'temperature': 29, 'humidity': 91},
        )

        self.assertIn('Relative humidity in Pune', recommendation['details'])
        self.assertNotIn('Current humidity is', recommendation['details'])

    def test_blank_city_does_not_force_default_weather_location(self):
        recommendation = app.generate_fertilizer_recommendation(
            'Tomato___Septoria_leaf_spot',
            19.076,
            72.8777,
            app.weather_api_key,
            city_name='',
            weather_data={'city': 'Mumbai', 'temperature': 29, 'humidity': 91},
        )

        self.assertIn('Relative humidity in your field', recommendation['details'])
        self.assertNotIn('Hyderabad', recommendation['details'])

    def test_supplied_weather_snapshot_is_used_without_coordinate_fallback(self):
        weather = {'city': 'Pune', 'temperature': 29, 'humidity': 91, 'timestamp': 'fresh'}
        recommendation = app.generate_fertilizer_recommendation(
            'Tomato___Septoria_leaf_spot',
            None,
            None,
            app.weather_api_key,
            city_name='Pune',
            weather_data=weather,
        )

        self.assertIn('Relative humidity in Pune is 91%', recommendation['details'])


if __name__ == '__main__':
    unittest.main()
