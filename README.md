# Student API (MVC Structure)

This project is a simple Student Management API built using Node.js and Express following the MVC (Model-View-Controller) architecture.

## Features
- Retrieve all students
- Add a new student
- Delete a student by ID

## Project Structure

student-api
│
├── controllers
│   └── studentController.js
│
├── routes
│   └── studentRoutes.js
│
├── server.js
├── package.json
└── .gitignore

## API Endpoints

### GET /students
Returns a list of all students.

### POST /students
Adds a new student.

Example Request Body:
{
"name": "Sathwik",
"age": 22
}

### DELETE /students/:id
Deletes a student by ID.

Example:
DELETE /students/1

## Technologies Used
- Node.js
- Express.js
- MVC Architecture
- Thunder Client / Postman for API testing

## Author
Sathwik Krishna
