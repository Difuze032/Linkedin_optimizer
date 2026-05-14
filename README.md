# LinkElevate - LinkedIn Profile Analyzer

<div align="center">

![LinkElevate](https://img.shields.io/badge/LinkElevate-AI%20Powered-0077B5?style=for-the-badge&logo=linkedin)
![Python](https://img.shields.io/badge/Python-3.9+-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

**Transform your LinkedIn profile with AI-powered insights, personalized recommendations, and real-time analytics**

[Features](#features) • [Installation](#installation) • [Usage](#usage) • [API Documentation](#api-documentation) • [Contributing](#contributing)

</div>

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Frontend](#frontend)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

**LinkElevate** is an AI-powered LinkedIn profile optimization platform that helps professionals maximize their LinkedIn presence. The application analyzes LinkedIn profiles and company pages, provides detailed insights, generates personalized recommendations, and tracks content performance to help users build a stronger professional brand.

### Key Capabilities

- 🧠 **AI Profile Analysis** - Comprehensive profile scoring with section-by-section breakdown
- 🎯 **Smart Recommendations** - Personalized, actionable suggestions for profile optimization
- 📊 **Content Analytics** - Track post performance and engagement metrics
- 👁️ **Visibility Optimization** - SEO optimization and keyword recommendations
- 🚀 **Network Growth** - Strategies to expand professional connections
- 📈 **Performance Insights** - Detailed analytics and growth tracking

---

## ✨ Features

### User Profile Features
- **Profile Fetching** - Extract complete LinkedIn profile data
- **Profile Analysis** - AI-powered analysis with scoring across multiple sections
- **Section Recommendations** - Get specific recommendations for headline, summary, experience, etc.
- **Post Analytics** - Analyze post performance with engagement metrics
- **Post Suggestions** - AI-generated content suggestions based on profile analysis
- **Filtered Posts** - Filter posts by date range, likes, comments, and reposts
- **Engagement Statistics** - Track average likes, comments, and engagement rates

### Company Profile Features
- **Company Data Extraction** - Fetch comprehensive company page information
- **Company Analysis** - Analyze company profiles with AI-powered insights
- **Company Recommendations** - Tailored suggestions for company page optimization
- **Company Post Analysis** - Content strategy insights for company pages

### Authentication & Security
- **User Registration** - Secure signup with email verification
- **OTP Verification** - Email-based OTP for account verification
- **JWT Authentication** - Token-based authentication with access and refresh tokens
- **Password Hashing** - Secure password storage using bcrypt

---

## 🛠️ Tech Stack

### Backend
- **Framework**: FastAPI 0.104.1
- **Language**: Python 3.9+
- **Database**: PostgreSQL with SQLAlchemy 2.0.29
- **Authentication**: JWT (python-jose), OAuth2, bcrypt
- **AI/ML**: 
  - Google Generative AI (Gemini)
  - Groq API
  - LangChain & LangGraph
  - Sentence Transformers
  - Pinecone Vector Database
- **Email**: SMTP for OTP delivery
- **Server**: Uvicorn

### Frontend
- **Framework**: React 18.3 with TypeScript
- **Build Tool**: Vite 5.4
- **UI Library**: shadcn/ui with Radix UI components
- **Styling**: Tailwind CSS 3.4
- **Routing**: React Router DOM 6.26
- **State Management**: TanStack Query (React Query)
- **Forms**: React Hook Form with Zod validation
- **Charts**: Recharts 2.12

### Additional Technologies
- **Web Scraping**: BeautifulSoup4, Selenium
- **Data Processing**: Pandas, NumPy
- **Image Processing**: OpenCV, Pillow
- **API Integration**: httpx, aiohttp

---

## 📁 Project Structure

```
linkedin-profile-analyzer/
├── app/                          # Backend application
│   ├── core/                     # Core functionality
│   │   └── jwt.py               # JWT token handling
│   ├── database/                 # Database configuration
│   │   ├── db.py                # Database connection
│   │   └── db_service.py        # Database services
│   ├── models/                   # Database models
│   │   └── user_db.py           # User model
│   ├── routes/                   # API routes
│   │   ├── auth_router.py       # Authentication endpoints
│   │   ├── user_routes.py       # User profile endpoints
│   │   └── company_routes.py    # Company profile endpoints
│   ├── schema/                   # Pydantic schemas
│   │   ├── user.py              # User schemas
│   │   └── linkedin_data.py     # LinkedIn data schemas
│   ├── services/                 # Business logic
│   │   ├── userservices/        # User-related services
│   │   │   ├── analyzer.py      # Profile analysis
│   │   │   ├── linkedin_api.py  # LinkedIn API integration
│   │   │   ├── recommendations.py # AI recommendations
│   │   │   ├── posts_suggestion.py # Post suggestions
│   │   │   ├── post_status.py   # Post analytics
│   │   │   ├── filtered_post.py # Post filtering
│   │   │   ├── engagements.py   # Engagement statistics
│   │   │   └── profile_extractor.py # Profile extraction
│   │   └── company_services/    # Company-related services
│   │       ├── li_company_api.py # Company API integration
│   │       ├── co_analyzer.py   # Company analysis
│   │       └── co_recommend.py  # Company recommendations
│   └── utils/                    # Utility functions
│       ├── email_otp.py         # OTP generation and validation
│       └── email_messages.py    # Email templates
├── frontend/                     # Frontend application
│   ├── src/
│   │   ├── components/          # React components
│   │   │   ├── ui/             # shadcn/ui components
│   │   │   ├── Navbar.tsx      # Navigation bar
│   │   │   ├── ProfileAnalyzer.tsx
│   │   │   ├── ProfileScore.tsx
│   │   │   ├── PostAnalytics.tsx
│   │   │   ├── FilteredPosts.tsx
│   │   │   └── SectionRecommendation.tsx
│   │   ├── pages/              # Page components
│   │   │   ├── Index.tsx       # Landing page
│   │   │   ├── Login.tsx       # Login page
│   │   │   ├── Signup.tsx      # Signup page
│   │   │   ├── About.tsx       # About page
│   │   │   ├── Pricing.tsx     # Pricing page
│   │   │   └── Testimonials.tsx
│   │   ├── services/           # API services
│   │   │   └── api.ts          # API client
│   │   ├── hooks/              # Custom hooks
│   │   ├── lib/                # Utilities
│   │   └── contexts/           # React contexts
│   ├── public/                 # Static assets
│   └── package.json
├── main.py                      # FastAPI application entry point
├── requirements.txt             # Python dependencies
├── .env                         # Environment variables
└── README.md                    # This file
```

---

## 🚀 Installation

### Prerequisites

- Python 3.9 or higher
- Node.js 18+ and npm
- PostgreSQL database
- GROQ API key (for AI features)
- SMTP server credentials (for email OTP)

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd linkedin-profile-analyzer
   ```

2. **Create and activate virtual environment**
   ```bash
   python -m venv venv
   
   # On Windows
   venv\Scripts\activate
   
   # On macOS/Linux
   source venv/bin/activate
   ```

3. **Install Python dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   # AI API Keys
   GROQ_API_KEY=your_groq_api_key_here
   GOOGLE_API_KEY=your_google_api_key_here
   
   # Database
   DATABASE_URL=postgresql://user:password@localhost:5432/linkedin_db
   
   # JWT
   SECRET_KEY=your_secret_key_here
   ALGORITHM=HS256
   ACCESS_TOKEN_EXPIRE_MINUTES=30
   REFRESH_TOKEN_EXPIRE_DAYS=7
   
   # Email Configuration
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your_email@gmail.com
   SMTP_PASSWORD=your_app_password
   
   # LinkedIn API (if applicable)
   LINKEDIN_CLIENT_ID=your_client_id
   LINKEDIN_CLIENT_SECRET=your_client_secret
   ```

5. **Initialize the database**
   ```bash
   # The database will be initialized automatically on first run
   # Or you can run migrations manually if using Alembic
   ```

6. **Run the backend server**
   ```bash
   python main.py
   ```
   The API will be available at `http://127.0.0.1:8001`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure API endpoint**
   Update the API base URL in `frontend/src/services/api.ts` if needed:
   ```typescript
   const API_BASE_URL = 'http://127.0.0.1:8001/api';
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```
   The frontend will be available at `http://localhost:5173`

---

## ⚙️ Configuration

### Database Configuration

The application uses PostgreSQL. Configure your database connection in `.env`:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/database_name
```

### Email Configuration

For OTP functionality, configure your SMTP settings:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password  # Use app-specific password for Gmail
```

### AI Configuration

The application uses GROQ API for AI features:

```env
GROQ_API_KEY=your_groq_api_key_here
```

---

## 📖 Usage

### User Registration and Login

1. **Sign Up**
   - Navigate to `/signup`
   - Enter email, username, LinkedIn URL, and password
   - Verify email with OTP sent to your inbox

2. **Login**
   - Navigate to `/login`
   - Enter username and password
   - Receive JWT access and refresh tokens

### Profile Analysis

1. **Fetch Profile**
   ```bash
   POST /api/fetch-profile
   {
     "linkedin_url": "https://www.linkedin.com/in/username"
   }
   ```

2. **Analyze Profile**
   ```bash
   POST /api/analyze-profile
   {
     "profile_data": { ... }
   }
   ```

3. **Get Recommendations**
   ```bash
   POST /api/generate-recommendation
   {
     "section_name": "headline",
     "current_content": "Your current headline"
   }
   ```

### Post Analytics

1. **Analyze Posts**
   ```bash
   POST /api/user_post_status
   {
     "posts": [ ... ]
   }
   ```

2. **Filter Posts**
   ```bash
   POST /api/filter-posts?start_date=2024-01-01&end_date=2024-12-31&min_likes=10
   {
     "posts": [ ... ]
   }
   ```

---

## 📚 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/register
Content-Type: application/json

{
  "email": "user@example.com",
  "username": "username",
  "linkedin_url": "https://linkedin.com/in/username",
  "password": "securepassword"
}
```

#### Verify OTP
```http
POST /api/verify-otp
Content-Type: application/json

{
  "email": "user@example.com",
  "otp": "123456"
}
```

#### Login
```http
POST /api/login
Content-Type: application/json

{
  "username": "username",
  "password": "securepassword"
}
```

### User Profile Endpoints

#### Fetch LinkedIn Profile
```http
POST /api/fetch-profile
Content-Type: application/json

{
  "linkedin_url": "https://www.linkedin.com/in/username"
}
```

#### Analyze Profile
```http
POST /api/analyze-profile
Content-Type: application/json

{
  "profile_data": {
    "headline": "...",
    "summary": "...",
    "experience": [...],
    "education": [...]
  }
}
```

#### Generate Section Recommendation
```http
POST /api/generate-recommendation
Content-Type: application/json

{
  "section_name": "headline",
  "current_content": "Current headline text"
}
```

#### Get Post Analysis
```http
POST /api/user_post_status
Content-Type: application/json

{
  "posts": [...]
}
```

#### Filter Posts
```http
POST /api/filter-posts?start_date=2024-01-01&end_date=2024-12-31&min_likes=10&min_comments=5
Content-Type: application/json

{
  "posts": [...]
}
```

#### Get Engagement Statistics
```http
POST /api/user_avg_likes
Content-Type: application/json

{
  "posts": [...]
}
```

### Company Profile Endpoints

#### Fetch Company Data
```http
POST /api/get-company-data
Content-Type: application/json

{
  "linkedin_url": "https://www.linkedin.com/company/company-name"
}
```

#### Analyze Company Profile
```http
POST /api/analyze-company
Content-Type: application/json

{
  "company_data": {...}
}
```

#### Generate Company Recommendation
```http
POST /api/generate-co-recommendation
Content-Type: application/json

{
  "section_name": "about",
  "current_content": "Current about section"
}
```

### Interactive API Documentation

Once the server is running, visit:
- **Swagger UI**: `http://127.0.0.1:8001/docs`
- **ReDoc**: `http://127.0.0.1:8001/redoc`

---

## 🎨 Frontend

### Available Pages

- **Landing Page** (`/`) - Feature showcase and call-to-action
- **Login** (`/login`) - User authentication
- **Signup** (`/signup`) - User registration with OTP verification
- **About** (`/about`) - About the platform
- **Pricing** (`/pricing`) - Pricing plans
- **Testimonials** (`/testimonials`) - User testimonials

### Key Components

- **ProfileAnalyzer** - Main profile analysis interface
- **ProfileScore** - Visual representation of profile scores
- **PostAnalytics** - Post performance dashboard
- **FilteredPosts** - Post filtering interface
- **SectionRecommendation** - AI-powered recommendations display

### Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Follow PEP 8 style guide for Python code
- Use TypeScript for all frontend code
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed

---

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🙏 Acknowledgments

- **FastAPI** - Modern, fast web framework for building APIs
- **React** - JavaScript library for building user interfaces
- **shadcn/ui** - Beautifully designed components
- **GROQ** - AI API for intelligent analysis
- **LangChain** - Framework for developing AI applications
- **Pinecone** - Vector database for semantic search

---

## 📧 Contact

For questions, suggestions, or support:

- **Email**: support@linkelevate.com
- **Website**: [linkelevate.com](https://linkelevate.com)
- **LinkedIn**: [LinkElevate](https://linkedin.com/company/linkelevate)

---

## 🔮 Roadmap

- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] LinkedIn post scheduling
- [ ] A/B testing for profile variations
- [ ] Mobile application
- [ ] Chrome extension
- [ ] Integration with other professional networks
- [ ] Team collaboration features
- [ ] White-label solution for agencies

---

<div align="center">

**Made with ❤️ for professionals worldwide**

⭐ Star this repo if you find it helpful!

</div>
