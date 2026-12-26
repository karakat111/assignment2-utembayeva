# Assignment 2: Movies API with Express

Utembayeva Karakat, SE-2535. Last digit of student ID: 2, variant 2 (Movies).

## Run
`npm install`, then `npm start` or `npm run dev`.

## Endpoints
- GET /
- GET /api/movies (filter: ?genre=)
- GET /api/movies/:id
- POST /api/movies
- PUT /api/movies/:id
- PATCH /api/movies/:id
- DELETE /api/movies/:id

## Architecture
A request first gets an ID, then the logger and express.json() run. The router chooses the path and method. For POST, PUT and PATCH the validation middleware checks the body. The controller calls the model and sends the JSON response, and only the model works with the file. Unknown paths go to notFound, errors go to errorHandler.

## What Express replaced
- Matching paths and methods by hand (express.Router).
- Reading the body stream and JSON.parse (express.json()).
- Parsing the URL and query with new URL (req.query).
- Extracting id with a regular expression (req.params).
- Setting headers and JSON.stringify (res.json()).
- try/catch around async handlers (Express 5 passes errors to the error handler).

## AI usage statement
Claude explain the task
