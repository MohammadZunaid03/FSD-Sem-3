# Experiment 7 — MongoDB database setup

Connect to MongoDB with the official Node.js driver and create the `students` collection in `studentDB`. Running the program again reports that the collection already exists.

## Run

Use Node.js 20.19 or newer. From this folder:

```powershell
npm ci
Copy-Item .env.example .env
npm start
```

Start MongoDB Community Server on port 27017 first, or put your MongoDB Atlas connection string in `.env`. Keep the real connection string private. The database name is selected by the program.

Expected first-run output:

```text
MongoDB connection successful.
Database: studentDB
Collection: students (created)
```

The connection is closed after setup. A connection failure is reported with a nonzero exit code.
