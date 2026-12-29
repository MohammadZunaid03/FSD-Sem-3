# Experiment 4 — GraphQL API module

Two Express and express-graphql examples expose a message query and a nested student type through GraphiQL.

Install Node.js 20.19 or newer. From this folder run `npm install`, then `npm start` for the message example or `npm run start:student` for the student example. Run one server at a time.

Open [localhost:3000/graphql](http://localhost:3000/graphql). Try `{ message }` or `{ student { name branch age } }` with the corresponding server.
