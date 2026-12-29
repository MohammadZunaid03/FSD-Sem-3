# Assignment 5 — Student Records REST API

## Objective

Create a persistent student record API with Express, MongoDB and Mongoose. The model requires a name, unique email, age of at least 18 and course. Enrollment date defaults to the current date.

## Technologies and structure

Node.js, Express, MongoDB, Mongoose and dotenv.

```text
Assignment 5/
  config/db.js                       MongoDB connection
  models/Student.js                  Mongoose schema
  routes/studentRoutes.js            REST routes
  controllers/studentController.js   Request handlers
  app.js                            Express middleware
  server.js                         Server entry point
  test/students.test.js             HTTP integration test
  .env.example
  .gitignore
  package.json
  package-lock.json
```

## Install and configure

Use Node.js 20.19 or newer and a running MongoDB Community Server or MongoDB Atlas database.

```powershell
npm ci
Copy-Item .env.example .env
```

The example uses `mongodb://127.0.0.1:27017/studentRecordsDB`. For Atlas, replace `MONGODB_URI` in the local `.env` with your connection string and database name. Configure your Atlas database user and allowed network access first. Keep the connection string private. The server defaults to port 5000.

```powershell
npm start
```

The server connects to MongoDB and waits for the unique email index before listening.

## Endpoints

| Method | Path | Response |
| --- | --- | --- |
| POST | /students | 201, created student |
| GET | /students | 200, array of students |
| GET | /students?minAge=20 | 200, students aged 20 or older |
| GET | /students/:id | 200, student |
| PUT | /students/:id | 200, updated student |
| DELETE | /students/:id | 200, deletion message |

Invalid IDs, data and filters return 400. Missing records return 404. Duplicate emails return 409. Unexpected database failures return 500.

## Example requests

Use Postman or curl with `Content-Type: application/json`. POST this body to `http://localhost:5000/students`.

```json
{"name":"Nisha Rao","email":"nisha@example.com","age":21,"course":"FSD"}
```

The 201 response includes a generated `_id` and enrollment date.

```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Nisha Rao",
  "email": "nisha@example.com",
  "age": 21,
  "course": "FSD",
  "enrollmentDate": "2026-01-01T00:00:00.000Z"
}
```

Use the returned ID for GET, PUT or DELETE. A PUT body such as `{"age":23}` updates the age using `$set`. DELETE returns `{"message":"Student deleted."}`.

## Test

```powershell
npm test
```

The integration test starts a temporary real MongoDB server and the API, exercises all endpoints, and verifies stored changes, duplicate email handling, age validation and missing records. The first run may download a MongoDB binary and requires internet access and a supported platform. The test does not use your configured database.
