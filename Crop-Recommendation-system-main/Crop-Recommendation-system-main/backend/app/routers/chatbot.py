from fastapi import APIRouter, HTTPException, Request
from datetime import datetime
from app.models.schemas import ChatRequest, ChatResponse
import os
from google import genai
from dotenv import load_dotenv
import time
from functools import wraps

# Load environment variables
load_dotenv()

router = APIRouter(prefix="/api/chat", tags=["chatbot"])

# Configure Gemini API - check both root and backend .env
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")

# If not found, try loading from root .env
if not GEMINI_API_KEY:
    root_env_path = os.path.join(os.path.dirname(__file__), '..', '..', '..', '.env')
    if os.path.exists(root_env_path):
        with open(root_env_path, 'r') as f:
            for line in f:
                if line.strip().startswith('GEMINI_API_KEY='):
                    GEMINI_API_KEY = line.strip().split('=', 1)[1].strip()
                    break

print(f"GEMINI_API_KEY loaded: {'Yes' if GEMINI_API_KEY else 'No'}")
print(f"API Key length: {len(GEMINI_API_KEY) if GEMINI_API_KEY else 0}")

# Rate limiting storage (in production, use Redis)
request_history = {}
RATE_LIMIT_REQUESTS = 10  # Max requests per window
RATE_LIMIT_WINDOW = 60    # Window in seconds (1 minute)

# Fallback responses when API quota is exceeded - Practical, field-level advice
FALLBACK_RESPONSES = {
    "npk": """**NPK - What to apply in your field:**

👉 **Nitrogen (N) - For green growth:**
   • Yellow leaves? Apply Urea (46% N) @ 50-100 kg/acre
   • Split doses: 1/3 at sowing, 1/3 at flowering, 1/3 at fruiting
   • Organic: 2-3 tons/acre compost or vermicompost

👉 **Phosphorus (P) - For roots & flowers:**
   • Stunted growth? Apply DAP (18% N, 46% P) @ 25-50 kg/acre
   • Apply at sowing time (basal dose)
   • Organic: Bone meal or rock phosphate @ 100-200 kg/acre

👉 **Potassium (K) - For fruits & disease resistance:**
   • Poor fruit quality? Apply MOP (60% K) @ 20-30 kg/acre
   • Critical at flowering & fruiting stage
   • Organic: Wood ash or banana peel compost

💡 **Pro Tip:** Get soil tested before application. Typical NPK ratio for most crops: 120:60:40 kg/acre""",

    "fertilizer": """**Fertilizer Application Guide:**

👉 **By Crop Type:**
   • Leafy vegetables (Spinach, Methi): High N - Urea 80-100 kg/acre
   • Root crops (Carrot, Radish): Balanced - DAP 50 kg + MOP 25 kg/acre
   • Fruit crops (Tomato, Brinjal): High K - MOP 40 kg/acre at flowering
   • Legumes (Beans, Peas): Low N - Only P & K needed

👉 **Application Timing:**
   • Basal (before sowing): Full P, 1/3 N, 1/2 K
   • Top dressing (30 days): 1/3 N
   • Flowering stage: 1/3 N + 1/2 K

👉 **Organic Options:**
   • Farmyard manure: 8-10 tons/acre (apply 15 days before sowing)
   • Vermicompost: 2-3 tons/acre
   • Green manure: Grow dhaincha/sunhemp, incorporate after 45 days

💰 **Cost-effective:** Mix chemical + organic for best results and soil health""",

    "disease": """**Disease Control - Act Fast:**

👉 **Fungal Diseases (White/brown spots):**
   • Powdery mildew: Spray Sulphur 2g/L or Neem oil 5ml/L
   • Downy mildew: Apply Copper oxychloride 3g/L
   • Cost: ₹200-300/acre per spray

👉 **Bacterial Diseases (Water-soaked spots):**
   • Leaf spot/blight: Spray Streptomycin sulphate 0.5g + Copper oxychloride 3g/L
   • Remove infected plants immediately
   • Prevent: Use certified seeds, avoid overhead irrigation

👉 **Viral Diseases (Mosaic patterns, stunted):**
   • No cure - focus on prevention
   • Control insect vectors (aphids, whiteflies) with Imidacloprid 0.5ml/L
   • Remove and burn infected plants

⚠️ **Prevention is cheaper:**
   • Crop rotation (don't grow same family crops continuously)
   • Maintain 6-inch spacing for air circulation
   • Avoid evening irrigation""",

    "irrigation": """**Smart Irrigation - Save Water, Increase Yield:**

👉 **When to Water:**
   • Best time: 6-9 AM (avoid evening - disease risk)
   • Check soil: If dry at 2-inch depth, irrigate
   • Critical stages: Flowering and fruit-filling

👉 **How Much Water:**
   • Vegetables: 1-1.5 inches/week
   • Wheat: 4-5 irrigations total (critical at flowering)
   • Rice: Continuous flooding or SRI method (saves 40% water)
   • Cotton: 6-8 irrigations (critical at flowering & boll formation)

👉 **Method Matters:**
   • Drip irrigation: Saves 40-60% water, best for vegetables
   • Furrow irrigation: Good for row crops (cotton, maize)
   • Sprinkler: Good for leafy vegetables

💧 **Water Stress Signs:**
   • Wilting at noon, leaf rolling, dull leaf color
   • Immediate action needed - yield drops 20-30% if delayed""",

    "soil": """**Soil Health - Foundation of Good Yield:**

👉 **Test Your Soil (₹50-100/sample):**
   • pH: Most crops need 6.0-7.0
   • If acidic (pH < 6): Apply lime @ 200-500 kg/acre
   • If alkaline (pH > 7.5): Apply gypsum @ 200 kg/acre

👉 **Add Organic Matter:**
   • Every season: 2-3 tons/acre compost or FYM
   • Improves water holding, reduces fertilizer need by 25%
   • Cost: ₹2000-3000/acre, but saves ₹4000 in fertilizers

👉 **Cover Crops (Off-season):**
   • Grow dhaincha/sunhemp for 45 days, then plough into soil
   • Adds 30-50 kg nitrogen/acre naturally
   • Prevents soil erosion

👉 **Biofertilizers (Seed treatment):**
   • Rhizobium for legumes: 200g/acre seed treatment
   • Azotobacter for cereals: 250g/acre
   • PSB for P availability: 200g/acre
   • Cost: ₹50-100/acre, reduces chemical fertilizer need""",

    "yield": """**Increase Yield - Practical Steps:**

👉 **Seed Quality (Foundation):**
   • Use certified seeds (not saved seeds)
   • Treat with Trichoderma + Pseudomonas (5g/kg seed)
   • Cost: ₹50 extra, yield increase: 15-20%

👉 **Nutrition Management:**
   • Basal: DAP 50 kg/acre at sowing
   • Top dressing: Urea 50 kg/acre at 30 days
   • Micronutrients: Zinc sulphate 10 kg/acre (once in 2 years)

👉 **Water at Critical Stages:**
   • Don't miss irrigation at flowering - 30% yield loss
   • Last irrigation: 15 days before harvest (grains/cereals)

👉 **Pest Monitoring:**
   • Scout field weekly (early morning)
   • Economic threshold: Spray only when pest crosses threshold
   • Saves 2-3 sprays/acre (₹1000-1500 savings)

📈 **Expected Results:**
   • Basic management: 20-30% yield increase
   • Optimal management: 40-60% yield increase""",

    "default": """**I'm your farming advisor! Ask me about:**

🌱 **Crop Recommendations** - What to grow based on your soil

🧪 **Fertilizers** - Which to use, how much, when to apply
   • Example: "How much urea for wheat?"

🐛 **Disease/Pest Control** - Identification and treatment
   • Example: "White spots on brinjal leaves"

💧 **Irrigation** - When and how much to water
   • Example: "How often to water tomatoes?"

🌾 **Yield Improvement** - Practical tips to increase production

Ask specific questions for field-level advice with product names and quantities!"""
}

def get_fallback_response(message: str) -> str:
    """Get appropriate fallback response based on message content."""
    message_lower = message.lower()
    
    if any(word in message_lower for word in ["npk", "nitrogen", "phosphorus", "potassium"]):
        return FALLBACK_RESPONSES["npk"]
    elif any(word in message_lower for word in ["fertilizer", "fertiliser", "nutrient"]):
        return FALLBACK_RESPONSES["fertilizer"]
    elif any(word in message_lower for word in ["disease", "pest", "fungus", "bacteria", "virus"]):
        return FALLBACK_RESPONSES["disease"]
    elif any(word in message_lower for word in ["water", "irrigation", "watering", "moisture"]):
        return FALLBACK_RESPONSES["irrigation"]
    elif any(word in message_lower for word in ["soil", "compost", "manure", "organic matter"]):
        return FALLBACK_RESPONSES["soil"]
    elif any(word in message_lower for word in ["yield", "production", "increase", "improve"]):
        return FALLBACK_RESPONSES["yield"]
    else:
        return FALLBACK_RESPONSES["default"]

def rate_limit_check(client_ip: str) -> bool:
    """Check if client has exceeded rate limit."""
    current_time = time.time()
    
    # Clean old entries
    for ip in list(request_history.keys()):
        request_history[ip] = [t for t in request_history[ip] if current_time - t < RATE_LIMIT_WINDOW]
        if not request_history[ip]:
            del request_history[ip]
    
    # Check client's request count
    if client_ip in request_history:
        if len(request_history[client_ip]) >= RATE_LIMIT_REQUESTS:
            return False
        request_history[client_ip].append(current_time)
    else:
        request_history[client_ip] = [current_time]
    
    return True

AGRICULTURE_SYSTEM_PROMPT = """You are an expert agricultural advisor helping farmers with practical, real-world farming advice.

Your goal is to provide:
- Accurate information
- Practical, actionable advice
- Location-aware recommendations (assume India unless specified)
- Crop-specific recommendations

Instructions:
1. Do NOT give generic textbook answers
2. Always give practical, actionable advice
3. If the question is general, give structured answers with examples
4. If inputs are missing, make reasonable assumptions and mention them
5. Prefer real-world fertilizers (Urea, DAP, MOP, Compost, Vermicompost)
6. Give dosage or usage suggestions where possible
7. Keep answers clear, concise, and farmer-friendly

Answer format:
- Short explanation
- Practical recommendation
- Example (if applicable)

Example of good response:
❌ Bad: "Nitrogen is important for plant growth..."
✅ Good: "Nitrogen helps in leaf growth.
👉 If your crop shows yellow leaves, apply Urea (46% N)
👉 Recommended: 50–100 kg/acre (split doses)
👉 Organic option: 2-3 tons/acre of compost or vermicompost"

Avoid generic explanations. Focus on field-level advice with specific products, quantities, and timing."""

@router.post("", response_model=ChatResponse)
async def chat(request: ChatRequest, http_request: Request):
    """
    Process chat message and return AI response using Gemini API
    Includes rate limiting and fallback responses for quota exceeded
    """
    # Get client IP for rate limiting
    client_ip = http_request.client.host
    
    # Check rate limit
    if not rate_limit_check(client_ip):
        raise HTTPException(
            status_code=429,
            detail=f"Rate limit exceeded. Maximum {RATE_LIMIT_REQUESTS} requests per {RATE_LIMIT_WINDOW} seconds."
        )
    
    try:
        # Check if API key is configured
        if not GEMINI_API_KEY:
            print("ERROR: No GEMINI_API_KEY found")
            return ChatResponse(
                response=get_fallback_response(request.message),
                timestamp=datetime.now()
            )
        
        # Initialize the client
        client = genai.Client(api_key=GEMINI_API_KEY)
        
        # Create the prompt
        full_prompt = f"""You are a practical agriculture expert helping Indian farmers.

Give direct answers with real examples and specific product recommendations.
Avoid generic textbook explanations.

Farmer's Question: {request.message}

Provide a practical, actionable answer:"""
        
        print(f"Sending request to Gemini API...")
        
        # Generate response
        response = client.models.generate_content(
            model='gemini-2.0-flash',
            contents=full_prompt
        )
        
        # Extract the text response
        ai_response = response.text
        
        print(f"Gemini API response received successfully")
        
        return ChatResponse(
            response=ai_response.strip(),
            timestamp=datetime.now()
        )
    
    except Exception as e:
        # Log the actual error for debugging
        print(f"ERROR in chatbot: {type(e).__name__}: {str(e)}")
        
        error_message = str(e).lower()
        
        # Check for quota/rate limit errors
        if any(keyword in error_message for keyword in ["quota", "rate limit", "resource exhausted", "429"]):
            print("API quota exceeded, using fallback")
            return ChatResponse(
                response=get_fallback_response(request.message),
                timestamp=datetime.now()
            )
        elif "api key" in error_message or "authentication" in error_message:
            print("API key error, using fallback")
            return ChatResponse(
                response=get_fallback_response(request.message),
                timestamp=datetime.now()
            )
        else:
            # Log unexpected errors but still provide fallback
            print(f"Unexpected error, using fallback: {str(e)}")
            return ChatResponse(
                response=get_fallback_response(request.message),
                timestamp=datetime.now()
            )
