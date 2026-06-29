# Wealth Management AI Platform - Frontend

A modern, premium React frontend for managing investment portfolios with AI-powered financial advisory. Built with Vite, React, Tailwind CSS, and Axios.

## 🚀 Features

- **Authentication**: JWT-based login with secure token management
- **Portfolio Dashboard**: View real-time portfolio valuation, gains/losses, and transaction history
- **Trading Interface**: Buy and sell assets with real-time updates
- **AI Financial Advisor**: Chat interface for personalized investment insights
- **Responsive Design**: Mobile-friendly sleek UI with Tailwind CSS
- **Error Handling**: Comprehensive error alerts and user feedback

## 📋 Prerequisites

- Node.js 16+ 
- npm or yarn

## 🔧 Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure Backend URL** (if needed):
   - Edit `src/api/axiosConfig.js`
   - Change `API_BASE_URL` from `https://localhost:7047` to your backend URL

## 🏃 Running the Application

### Development Mode
```bash
npm run dev
```
The app will be available at `http://localhost:5173`

### Production Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── api/
│   └── axiosConfig.js           # Axios instance with JWT interceptor
├── components/
│   ├── AiChat.jsx               # AI chat widget
│   ├── Alert.jsx                # Alert notification component
│   ├── LoadingSpinner.jsx        # Loading indicator
│   ├── Navbar.jsx               # Navigation bar
│   └── ProtectedRoute.jsx        # Route protection wrapper
├── context/
│   └── AuthContext.jsx          # Authentication context & hooks
├── pages/
│   ├── HomePage.jsx             # Landing page
│   ├── Login.jsx                # Login page
│   ├── Dashboard.jsx            # Main portfolio dashboard
│   └── AiAgentPage.jsx          # AI advisor page
├── App.jsx                      # Main app with routing
├── main.jsx                     # React entry point
└── index.css                    # Global styles with Tailwind

Configuration Files:
├── vite.config.js               # Vite configuration
├── tailwind.config.js           # Tailwind CSS setup
├── postcss.config.js            # PostCSS configuration
└── index.html                   # HTML entry point
```

## 🔐 Authentication

### Demo Credentials
- **Username**: `advisor_alice`
- **Password**: `hashed_pwd_1`

### JWT Token Flow
1. User logs in via `/api/identity/Auth/login`
2. Backend returns JWT token
3. Token is stored in `localStorage` as `authToken`
4. Axios interceptor automatically adds `Authorization: Bearer <token>` header to all requests
5. On 401 response, user is logged out and redirected to login page

## 📡 API Endpoints

### Authentication
- `POST /api/identity/Auth/login` - User login

### Portfolio Management
- `GET /api/portfolio/Portfolio/{portfolioId}/valuation` - Get portfolio valuation
- `GET /api/portfolio/Portfolio/{portfolioId}/history` - Get transaction history
- `POST /api/portfolio/Portfolio/{portfolioId}/buy` - Buy asset
- `POST /api/portfolio/Portfolio/{portfolioId}/sell` - Sell asset

### AI Agent
- `POST /api/portfolio/ai/chat` - Chat with AI advisor

## 🎨 UI Components

### Alert Component
Displays notifications with auto-dismiss (customizable):
```jsx
<Alert 
  type="success" 
  title="Success" 
  message="Operation completed" 
  duration={5000} 
/>
```

### LoadingSpinner Component
Animated loading indicator:
```jsx
<LoadingSpinner size="md" message="Loading..." />
```

### Protected Routes
Automatically redirects unauthenticated users to login:
```jsx
<ProtectedRoute>
  <Dashboard />
</ProtectedRoute>
```

## 🛡️ Security Features

- JWT authentication with bearer token
- Automatic token refresh on 401
- HTTPS support with self-signed certificate handling (dev only)
- Protected routes for authenticated-only pages
- Secure localStorage token management

## 🎯 Key Features Explained

### Portfolio Dashboard
- **Valuation Cards**: Display total value, gain/loss, and return percentage
- **Transaction Table**: Complete history of all buy/sell operations
- **Trading Form**: Quick buy/sell interface with symbol and quantity inputs
- **Real-time Updates**: Refresh data after each trade

### AI Chat Widget
- **Conversational Interface**: Natural language queries about portfolio
- **Real-time Responses**: Streaming AI responses with loading state
- **Error Handling**: Graceful error messages if API fails
- **Message History**: Full conversation thread visible

### Authentication
- **Secure Storage**: JWT tokens in browser localStorage
- **Auto Headers**: Axios interceptor handles auth headers
- **Session Management**: Auto-logout on token expiration
- **Protected Navigation**: Navbar updates based on auth state

## 🚨 Troubleshooting

### HTTPS Certificate Error
If you get SSL certificate errors in development:
- The app is configured to handle self-signed certificates
- This is dev-only configuration (see `axiosConfig.js`)

### 401 Unauthorized Errors
- Check if token is stored in localStorage
- Verify backend is returning valid JWT tokens
- Clear localStorage and try logging in again

### CORS Issues
- Ensure backend is running on `https://localhost:7047`
- Backend should have CORS configured to accept frontend origin

### API Connection Failed
- Verify backend service is running
- Check network tab in browser DevTools
- Ensure correct URL in `axiosConfig.js`

## 📦 Dependencies

- **react**: UI framework
- **react-dom**: React DOM rendering
- **react-router-dom**: Routing and navigation
- **axios**: HTTP client with interceptors
- **tailwindcss**: Utility-first CSS framework
- **vite**: Frontend build tool

## 🔄 Development Workflow

1. Make changes to components/pages
2. Vite hot-reload will refresh automatically
3. Check browser console for errors
4. Test API calls in Network tab
5. Build and test production build before deploying

## 📝 Notes

- All API requests are hardcoded to use Portfolio ID = 1
- Modify `PORTFOLIO_ID` constant in `Dashboard.jsx` to change
- Demo credentials are for development only
- Self-signed certificate handling is disabled for production builds

## 🤝 Support

For issues or questions:
1. Check browser console for errors
2. Verify backend is running and accessible
3. Ensure all environment variables are configured
4. Review API responses in Network tab

---

**Last Updated**: June 2026 | **Version**: 1.0.0
