import { PredictionInput, PredictionOutput, ChatRequest, ChatResponse } from '@/types';

const API_BASE_URL = ''; // Uses Next.js rewrites

// Custom error class for rate limiting
export class RateLimitError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RateLimitError';
  }
}

export async function predictCrops(input: PredictionInput): Promise<PredictionOutput> {
  const response = await fetch(`${API_BASE_URL}/api/predict`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    const error = await response.json();
    const errorMessage = error.detail || 'Failed to get prediction';
    
    // Check if it's a rate limit error (429 status)
    if (response.status === 429) {
      throw new RateLimitError(errorMessage);
    }
    
    throw new Error(errorMessage);
  }

  return response.json();
}

export async function sendChatMessage(request: ChatRequest): Promise<ChatResponse> {
  const response = await fetch(`${API_BASE_URL}/api/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const error = await response.json();
    const errorMessage = error.detail || 'Failed to send message';
    
    // Check if it's a rate limit error (429 status)
    if (response.status === 429) {
      throw new RateLimitError(errorMessage);
    }
    
    throw new Error(errorMessage);
  }

  return response.json();
}

export async function getAvailableCrops(): Promise<string[]> {
  const response = await fetch(`${API_BASE_URL}/api/predict/crops`);
  
  if (!response.ok) {
    throw new Error('Failed to get available crops');
  }

  const data = await response.json();
  return data.crops;
}
