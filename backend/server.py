from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class OrderInquiry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: str
    address: str
    quantity: int = 1
    message: Optional[str] = None
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    status: str = "pending"  # pending, confirmed, shipped, delivered

class OrderInquiryCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    address: str
    quantity: int = 1
    message: Optional[str] = None

class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    subject: str
    message: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactMessageCreate(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str

class ProductInfo(BaseModel):
    name: str
    price: int
    description: str
    features: List[str]
    benefits: List[str]
    specs: dict


# Routes
@api_router.get("/")
async def root():
    return {"message": "Cleanergizer API - Transform Your Water, Transform Your Life"}

@api_router.get("/product", response_model=ProductInfo)
async def get_product_info():
    """Get Cleanergizer product information"""
    return ProductInfo(
        name="Cleanergizer – Water Enhancing Device",
        price=7000,
        description="Transform your ordinary drinking water into naturally structured, revitalized water in just 3 minutes. Cleanergizer restores water's natural molecular alignment and energy, making it softer, smoother, and more refreshing.",
        features=[
            "Works in just 3 minutes",
            "100% Natural & Chemical-free",
            "No filters or electricity required",
            "Reusable for 3+ years",
            "Works with all water types (RO, filtered, bottled)",
            "Food-grade safe materials",
            "Compact & portable design",
            "Zero maintenance required"
        ],
        benefits=[
            "Better hydration and cellular absorption",
            "Increased energy levels throughout the day",
            "Improved digestion and detoxification",
            "Softer, smoother, more refreshing taste",
            "Enhanced mental clarity and focus",
            "Supports mind-body balance",
            "Safe for all ages - children to elders",
            "Sustainable and cost-effective"
        ],
        specs={
            "material": "Food-grade housing with mineral-energy matrix",
            "technology": "Natural energy resonance & molecular structuring",
            "lifespan": "3+ years of daily use",
            "maintenance": "None required",
            "warranty": "1-Year Replacement Guarantee",
            "shipping": "Free Pan-India delivery",
            "package_includes": [
                "1 Cleanergizer Device",
                "Instruction Manual (English + Hindi)",
                "Premium White & Light Green Box",
                "QR Code for demo video & support"
            ]
        }
    )

@api_router.post("/orders", response_model=OrderInquiry)
async def create_order(order_data: OrderInquiryCreate):
    """Submit a new order inquiry"""
    order_obj = OrderInquiry(**order_data.model_dump())
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = order_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    result = await db.orders.insert_one(doc)
    
    if not result.inserted_id:
        raise HTTPException(status_code=500, detail="Failed to create order")
    
    return order_obj

@api_router.get("/orders", response_model=List[OrderInquiry])
async def get_orders():
    """Get all order inquiries"""
    orders = await db.orders.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for order in orders:
        if isinstance(order['timestamp'], str):
            order['timestamp'] = datetime.fromisoformat(order['timestamp'])
    
    return orders

@api_router.post("/contact", response_model=ContactMessage)
async def create_contact_message(contact_data: ContactMessageCreate):
    """Submit a contact message"""
    contact_obj = ContactMessage(**contact_data.model_dump())
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = contact_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    result = await db.contacts.insert_one(doc)
    
    if not result.inserted_id:
        raise HTTPException(status_code=500, detail="Failed to send message")
    
    return contact_obj

@api_router.get("/contact", response_model=List[ContactMessage])
async def get_contact_messages():
    """Get all contact messages"""
    messages = await db.contacts.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for msg in messages:
        if isinstance(msg['timestamp'], str):
            msg['timestamp'] = datetime.fromisoformat(msg['timestamp'])
    
    return messages

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()