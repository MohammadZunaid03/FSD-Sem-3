# Full Stack Development — Semester 3

A portfolio of Semester 3 FSD practical assignments, Node.js experiments, backend projects, REST and GraphQL APIs, and database implementations.

**Author:** Mohammad Zunaid · [GitHub](https://github.com/MohammadZunaid03)

## Navigation

[Experiments](#experiments) · [Assignments](#assignments) · [Frontend](Frontend/README.md) · [FS Module](FS%20Module/README.md) · [Getting started](#getting-started) · [MongoDB](#mongodb-configuration)

## Technology stack

| Area | Technologies |
| --- | --- |
| Web pages | HTML5, CSS3, JavaScript |
| Backend | Node.js, HTTP and file system modules, Express.js |
| APIs | REST, GraphQL, express-graphql |
| Data | JSON files, MongoDB, official MongoDB driver, Mongoose |
| Tooling | npm, Git, GitHub |

## Experiments

| Experiment | Project | Description | Folder |
| --- | --- | --- | --- |
| EX-1 | Event handling | Custom emitter, Node events and event-loop order | [EX-1](EX-1/) |
| EX-2 | File CRUD | Create, read, update and delete a text file | [EX-2](EX-2/) |
| EX-3 | HTTP server | Serve a plain-text response with Node HTTP | [EX-3](EX-3/) |
| EX-4 | GraphQL API module | Message and student queries in GraphiQL | [EX-4 API MODULE](EX-4%20API%20MODULE/) |
| EX-5 | Express exercises | Student routes and product CRUD examples | [EX-5](EX-5/) |
| EX-6 | File-backed pages | Serve HTML pages using Express and fs | [EX-6](EX-6/) |
| EX-7 | MongoDB setup | Create `studentDB.students` | [EX-7](EX-7/) |
| EX-8 | MongoDB CRUD | Insert, filter, update and delete students | [EX-8](EX-8/) |
| EX-9 | Student REST API | Express and MongoDB student endpoints | [EX-9](EX-9/) |
| EX-10 | GitHub preparation | Documentation, templates and Git status check | [EX-10](EX-10/) |

## Assignments

| Assignment | Project | Description | Folder |
| --- | --- | --- | --- |
| 1 | Product API | Express product CRUD and category filtering | [Assignment 1 FSD](Assignment%201%20FSD/) |
| 2 | Library Management System | Book management with a browser UI and JSON file storage | [Assignment 2 Library](Assignment%202%20Library/) |
| 3 | Static page and custom headers | Node HTTP routes for home, about and request information | [Assignment 3](Assignment%203/) |
| 4 | Railway Ticket Booking | GraphQL trains, passengers, PNRs and seat management | [Assignment 4](Assignment%204/) |
| 5 | Student Records | Persistent Mongoose REST API with age filtering | [Assignment 5](Assignment%205/) |

## Assignment highlights

- **Assignment 2** serves the library interface and `/api/books` CRUD routes from Express. Records are stored in `books.json`.
- **Assignment 3** uses Node's HTTP module for `/`, `/about` and `/info`, including a custom response header.
- **Assignment 4** exposes `/graphql` with GraphiQL, nested booking information and mutations to book or cancel tickets. Its sample data resets on restart.
- **Assignment 5** provides `/students` and `/students/:id` with Mongoose validation, unique email indexing and `minAge` filtering.

## Getting started

Install Node.js 20.19 or newer, npm and Git. Clone the [repository](https://github.com/MohammadZunaid03/FSD-Sem-3) and open the desired project directory.

```powershell
git clone https://github.com/MohammadZunaid03/FSD-Sem-3.git
cd FSD-Sem-3
```

- For EX-1, EX-2 and EX-3, run the JavaScript file shown in that folder's README. These use Node's built-in modules.
- For projects with a `package.json`, run `npm install` inside that project. Use its README for the specific entry point and available scripts.
- EX-4 and EX-5 have multiple examples. Select the documented script for the example you want to run.
- Assignment 3 runs with `node server.js`. Assignments 4 and 5 use `npm start` after installation and configuration.
- EX-10 runs with `node prepare.js` inside its folder.

## MongoDB configuration

Start MongoDB Community Server locally or use MongoDB Atlas. In EX-7, EX-8, EX-9 or Assignment 5, copy `.env.example` to `.env` and set `MONGODB_URI` to your connection string. Keep the real `.env` private.

| Project | Database and collection | Run after configuration |
| --- | --- | --- |
| EX-7 | `studentDB.students` | `npm start` creates the collection |
| EX-8 | `studentDB.students` | `npm start` runs the sample CRUD sequence |
| EX-9 | `studentDB.students` | `npm start` serves the API |
| Assignment 5 | `studentRecordsDB.students` with the example URI | `npm start` serves the API |

EX-9 and Assignments 4 and 5 also provide `npm test`. MongoDB integration tests use a temporary server and may download a MongoDB binary on first run.

## Repository structure

```text
FSD-Sem-3/
├── EX-1/
├── EX-2/
├── EX-3/
├── EX-4 API MODULE/
├── EX-5/
├── EX-6/
├── EX-7/
├── EX-8/
├── EX-9/
├── EX-10/
├── Assignment 1 FSD/
├── Assignment 2 Library/
├── Assignment 3/
├── Assignment 4/
├── Assignment 5/
├── Frontend/
├── FS Module/
├── README.md
└── .gitignore
```

## Learning outcomes

The practicals demonstrate event-driven programming, file and HTTP operations, Express routing, API testing, GraphQL relationships, database CRUD, input validation and Git-based project organization.

## Author

Mohammad Zunaid · [GitHub](https://github.com/MohammadZunaid03)
