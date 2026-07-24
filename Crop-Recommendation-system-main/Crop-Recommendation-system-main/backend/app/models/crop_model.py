import joblib
import numpy as np
import os
from typing import List, Dict, Tuple

class CropRecommendationModel:
    def __init__(self):
        self.model = None
        self.scaler = None
        self.label_encoder = None
        self.feature_columns = None
        self._load_model()
    
    def _load_model(self):
        """Load the trained model, scaler, and label encoder"""
        model_dir = os.path.join(os.path.dirname(__file__), '..', '..', 'ml_model')
        
        try:
            self.model = joblib.load(os.path.join(model_dir, 'model.pkl'))
            self.scaler = joblib.load(os.path.join(model_dir, 'scaler.pkl'))
            self.label_encoder = joblib.load(os.path.join(model_dir, 'label_encoder.pkl'))
            self.feature_columns = joblib.load(os.path.join(model_dir, 'feature_columns.pkl'))
            print("Model loaded successfully")
            print(f"Available crops: {list(self.label_encoder.classes_)}")
        except FileNotFoundError as e:
            print(f"Warning: Model files not found: {e}")
            self.model = None
            self.scaler = None
            self.label_encoder = None
            self.feature_columns = None
    
    def predict_top_crops(self, nitrogen: float, phosphorus: float, potassium: float, 
                          temperature: float, humidity: float = 50, 
                          ph: float = 7.0, rainfall: float = 1000, top_n: int = 5) -> List[Dict]:
        """
        Predict top N crops based on input parameters
        
        Returns:
            List of dictionaries containing crop name and confidence score
        """
        if self.model is None:
            raise ValueError("Model not loaded. Please train the model first.")
        
        # Prepare input data based on feature columns
        # ['ph', 'nitrogen', 'phosphorus', 'potassium', 'rainfall', 'temperature']
        input_data = np.array([[ph, nitrogen, phosphorus, potassium, rainfall, temperature]])
        
        # Scale input - handle both scaled and unscaled models
        try:
            input_scaled = self.scaler.transform(input_data)
        except:
            input_scaled = input_data
        
        # Get prediction probabilities
        probabilities = self.model.predict_proba(input_scaled)[0]
        
        # Get top N predictions
        top_indices = np.argsort(probabilities)[::-1][:top_n]
        
        results = []
        for idx in top_indices:
            crop_name = self.label_encoder.inverse_transform([idx])[0]
            confidence = float(probabilities[idx])
            results.append({
                'crop': crop_name,
                'confidence': round(confidence * 100, 2)
            })
        
        return results
    
    def get_all_crops(self) -> List[str]:
        """Get list of all crop types the model can predict"""
        if self.label_encoder is None:
            return []
        return list(self.label_encoder.classes_)

# Singleton instance
crop_model = CropRecommendationModel()
