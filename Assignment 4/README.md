# Assignment 4 — Railway Ticket Booking GraphQL API

## Objective

Manage trains, passengers and bookings through a nested GraphQL API. Bookings reduce the available seat count, and cancellation restores one seat.

## Technologies and structure

Node.js, Express, GraphQL and express-graphql with GraphiQL.

```text
Assignment 4/
  schema/schema.js        GraphQL types and operations
  data/database.js        Sample in-memory data
  resolvers/resolvers.js  Queries and mutations
  app.js                  Express and GraphQL middleware
  server.js               Server entry point
  test/booking.test.js    HTTP integration test
  .env.example
  .gitignore
  package.json
  package-lock.json
```

## Install and run

Use Node.js 20.19 or newer.

```powershell
npm ci
Copy-Item .env.example .env
npm start
```

Open [GraphiQL](http://localhost:4000/graphql). Set `PORT` in `.env` to change the port. Data is held in memory and resets when the server restarts.

## Queries

Search for trains with available seats.

```graphql
query {
  searchTrains(source: "Mumbai", destination: "Delhi") {
    id trainNumber name availableSeats
  }
}
```

The initial result includes train `T1` with two seats.

```graphql
query {
  bookingByPNR(pnr: "PNR1001") {
    pnr status seatClass
    train { name source destination }
    passenger { name age bookings { pnr } }
  }
}
```

The sample booking belongs to Aisha Khan on Rajdhani Express.

## Mutations

```graphql
mutation {
  bookTicket(input: { trainId: "T1", passengerId: "P2", seatClass: AC_2 }) {
    pnr status seatClass
    train { id availableSeats }
    passenger { id name }
  }
}
```

The response has a generated PNR, status `CONFIRMED`, and one remaining seat on T1. Allowed classes are `SLEEPER`, `AC_3` and `AC_2`.

Use the returned PNR to cancel.

```graphql
mutation {
  cancelTicket(pnr: "REPLACE_WITH_RETURNED_PNR") {
    pnr status train { availableSeats }
  }
}
```

Replace the placeholder before executing. The response shows `CANCELLED` and restores the seat. Invalid PNRs, missing records, unavailable seats and repeated cancellations return GraphQL errors.

## Test

```powershell
npm test
```

The test starts an HTTP server and checks GraphiQL, nested queries, booking, seat counts, cancellation and invalid requests.
