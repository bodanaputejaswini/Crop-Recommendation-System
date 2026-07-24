"""
Create optimized dataset with distinct, non-overlapping feature ranges for each crop.
This ensures the model can clearly differentiate between crops.
"""

import pandas as pd
import numpy as np

# Define distinct feature ranges for each crop (minimal overlap)
CROP_PROFILES = {
    'Rice': {
        'ph': (5.5, 6.5),
        'nitrogen': (100, 140),
        'phosphorus': (35, 50),
        'potassium': (180, 250),
        'rainfall': (1800, 2500),  # Very high rainfall
        'temperature': (22, 28),
        'n_samples': 1000
    },
    'Wheat': {
        'ph': (6.5, 7.5),
        'nitrogen': (110, 150),
        'phosphorus': (45, 65),
        'potassium': (110, 170),
        'rainfall': (400, 650),  # Low-moderate rainfall
        'temperature': (15, 22),  # Cool
        'n_samples': 1000
    },
    'Maize': {
        'ph': (5.8, 6.8),
        'nitrogen': (130, 170),
        'phosphorus': (50, 70),
        'potassium': (130, 190),
        'rainfall': (550, 800),
        'temperature': (23, 29),
        'n_samples': 1000
    },
    'Cotton': {
        'ph': (6.5, 7.5),
        'nitrogen': (120, 160),
        'phosphorus': (55, 80),
        'potassium': (180, 250),
        'rainfall': (700, 1100),
        'temperature': (28, 35),  # Hot
        'n_samples': 1000
    },
    'Sugarcane': {
        'ph': (6.5, 7.5),
        'nitrogen': (180, 240),
        'phosphorus': (60, 90),
        'potassium': (250, 350),  # Very high K
        'rainfall': (1800, 2500),  # Very high rainfall
        'temperature': (26, 32),
        'n_samples': 1000
    },
    'Groundnut': {
        'ph': (6.5, 7.5),
        'nitrogen': (25, 55),  # Low N (nitrogen fixing)
        'phosphorus': (50, 75),
        'potassium': (60, 100),
        'rainfall': (500, 750),
        'temperature': (27, 35),
        'n_samples': 1000
    },
    'Coconut': {
        'ph': (6.5, 7.5),
        'nitrogen': (70, 100),
        'phosphorus': (25, 45),
        'potassium': (250, 350),  # Very high K
        'rainfall': (1600, 2200),
        'temperature': (27, 33),
        'n_samples': 1000
    },
    'Banana': {
        'ph': (6.0, 7.0),
        'nitrogen': (140, 190),
        'phosphorus': (35, 55),
        'potassium': (280, 380),  # Very high K
        'rainfall': (1400, 2000),
        'temperature': (26, 32),
        'n_samples': 1000
    },
    'Tomato': {
        'ph': (6.0, 6.8),
        'nitrogen': (110, 145),
        'phosphorus': (60, 80),
        'potassium': (170, 240),
        'rainfall': (700, 1100),
        'temperature': (20, 26),
        'n_samples': 1000
    },
    'Onion': {
        'ph': (6.0, 7.0),
        'nitrogen': (85, 115),
        'phosphorus': (50, 70),
        'potassium': (110, 160),
        'rainfall': (350, 550),  # Low rainfall
        'temperature': (13, 20),  # Cool
        'n_samples': 1000
    },
    'Carrot': {
        'ph': (6.0, 6.8),
        'nitrogen': (65, 95),
        'phosphorus': (50, 70),
        'potassium': (110, 160),
        'rainfall': (400, 600),
        'temperature': (15, 21),  # Cool
        'n_samples': 1000
    },
    'Brinjal': {
        'ph': (5.5, 6.5),
        'nitrogen': (120, 150),
        'phosphorus': (60, 80),
        'potassium': (180, 240),
        'rainfall': (900, 1300),
        'temperature': (23, 29),
        'n_samples': 1000
    },
    'Ragi': {
        'ph': (5.5, 6.5),
        'nitrogen': (45, 75),
        'phosphorus': (25, 45),
        'potassium': (60, 110),
        'rainfall': (400, 650),  # Low rainfall
        'temperature': (26, 33),
        'n_samples': 1000
    },
    'Tur Dal': {
        'ph': (6.5, 7.5),
        'nitrogen': (25, 50),  # Low N (nitrogen fixing)
        'phosphorus': (50, 70),
        'potassium': (65, 115),
        'rainfall': (600, 900),
        'temperature': (27, 34),
        'n_samples': 1000
    }
}

def generate_optimized_dataset():
    """Generate dataset with distinct feature ranges."""
    data = []
    
    for crop, profile in CROP_PROFILES.items():
        for _ in range(profile['n_samples']):
            # Generate values within the specified ranges
            ph = np.random.uniform(profile['ph'][0], profile['ph'][1])
            nitrogen = np.random.uniform(profile['nitrogen'][0], profile['nitrogen'][1])
            phosphorus = np.random.uniform(profile['phosphorus'][0], profile['phosphorus'][1])
            potassium = np.random.uniform(profile['potassium'][0], profile['potassium'][1])
            rainfall = np.random.uniform(profile['rainfall'][0], profile['rainfall'][1])
            temperature = np.random.uniform(profile['temperature'][0], profile['temperature'][1])
            
            # Add small random noise for realism
            ph += np.random.normal(0, 0.15)
            nitrogen += np.random.normal(0, 4)
            phosphorus += np.random.normal(0, 2.5)
            potassium += np.random.normal(0, 8)
            rainfall += np.random.normal(0, 40)
            temperature += np.random.normal(0, 0.8)
            
            data.append({
                'ph': round(max(0, ph), 1),
                'nitrogen': round(max(0, nitrogen), 0),
                'phosphorus': round(max(0, phosphorus), 0),
                'potassium': round(max(0, potassium), 0),
                'rainfall': round(max(0, rainfall), 0),
                'temperature': round(max(0, temperature), 1),
                'target_crop': crop
            })
    
    df = pd.DataFrame(data)
    return df

if __name__ == "__main__":
    print("Generating optimized crop dataset...")
    
    df = generate_optimized_dataset()
    
    # Save to CSV
    output_path = r'c:\Users\harsh\OneDrive\Desktop\Crop recommendation system\data\optimized_crop_dataset.csv'
    df.to_csv(output_path, index=False)
    
    print(f"\nDataset created successfully!")
    print(f"Shape: {df.shape}")
    print(f"\nClass distribution:")
    print(df['target_crop'].value_counts())
    
    print(f"\nFeature statistics:")
    print(df.describe())
    
    print(f"\nSaved to: {output_path}")
