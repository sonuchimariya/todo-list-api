
# Collaborative To-Do List REST API

## Introduction

This project is a REST API for managing tasks. It is developed using Node.js, Express.js, MongoDB, and Mongoose.

Users can create, view, update, and delete tasks.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv
- Nodemon

## Installation

1. Clone the repository.
2. Install dependencies:

   npm install

3. Create a .env file in the project folder.
4. Add your MongoDB connection string:

   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   NODE_ENV=development

5. Start the development server:

   npm run dev

## API Endpoints

| Method | Endpoint | Description |
| POST | /api/tasks | Create a task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks?completed=true | Get completed tasks |
| GET | /api/tasks?completed=false | Get incomplete tasks |
| GET | /api/tasks/:id | Get one task |
| PATCH | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Database

MongoDB Atlas is used to store task information.

Each task contains a title, description, completion status, due date, and automatic timestamps.

## API Testing

The api.http file is used to test the API requests through the REST Client extension in Visual Studio Code.

## Author

Sonu Chimariya
