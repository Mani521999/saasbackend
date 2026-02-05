# Saas - Backend API

This is the backend service for the Customer Support Portal. It handles user authentication, integration with Freshdesk & HubSpot APIs, and processes webhooks.

## 🚀 Technologies Used
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (via Mongoose)
- **Authentication:** JWT (JSON Web Tokens)
- **HTTP Client:** Axios
- **Deployment:** Render.com

## ⚙️ Prerequisites
- Node.js (v14 or higher)
- MongoDB (Local or Atlas URL)

## 🛠️ Installation & Setup

1. **Navigate to the server directory:**
      npm install

2. **ENV File:**
PORT=5000
MONGO_URI=mongodb+srv://<your-db-user>:<your-password>@cluster0.mongodb.net/support_portal
JWT_SECRET=your_super_secret_key_here

3.  **Run the server:**
 npm run dev

 🔗 API Endpoints
Authentication

POST /api/auth/register - Create a new user account.
POST /api/auth/login - Login and receive a JWT token.
Portal Integration
POST /api/portal/settings - Save Freshdesk/HubSpot API credentials.
GET /api/portal/tickets - Fetch tickets from Freshdesk.
GET /api/portal/tickets/:id - Get ticket details & conversations.
POST /api/portal/hubspot-check - Check if the requester exists in HubSpot CRM.

Webhooks
POST /api/webhook/freshdesk - Receives real-time updates from Freshdesk.
GET /api/portal/webhook-logs - View stored webhook logs.
