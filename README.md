# Contact Management API

A RESTful API for managing contacts with user authentication built with Node.js, Express, and MongoDB.

## Features

- User registration and authentication with JWT
- Create, read, update, and delete contacts
- Each user can only access their own contacts
- Input validation and error handling
- Secure password hashing with bcrypt

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)

## Installation

1. Clone the repository and navigate to the Backend directory

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Update the `.env` file with your configuration:
   - Set a strong JWT_SECRET
   - Update MONGODB_URI if needed

5. Start MongoDB (if running locally):
```bash
mongod
```

6. Start the server:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The API will be available at `http://localhost:3000`

## API Endpoints

### Authentication

#### Register a new user
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

Response includes a JWT token to be used for authenticated requests.

### Contacts (Requires Authentication)

All contact endpoints require the JWT token in the Authorization header:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Create a new contact
```
POST /api/contacts
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN

{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+1234567890",
  "address": "123 Main St, City, Country"
}
```

#### Get all contacts
```
GET /api/contacts
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Get a specific contact
```
GET /api/contacts/:id
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Update a contact
```
PUT /api/contacts/:id
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN

{
  "name": "Jane Smith Updated",
  "email": "jane.new@example.com",
  "phone": "+1234567890",
  "address": "456 New St, City, Country"
}
```

#### Delete a contact
```
DELETE /api/contacts/:id
Authorization: Bearer YOUR_JWT_TOKEN
```

## Project Structure

```
Backend/
├── config/
│   └── db.js              # Database configuration
├── models/
│   ├── User.js            # User model
│   └── Contact.js         # Contact model
├── routes/
│   ├── authRoutes.js      # Authentication routes
│   └── contactRoutes.js   # Contact management routes
├── middleware/
│   └── auth.js            # Authentication middleware
├── controllers/
│   ├── authController.js  # Authentication logic
│   └── contactController.js # Contact management logic
├── server.js              # Application entry point
├── package.json
├── .env.example
└── README.md
```

## Security Features

- Passwords are hashed using bcryptjs before storing
- JWT tokens for secure authentication
- Protected routes that require authentication
- Users can only access their own contacts
- Input validation on all endpoints

## Error Handling

The API returns appropriate HTTP status codes:
- 200: Success
- 201: Created
- 400: Bad Request (validation errors)
- 401: Unauthorized
- 404: Not Found
- 500: Server Error

## License

ISC
