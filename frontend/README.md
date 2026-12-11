# Job Application Tracker

Job Application Tracker is a MERN stack application developed to manage job applications in one place. It helps users keep track of the companies they have applied to, job roles, application dates and current application status.

## Features

- Add a new job application.
- Edit application details.
- Delete an application.
- View all applications in a dashboard.
- Search by company name or job role.
- Filter applications based on status.
- View the total number of applications and status-wise counts.
- Store application details in MongoDB.

## Technologies Used

- React.js
- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- HTML and CSS
- Axios
- Postman
- Git and GitHub

## Project Structure

The project has two main folders:

- `frontend` – Contains the React application and user interface.
- `backend` – Contains the Express server, API routes, controllers, database connection and Mongoose models.

## How the Application Works

The frontend is developed using React. When a user adds, edits or deletes an application, the frontend sends a request to the backend using Axios.

The backend handles these requests through Express APIs and uses Mongoose to communicate with MongoDB. The updated data is then displayed in the frontend.

## How to Run the Project

**Backend**

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and add your MongoDB connection string:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

**Frontend**

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the frontend URL shown in the terminal, usually `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/applications` | Get all applications |
| GET | `/api/applications/:id` | Get an application by ID |
| POST | `/api/applications` | Add an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |
| GET | `/api/health` | Check server status |

## Testing

I tested the main application features using the React frontend and Postman.

- Tested adding, editing and deleting applications.
- Checked GET, POST, PUT and DELETE API requests.
- Verified that application data is stored in MongoDB.
- Checked whether data remains available after refreshing the frontend.
- Tested required fields and invalid status values.
- Tested invalid application IDs and whitespace-only company names.
- Checked search and status filtering.

## AI Tools Used

I used the Code0 VS Code extension during development to understand the project structure, get suggestions for backend implementation and troubleshoot issues.

Some of the activities where I used Code0:

1. Understanding the existing project structure and planning the MERN architecture.
2. Getting assistance with Express backend setup and API development.
3. Working on CRUD functionality for job applications.
4. Debugging validation and API errors.

I also reviewed the generated code, ran the application locally and tested the APIs using Postman to verify the results.

## Future Improvements

- Add user registration and login.
- Add authentication and authorization.
- Deploy the application online.

## GitHub Repository

[Job Application Tracker](https://github.com/Prasannagoud2212/job-application-tracker)
