🏡 CampusNest

The all-in-one full-stack platform for university students: House hunting, seamless rent payments, campus marketplace, real-time chat, local directory, and shared learning resources.

📖 Table of Contents

Overview

Key Features & Modules

User Roles & Permissions

Technology Stack

API Endpoints

Local Development Setup

Environment Variables

Security & Privacy

🌟 Overview

CampusNest bridges the gap between university students and their surrounding community. Designed with a mobile-first, low-bandwidth-friendly approach, it centralizes off-campus accommodation search, secure mobile money rent payments, peer-to-peer trading, real-time communication, local discovery, and academic resource sharing into a single unified ecosystem.

🚀 Key Features & Modules

1. 🏠 House Hunting & Property Management

Smart Search & Filtering: Filter listings by house type, rent range, distance to campus, amenities (WiFi, water, security, parking), and vacancy status.

Rich Listings: Photo galleries, interactive map pins, landlord requirements (curfew, deposit rules, pets), and verified student reviews.

Booking Workflow: Students can favorite properties, request viewings, and initiate bookings directly.

Landlord Dashboard: Verified landlords can manage property availability (vacant/taken), track inquiries, and view earnings.

2. 💳 Payments & Automated PDF Receipts

M-Pesa Daraja Integration: Seamless STK Push prompts for rent and deposit payments linked directly to bookings.

Idempotent Callbacks: Secure server-side payment verification ensuring transactions are processed reliably and accurately.

Instant Receipts: Automatically generates unique receipt numbers and downloadable PDF receipts (via ReportLab/WeasyPrint) accessible to the student, landlord, and admins.

3. 🛒 Campus Marketplace

Peer-to-Peer Trading: Buy and sell electronics, furniture, textbooks, and essentials within the university community.

Listing Management: Upload multiple photos, specify item condition, set campus pickup locations, mark items as sold, or report suspicious listings.

4. 💬 Real-Time Chat

Instant Messaging: Powered by Django Channels and Redis WebSockets for low-latency 1-on-1 chats between students or between students and landlords.

Context-Aware Threads: Conversations can be directly linked to specific housing listings or marketplace items.

Rich Chat Features: Read receipts, online status indicators, image sharing, unread message badges, and optional course/year group rooms.

5. 📍 Places Around Campus

Local Directory & Map: Interactive map and list views categorizing nearby essentials: restaurants, shops, salons, pharmacies, ATMs, cyber cafes, matatu stages, hospitals, churches, and gyms.

Community-Driven: Students can suggest new local spots for admin approval.

6. 📚 Learning Resources

Academic Hub: Upload and download lecture notes, past papers, and presentation slides (PDF, DOCX, PPT).

Structured Indexing: Filter resources by course, unit code, and academic year, complete with previewing, likes, and copyright moderation.

👥 User Roles & Permissions

CampusNest utilizes a unified custom User model with role-based, signed bearer-token authentication and server-side permissions. Newly registered students and landlords remain pending and cannot log in until an admin approves their account.

Student registration collects full name, admission number, phone number, year of study, residence, email, and password. Landlord registration collects name, email, ID number, property name, residence, and password. Residence choices are populated from property locations already in the app.

Role

Authentication Method

Core Capabilities

Student

Admission Number + Password (admin approval required)

Browse/book houses, pay rent via M-Pesa, buy/sell marketplace items, chat, suggest places, upload/download study resources.

Landlord

Email + Password (admin approval required)

Create property listings, manage bookings/enquiries, and track rent payments. Account approval is required before login; new property listings also require admin approval.

Admin

Admin Credentials

Verify student and landlord accounts (including landlord IDs), moderate property listings, and manage bookings.

🛠 Technology Stack

Layer

Technologies

Frontend

React (Vite), Tailwind CSS, React Router, TanStack Query, Axios

Backend

Django 5, Django REST Framework (DRF), drf-spectacular (Swagger/OpenAPI), django-filter

Authentication

Django signed bearer tokens (24-hour expiry)

Real-Time

Django Channels, Daphne/Uvicorn, Redis

Database & Storage

PostgreSQL (SQLite for local dev), Cloudinary / AWS S3 (django-storages)

Payments & PDFs

Safaricom M-Pesa Daraja API (STK Push), ReportLab / WeasyPrint

Maps

Leaflet + OpenStreetMap (or Google Maps API)

Deployment

Render / Railway (Backend), Vercel / Netlify (Frontend), Neon / Supabase (PostgreSQL)

📂 Project Architecture

campusnest/
├── backend/
│   ├── manage.py
│   ├── requirements.txt
│   ├── .env
│   ├── config/
│   │   ├── settings/          # base.py, dev.py, prod.py
│   │   ├── urls.py
│   │   ├── asgi.py            # Django Channels WebSocket routing
│   │   └── wsgi.py
│   ├── apps/
│   │   ├── users/             # Custom User, StudentProfile, LandlordProfile, Auth
│   │   ├── houses/            # House, HousePhoto, Favorite, Review
│   │   ├── bookings/          # Viewing requests & tenancy bookings
│   │   ├── payments/          # Payment, Receipt, M-Pesa STK Push & callbacks
│   │   ├── marketplace/       # Item, ItemPhoto
│   │   ├── chat/              # Conversation, Message, WebSocket Consumers
│   │   ├── places/            # Campus directory & coordinates
│   │   ├── resources/         # Course notes, past papers & slides
│   │   ├── notifications/     # In-app alerts
│   │   └── reports/           # Content & user moderation
│   ├── common/                # Custom permissions, pagination, utilities
│   └── media/                 # Local development file uploads
│
├── frontend/
│   ├── src/
│   │   ├── api/               # Axios instance with JWT auto-refresh interceptors
│   │   ├── components/        # Reusable UI components
│   │   ├── context/           # AuthContext, SocketContext
│   │   ├── hooks/             # Custom React & TanStack Query hooks
│   │   ├── pages/             # Role-specific views (housing, chat, landlord, etc.)
│   │   ├── routes/            # ProtectedRoute & RoleRoute guards
│   │   └── utils/             # Formatters, validators, helpers
│   └── package.json
│
└── docs/                      # ERD diagrams, wireframes, API specs


🔌 API Endpoints

Interactive Swagger documentation is available at /api/schema/swagger/ when the backend server is running.

Authentication & Users

POST /api/auth/register/ — Register as a student or landlord; new accounts are pending admin approval.

POST /api/auth/login/ — Authenticate with admission number (student) or email (landlord); returns a signed bearer token after approval.

GET /api/auth/me/ — Return the authenticated user's profile.

GET /api/users/ — Admin-only account list. POST /api/users/{id}/approve/ approves a pending student or landlord.

Housing & Bookings

GET / POST /api/houses/ (Filters: type, min_rent, max_rent, location, search)

POST /api/houses/{id}/photos/ | POST /api/houses/{id}/favorite/ | GET / POST /api/houses/{id}/reviews/

GET / POST /api/bookings/

Payments & Receipts

POST /api/payments/initiate/ — Triggers M-Pesa STK Push

POST /api/payments/mpesa/callback/ — Public webhook for Daraja confirmation

GET /api/payments/mine/ — Payment history

GET /api/payments/{id}/receipt/ — Download PDF receipt

Marketplace, Places & Resources

GET / POST /api/marketplace/items/

GET / POST /api/places/

GET / POST /api/resources/ (Filters: course, unit_code, year)

Real-Time Chat

GET / POST /api/conversations/

GET /api/conversations/{id}/messages/

WS ws://<domain>/ws/chat/<conversation_id>/ — Live WebSocket connection

💻 Local Development Setup

Prerequisites

Python 3.11+

Node.js 18+ & npm

Redis (required for Django Channels WebSockets)

PostgreSQL (optional for dev; defaults to SQLite)

ngrok (required to test M-Pesa Daraja callbacks locally)

1. Backend Setup (Django)

# Clone the repository and navigate to backend
git clone https://github.com/your-username/campusnest.git
cd campusnest/backend

# Create and activate a virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment variables
cp .env.example .env

# Run database migrations (Ensure custom User model is set first)
python manage.py makemigrations
python manage.py migrate

# Create an admin superuser
python manage.py createsuperuser

# Start the ASGI development server
python manage.py runserver


2. Frontend Setup (React + Vite)

# Open a new terminal and navigate to frontend
cd campusnest/frontend

# Install dependencies
npm install

# Start the development server
npm run dev


3. Testing M-Pesa Callbacks Locally

Expose your local Django server to the internet so Safaricom's Daraja API can reach your callback endpoint:

ngrok http 8000


Copy the generated https://*.ngrok-free.app URL into your .env file as MPESA_CALLBACK_URL.

🔐 Environment Variables

Create a .env file inside backend/ with the following keys:

# Django Core
SECRET_KEY=your-super-secret-key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1,.ngrok-free.app
CORS_ALLOWED_ORIGINS=http://localhost:5173

# Database (Leave blank to use SQLite in dev)
DATABASE_URL=postgres://user:password@localhost:5432/campusnest

# Redis (Channels & Caching)
REDIS_URL=redis://127.0.0.1:6379/0

# M-Pesa Daraja API
MPESA_ENVIRONMENT=sandbox
MPESA_CONSUMER_KEY=your_consumer_key
MPESA_CONSUMER_SECRET=your_consumer_secret
MPESA_SHORTCODE=174379
MPESA_PASSKEY=your_lipa_na_mpesa_passkey
MPESA_CALLBACK_URL=https://your-ngrok-url.ngrok-free.app/api/payments/mpesa/callback/

# Media Storage (Production)
CLOUDINARY_URL=cloudinary://api_key:api_secret@cloud_name


🛡️ Security & Privacy

Payment Integrity: Client-side payment statuses are never trusted; all transactions are verified via server-to-server M-Pesa callbacks wrapped in transaction.atomic().

Data Privacy: Landlord ID numbers are only returned through admin account endpoints and are excluded from self-service profile responses.

Abuse Prevention: Login endpoints enforce rate limiting (5 attempts/minute) with generic error messages, alongside strict file-type/size validation for uploads.

