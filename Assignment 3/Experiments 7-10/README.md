# FSD Semester 3 — Experiments 7–10

A Node.js practical project using Express and the official MongoDB driver. Experiment 7 creates the database collection, Experiment 8 demonstrates CRUD, Experiment 9 serves a REST API, and Experiment 10 documents and publishes the project with Git.

## Project structure

```text
Experiments 7-10/
  config/db.js                  MongoDB connection and collection setup
  experiments/experiment7.js    Database setup
  experiments/experiment8.js    CRUD demonstration
  models/Student.js              Student input validation
  controllers/studentController.js
  routes/studentRoutes.js
  app.js                        Express middleware and routes
  server.js                     Connect and start the API
  test/integration.test.js      Real MongoDB and HTTP integration test
  .env.example
  .gitignore
  package.json
  package-lock.json
  README.md
```

The earlier static HTTP practical remains in `Assignment 3/server.js`.

## Installation and MongoDB setup

Use Node.js 20.19 or newer and npm. In a terminal, enter this directory and run:

```powershell
npm ci
Copy-Item .env.example .env
```

For local MongoDB, install MongoDB Community Server and start its service or run its server instance according to the MongoDB installation instructions. The example URI expects a server on port 27017. Set `MONGODB_URI=mongodb://127.0.0.1:27017` in `.env`.

For MongoDB Atlas, create a cluster and database user, allow your current IP in the project's network access settings, and copy the driver's connection string into `MONGODB_URI` in your local `.env`. Replace the username and password placeholders with your own values, percent-encoding special characters in the password. The code always selects `studentDB` and `students`, even if the URI contains a different database name. Keep credentials in the local environment or `.env` and never commit them. Set `PORT` to change the API port.

## Experiment 7 — Database setup

```powershell
npm run setup
```

On the first successful run:

```text
MongoDB connection successful.
Database: studentDB
Collection: students (created)
```

Subsequent runs report `already exists`. MongoDB creates the database when the collection is created. Connection failures produce an error and a nonzero exit code.

## Experiment 8 — CRUD

```powershell
npm run crud
```

On an empty collection the script inserts five students, finds all students with `{ age: { $gt: 20 } }`, updates Rahul's age to 22 with `$set`, and deletes Sara. It prints the inserted IDs, retrieved records, update result and deletion count. Expected summary on the first run:

```text
Inserted count: 5
Inserted IDs: { ... }
Students older than 20: [ ... ]
Update matched: 1 modified: 1
Updated student: { ... age: 22 ... }
Deleted count: 1
```

The first query returns Aisha, Meera and Sara on an otherwise empty collection. Four sample records remain after deletion. On a rerun, only the missing sample is inserted, and existing samples are reused. The script uses a sample marker to limit updates and deletion to its own records. Run one copy at a time to avoid concurrent inserts.

## Experiment 9 — REST API

```powershell
npm start
```

Expected startup output is `Student API running at http://localhost:3000` with the default port. Use Postman, Thunder Client or curl. Send JSON with `Content-Type: application/json`. PUT expects all four student fields.

| Method | Path | Success |
| --- | --- | --- |
| POST | /students | 201, created student |
| GET | /students | 200, array of students |
| PUT | /students/:id | 200, updated student |
| DELETE | /students/:id | 200, deletion message |

Invalid input or an invalid ObjectId returns 400. A valid ID with no matching student returns 404. Unexpected server errors return 500.

Example requests using PowerShell and curl.exe. Replace `STUDENT_ID` with the `_id` from POST. The commands write JSON to a file to avoid shell quoting differences.

```powershell
Set-Content student.json '{"name":"Nisha Rao","age":21,"course":"FSD","email":"nisha@example.com"}' -Encoding ascii
curl.exe -X POST http://localhost:3000/students -H "Content-Type: application/json" --data-binary '@student.json'
curl.exe http://localhost:3000/students
Set-Content student.json '{"name":"Nisha Rao","age":22,"course":"FSD","email":"nisha@example.com"}' -Encoding ascii
curl.exe -X PUT http://localhost:3000/students/STUDENT_ID -H "Content-Type: application/json" --data-binary '@student.json'
curl.exe -X DELETE http://localhost:3000/students/STUDENT_ID
Remove-Item student.json
```

Example POST response, with a generated ID:

```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Nisha Rao",
  "age": 21,
  "course": "FSD",
  "email": "nisha@example.com"
}
```

GET returns an array of these records. PUT returns the same record with age 22. DELETE returns `{"message":"Student deleted."}`.

## Testing

```powershell
npm test
```

The integration test starts a temporary real MongoDB server using `mongodb-memory-server`, runs setup and runs CRUD twice, starts the Express server, and checks all four endpoints with curl against the database. It also checks invalid IDs, missing records and invalid JSON. Install curl if it is unavailable. The first run downloads a MongoDB binary and needs internet access and a supported platform. The test uses its own temporary database and does not connect to your configured MongoDB instance. Successful output includes a passing test and zero failures.

## Experiment 10 — GitHub

This project is part of the FSD Semester 3 repository. The lockfile is committed for repeatable installation. Local environment files, installed packages and logs are ignored. Review changes with `git status` before committing and push to the repository's `main` branch without force.
