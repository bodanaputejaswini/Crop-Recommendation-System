from fastapi import APIRouter, HTTPException, Request
from datetime import datetime
from app.models.schemas import PredictionInput, PredictionOutput, CropResult
from app.models.crop_model import crop_model
import time

router = APIRouter(prefix="/api/predict", tags=["prediction"])

# Rate limiting storage for predictions
prediction_request_history = {}
PREDICTION_RATE_LIMIT = 20  # Max predictions per window
PREDICTION_RATE_WINDOW = 60  # Window in seconds (1 minute)

def check_prediction_rate_limit(client_ip: str) -> bool:
    """Check if client has exceeded prediction rate limit."""
    current_time = time.time()
    
    # Clean old entries
    for ip in list(prediction_request_history.keys()):
        prediction_request_history[ip] = [t for t in prediction_request_history[ip] if current_time - t < PREDICTION_RATE_WINDOW]
        if not prediction_request_history[ip]:
            del prediction_request_history[ip]
    
    # Check client's request count
    if client_ip in prediction_request_history:
        if len(prediction_request_history[client_ip]) >= PREDICTION_RATE_LIMIT:
            return False
        prediction_request_history[client_ip].append(current_time)
    else:
        prediction_request_history[client_ip] = [current_time]
    
    return True

@router.post("", response_model=PredictionOutput)
async def predict_crops(input_data: PredictionInput, http_request: Request):
    """
    Predict top 5 suitable crops based on soil and weather conditions
    Includes rate limiting to prevent API abuse
    """
    # Get client IP for rate limiting
    client_ip = http_request.client.host
    
    # Check rate limit
    if not check_prediction_rate_limit(client_ip):
        raise HTTPException(
            status_code=429,
            detail=f"Rate limit exceeded. Maximum {PREDICTION_RATE_LIMIT} predictions per {PREDICTION_RATE_WINDOW} seconds."
        )
    
    try:
        # Get predictions from model
        top_crops = crop_model.predict_top_crops(
            nitrogen=input_data.nitrogen,
            phosphorus=input_data.phosphorus,
            potassium=input_data.potassium,
            temperature=input_data.temperature,
            humidity=input_data.humidity,
            ph=input_data.ph,
            rainfall=input_data.rainfall,
            top_n=5
        )
        
        # Convert to CropResult objects
        crop_results = [CropResult(crop=c['crop'], confidence=c['confidence']) for c in top_crops]
        
        return PredictionOutput(
            top_crops=crop_results,
            input_data=input_data,
            timestamp=datetime.now()
        )
    
    except ValueError as e:
        raise HTTPException(status_code=503, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")

@router.get("/crops")
async def get_available_crops():
    """
    Get list of all crops the model can predict
    """
    crops = crop_model.get_all_crops()
    return {"crops": crops}
