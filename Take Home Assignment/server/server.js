const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();

//  Load movies data from server/movies_metadata.json
const movies = JSON.parse(
  fs.readFileSync(path.join(__dirname, "movies_metadata.json"), "utf-8")
);

// A test route to make sure the server is up.
app.get("/api/ping", (request, response) => {
  console.log("Received GET request to /api/ping");
  response.send("pong!");
});

// Route to list movies (title, tagline, vote_average)
app.get("/api/movies", (request, response) => {
  console.log("Received GET request to /api/movies");
  response.json(
    movies.map((m) => ({
      id: m.id,
      title: m.title,
      tagline: m.tagline,
      vote_average: m.vote_average,
    }))
  );
});

//  Route to get single movie by ID (all fields)
app.get("/api/movies/:id", (request, response) => {
  console.log(" Received GET request to /api/movies/:id");
  const movie = movies.find((m) => m.id == request.params.id);
  movie
    ? response.json(movie)
    : response.status(404).send({ error: "Movie not found" });
});

// Express port-switching logic
let port;
console.log("NODE_ENV is", process.env.NODE_ENV);
if (process.env.NODE_ENV === "production") {
  port = process.env.PORT || 3000;
  app.use(express.static(path.join(__dirname, "../build")));
  app.get("*", (request, response) => {
    response.sendFile(path.join(__dirname, "../build", "index.html"));
  });
} else {
  port = 3001;
  console.log("Not seeing your changes as you develop?");
  console.log(
    "Do you need to set 'start': 'npm run development' in package.json?"
  );
}

app.listen(port, () =>
  console.log(`Server running at http://localhost:${port}`)
);