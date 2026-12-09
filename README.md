# Notes Manager REST API

## About the Project
Notes Manager REST API is a backend project developed using Node.js and Express.js as part of the CodeOrbit Tech Full Stack Development Internship.

It allows users to create, view, update, and delete notes using HTTP requests.

## Technologies Used
- Node.js
- Express.js
- Postman
- JavaScript

## Features
- Create a new note
- Retrieve all notes
- Retrieve a single note by ID
- Update an existing note
- Delete a note
- Validate note title and content
- Return JSON responses with appropriate HTTP status codes

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/notes` | Get all notes |
| GET | `/api/notes/:id` | Get one note |
| POST | `/api/notes` | Create a note |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |

## How to Run
1. Install Node.js.
2. Open the project folder in the terminal.
3. Run `npm install`.
4. Run `node server.js`.
5. Open Postman and send requests to `http://localhost:3000`.

## Data Storage
Notes are stored temporarily in memory. Data resets when the server restarts.

## Testing
All five API endpoints can be tested using Postman.

## Internship
Project completed as part of the CodeOrbit Tech Full Stack Development Internship.
