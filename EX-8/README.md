# Experiment 8 — MongoDB CRUD

Use the official Node.js driver to insert five sample students, find students older than 20 with `$gt`, update Rahul's age with `$set`, and delete Sara's record. The program creates `studentDB.students` if needed.

## Run

Use Node.js 20.19 or newer. From this folder:

```powershell
npm ci
Copy-Item .env.example .env
npm start
```

Start MongoDB Community Server on port 27017 first, or set `MONGODB_URI` in `.env` to your Atlas connection string. Keep credentials private.

On an empty collection, the output includes:

```text
Inserted count: 5
Inserted IDs: { ... }
Students older than 20: [ ... ]
Update matched: 1 modified: 1
Updated student: { ... age: 22 ... }
Deleted count: 1
```

The query includes all students older than 20 in the collection. Updates and deletion target only the marked sample records. On a rerun, the script inserts the missing deleted sample and reuses the others. Run one copy at a time to avoid concurrent inserts.
