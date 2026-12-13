# Job Application Tracker

I developed this application to manage and track job applications in one place. Users can create an account, log in and maintain their job application details. It also helps users check the status of their applications through a dashboard.

## Features

- User registration and login
- Add new job applications
- Edit existing application details
- Delete applications
- Search by company name or job role
- Filter applications by status
- Dashboard with total application counts
- View recent applications
- Separate application records for each user

## Technologies Used

Frontend: React.js, JavaScript, HTML, CSS

Backend: Node.js, Express.js

Database: MongoDB, Mongoose

Authentication:JWT, bcryptjs

API Integration:Fetch API

Tools: VS Code, Postman, Git, GitHub, Code0

## Application Status

The application supports four job statuses:

- Applied
- Interview
- Selected
- Rejected

## Getting Started

### Backend Setup

1. Open the project folder in VS Code.
2. Open the terminal and run:

   ```bash
   cd backend
   ```

3. Install the required packages:

   ```bash
   npm install
   ```

4. Create a `.env` file inside the backend folder and add:

   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   ```

5. Start the backend server:

   ```bash
   npm run dev
   ```

### Frontend Setup

1. Open another terminal in VS Code.
2. Go to the frontend folder:

   ```bash
   cd frontend
   ```

3. Install the required packages:

   ```bash
   npm install
   ```

4. Start the frontend:

   ```bash
   npm run dev
   ```

5. Open the local URL shown in the terminal to use the application.

## API Details

The backend provides the following operations:

- User registration and login
- Get all job applications
- Get application details by ID
- Add a new application
- Update an application
- Delete an application

Application APIs require a valid login token.

## Application Architecture

The project is developed using the MERN stack.

- React: Handles the user interface and application pages.
- Node.js and Express.js:** Handle backend logic and API requests.
- MongoDB: Stores user details and job application records.
- JWT: Protects application APIs and manages user authentication.

The frontend communicates with the backend through REST APIs. The backend handles requests and interacts with MongoDB to store and retrieve data.

## AI Development Experience – Code0

I used the Code0 VS Code extension during the development of this project to get assistance with planning, backend development and debugging.

### 1. Project Planning and Structure
- Code0 assistance: Helped me plan the MERN application structure and understand how the frontend and backend should work together.
- My verification: I reviewed the suggested structure and checked the folders and files in VS Code.
- Outcome: Set up the frontend and backend separately.

### 2. Backend Setup and API Development
- Code0 assistance: Helped with Express server setup, MongoDB connection and creating API routes.
- My verification: I started the backend server and checked whether the MongoDB connection was successful.
- Outcome: The backend was running and connected to MongoDB.

### 3. CRUD Operations
- **Code0 assistance:** Helped implement APIs to add, view, update and delete job applications.
- **My verification:** I tested the API operations using Postman and checked whether the changes were saved in MongoDB.
- **Outcome:** The application supports all four CRUD operations.

### 4. Debugging and Validation
- Code0 assistance: Helped identify and fix API validation and error-handling issues.
- My verification: I tested missing fields, invalid status values, invalid application IDs and whitespace-only company names using Postman.
- Outcome:The APIs returned appropriate error responses, and valid application records were saved successfully.

## Screenshots

### Login Page
![Login Page](screenshots/login.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Applications
![Applications](screenshots/applications.png)

### Add Application
![Add Application](screenshots/add-application.png)

## Known Limitations

- Password reset is not currently available.
- Email verification is not implemented.
- Application reminders are not supported.
- Exporting application details is not available.

## Future Enhancements

- Application reminders
- Export application details
- Additional dashboard features

## Author

**Prasanna Bodige**

GitHub: [Prasannagoud2212](https://github.com/Prasannagoud2212)