from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class PredictionInput(BaseModel):
    nitrogen: float = Field(..., ge=0, le=500, description="Nitrogen content in soil")
    phosphorus: float = Field(..., ge=0, le=200, description="Phosphorus content in soil")
    potassium: float = Field(..., ge=0, le=500, description="Potassium content in soil")
    temperature: float = Field(..., ge=0, le=50, description="Temperature in Celsius")
    humidity: float = Field(..., ge=0, le=100, description="Humidity percentage")
    ph: float = Field(..., ge=0, le=14, description="pH value of soil")
    rainfall: float = Field(..., ge=0, le=2000, description="Rainfall in mm")

class CropResult(BaseModel):
    crop: str
    confidence: float

class PredictionOutput(BaseModel):
    top_crops: List[CropResult]
    input_data: PredictionInput
    timestamp: datetime

class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=1000)
    session_id: Optional[str] = None

class ChatResponse(BaseModel):
    response: str
    timestamp: datetime

class ErrorResponse(BaseModel):
    error: str
    detail: Optional[str] = None
