# Experiment 9 — Express and MongoDB REST API

This independent project stores students in `studentDB.students` using Express and the official MongoDB driver.

## Run

Use Node.js 20.19 or newer and start MongoDB locally on port 27017, or use an Atlas connection string.

```powershell
npm ci
Copy-Item .env.example .env
npm start
```

Set `MONGODB_URI` in the local `.env` for Atlas. Set `PORT` to change the default port 3000. Keep credentials private.

## Endpoints

| Method | Path | Result |
| --- | --- | --- |
| POST | /students | 201, created student |
| GET | /students | 200, student array |
| PUT | /students/:id | 200, updated student |
| DELETE | /students/:id | 200, deletion message |

POST and PUT require a JSON object containing `name`, integer `age`, `course` and `email`. Invalid requests or IDs return 400. A missing student returns 404. PUT expects all four fields.

Example body:

```json
{"name":"Nisha Rao","age":21,"course":"FSD","email":"nisha@example.com"}
```

Use Postman or curl with `Content-Type: application/json`. Replace `ID` with the `_id` returned by POST. PUT takes the same body with the desired values. DELETE returns `{"message":"Student deleted."}`.

## Test

```powershell
npm test
```

The integration test starts a temporary real MongoDB server and uses curl to exercise all four endpoints, invalid IDs and missing records. It checks the stored data directly. The first run downloads a MongoDB binary and requires internet access, a supported platform and curl.
