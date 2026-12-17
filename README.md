# LabTrack – Laboratory Asset & Equipment Management System

LabTrack is a MERN stack web application designed to simplify laboratory equipment management. It provides a centralized platform for managing equipment inventory, tracking borrowings and returns, monitoring maintenance activities, and maintaining transaction records.

The application supports role-based access for Admins and Lab Assistants to ensure that users can perform only the operations permitted by their roles.

## 1. Problem Statement

Laboratories manage various types of equipment that are frequently borrowed, returned, and sent for maintenance. Managing these activities manually can lead to inaccurate inventory records, difficulty tracking equipment availability, and a lack of transaction history.

LabTrack addresses these challenges by providing a centralized system for managing laboratory assets and their activities.

## 2. Features and Functionality

### Dashboard
- Displays total equipment and available quantities.
- Shows active borrowings and overdue borrowings.
- Displays active maintenance records.

### Equipment Management
- Add new equipment to the inventory.
- View and search equipment records.
- Edit equipment details.
- Retire equipment while preserving historical records.
- Track equipment quantity, location, category, and condition.

### Borrowing and Returns
- Record equipment borrowing details.
- Select borrowers and equipment from available records.
- Validate equipment availability before borrowing.
- Support partial and complete returns.
- Automatically update available quantities.

### Maintenance Management
- Report equipment issues.
- Assign maintenance priority.
- Track repair progress.
- Update repair status and record repair costs.
- Complete maintenance records.

### Transaction History
- Maintain records of equipment-related activities.
- Track who performed each activity.
- View transaction descriptions, quantities, and timestamps.

### User Management
- Admin can create and view user accounts.
- Supports two roles: Admin and Lab Assistant.
- Passwords are hashed before being stored.
- Public self-registration is not enabled.

### Authentication and Authorization
- Login and logout functionality.
- JWT-based authentication using HTTP-only cookies.
- Protected application routes.
- Role-based access restrictions.

## 3. Technologies Used

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Styling | CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JSON Web Token (JWT), bcryptjs |
| HTTP Client | Axios |
| Routing | React Router |
| Icons | Lucide React |
| API Testing | Thunder Client |
| Development Tool | Code0 VS Code Extension |

## 4. Application Architecture

LabTrack follows a client-server architecture.

- **Frontend:** React application responsible for the user interface and user interactions.
- **Backend:** Express.js application responsible for REST API endpoints, authentication, authorization, validations, and business logic.
- **Database:** MongoDB stores application data using Mongoose models.

### Architecture Flow

```text
             User
              |
              v
       React Frontend
              |
          Axios API
              |
              v
       Express REST API
              |
       Authentication
       & Authorization
              |
              v
       Controllers
              |
          Mongoose
              |
              v
          MongoDB
```

### Database Collections

| Collection | Purpose |
|---|---|
| Users | Stores user accounts and roles |
| Equipment | Stores laboratory equipment details |
| Borrowings | Stores borrowing and return records |
| Maintenance | Stores equipment maintenance records |
| Transactions | Stores activity history |

## 5. Project Structure

```text
LabTrack/
|
|-- client/
|   |-- public/
|   |-- src/
|       |-- assets/
|       |-- components/
|       |   |-- layout/
|       |-- context/
|       |-- pages/
|       |-- services/
|       |-- App.jsx
|       |-- App.css
|       |-- index.css
|       |-- main.jsx
|   |-- package.json
|
|-- server/
|   |-- scripts/
|   |   |-- seedAdmin.js
|   |-- src/
|       |-- config/
|       |-- controllers/
|       |-- middleware/
|       |-- models/
|       |-- routes/
|       |-- utils/
|       |-- app.js
|       |-- server.js
|   |-- .env.example
|   |-- package.json
|
|-- .gitignore
|-- README.md
```

## 6. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB (local installation or MongoDB Atlas)
- Git
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/sneha597-kim/LabTrack.git
cd LabTrack
```

### Step 2: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the `server` directory using `.env.example` as a reference.

Configure the following variables:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/labtrack
CLIENT_ORIGIN=http://localhost:5173
JWT_SECRET=your_secure_jwt_secret
ADMIN_NAME=LabTrack Administrator
ADMIN_EMAIL=admin@labtrack.com
ADMIN_PASSWORD=your_secure_admin_password
```

Use your own secure values. Never commit the actual `.env` file.

### Step 4: Seed the Initial Admin Account

```bash
npm run seed:admin
```

This creates the initial Admin account using the environment variables.

### Step 5: Start the Backend

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### Step 6: Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### Step 7: Start the Frontend

```bash
npm run dev
```

The frontend runs at:

`http://localhost:5173`

Open the frontend URL in your browser and log in using the Admin credentials configured in the backend environment.

## 7. API Overview

All API endpoints use the base URL:

`http://localhost:5000/api`

| Module | Method | Endpoint | Description |
|---|---|---|---|
| Authentication | POST | `/auth/login` | User login |
| Authentication | POST | `/auth/logout` | User logout |
| Authentication | GET | `/auth/me` | Get current user |
| Equipment | GET | `/equipment` | List equipment |
| Equipment | GET | `/equipment/:id` | Get equipment details |
| Equipment | POST | `/equipment` | Add equipment |
| Equipment | PUT | `/equipment/:id` | Update equipment |
| Equipment | DELETE | `/equipment/:id` | Retire equipment |
| Borrowings | GET | `/borrowings` | List borrowings |
| Borrowings | POST | `/borrowings` | Create borrowing |
| Borrowings | PATCH | `/borrowings/:id/return` | Return equipment |
| Maintenance | GET | `/maintenance` | List maintenance records |
| Maintenance | POST | `/maintenance` | Report maintenance |
| Transactions | GET | `/transactions` | View transaction history |
| Dashboard | GET | `/dashboard/summary` | Get dashboard summary |
| Users | GET | `/users` | List users |
| Users | POST | `/users` | Create user |

Protected endpoints require authentication. Certain operations additionally require Admin authorization.


## 8. Screenshots

The following screenshots demonstrate the main features and pages of LabTrack.

### Login Page
![Login Page](screenshots/login.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Equipment Management
![Equipment Management](screenshots/equipment.png)

### Borrowings and Returns
![Borrowings and Returns](screenshots/borrowings.png)

### Maintenance Management
![Maintenance Management](screenshots/maintenance.png)

### Transaction History
![Transaction History](screenshots/history.png)

### User Management
![User Management](screenshots/users.png)


## 9. AI Development Experience – Code0

The Code0 VS Code Extension was used as an AI development assistant during the development of LabTrack.

The development approach involved using Code0 for assistance while independently reviewing, implementing, and testing the application.

### Code0 Development Activities

**Activity 1: Application Architecture Analysis**

- Used Code0 to analyze the laboratory management problem and suggest an appropriate application architecture.
- Reviewed the proposed client-server architecture and MongoDB collection structure.
- Independently evaluated the suggested design before implementation.
- Outcome: Established a modular MERN application architecture.

**Activity 2: Implementation Planning**

- Used Code0 to develop a structured implementation plan covering backend setup, database models, authentication, APIs, and frontend integration.
- Reviewed the suggested implementation sequence and adapted it to the project requirements.
- Outcome: Established an organized development workflow.

**Activity 3: Borrowing Controller Code Review**

- Used Code0 to review the borrowing controller for input validation, error handling, concurrency issues, and edge cases.
- Code0 identified potential issues involving concurrent borrowing and returns, non-atomic database operations, overdue status updates, invalid IDs, due-date parsing, and notes validation.
- Independently verified the suggestions by examining `borrowingController.js` and tracing the related database operations.
- Confirmed the concurrency and partial-update risks, manual overdue processing, partial-return status issue, and missing controller-level validation.
- Outcome: Improved understanding of potential failure scenarios and identified areas for future improvements. The review was documented without applying unverified code changes.

## 10. Testing and Validation

The following workflows have been implemented and manually tested:

- Admin login and logout.
- Authentication persistence and protected routes.
- Equipment creation, editing, and retirement.
- Duplicate equipment asset-tag validation.
- Borrowing and partial/full returns.
- Maintenance reporting and status updates.
- Transaction history retrieval.
- Dashboard summary retrieval.
- User creation and role-based access.
- Lab Assistant access restrictions.

API testing was performed using Thunder Client, and frontend workflows were verified through the browser.

## 11. Known Limitations

- The application currently uses a single laboratory inventory context rather than multiple laboratory organizations.
- Concurrent borrowing operations are not protected by a complete MongoDB transaction.
- Maintenance records do not independently track the number of individual equipment units undergoing repair.
- Overdue borrowing status currently depends on the overdue-update API being executed.
- The application has been developed and tested locally; production deployment has not been configured.

## 12. Future Enhancements

- Email notifications for overdue equipment.
- Advanced inventory reports and analytics.
- Export reports to CSV or PDF.
- Equipment QR code generation.
- Automated overdue status updates.
- More detailed maintenance tracking.

## 13. Repository

**GitHub:** https://github.com/sneha597-kim/LabTrack

---

Developed as a MERN Stack Technical Assignment.

**Project:** LabTrack – Laboratory Asset & Equipment Management System
