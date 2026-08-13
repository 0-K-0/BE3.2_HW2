const express = require("express");
const app = express();
app.listen(2000, () => console.log("Server Started!"));

//1
app.get("/", (req, res) => res.send("Express server."));
//2
app.use(express.json());
const movies = [
  { id: 1, title: "Inception", director: "Christopher Nolan", year: 2010 },

  {
    id: 2,
    title: "The Godfather",
    director: "Francis Ford Coppola",
    year: 1972,
  },
];
app.post("/movies", (req, res) => {
  const newMovies = req.body;

  if (
    !newMovies.id ||
    !newMovies.title ||
    !newMovies.director ||
    !newMovies.year
  ) {
    return res
      .status(400)
      .json({ error: "id,title,director and year is required!" });
  } else {
    movies.push(newMovies);
    res.status(201).json({ message: `${newMovies.title} added successfully.` });
  }
});
//3
app.get("/movies", (req, res) => {
  return res.json(movies);
});
//4
const items = [
  { id: 1, itemName: "Spoon", color: "Silver", quantity: 8 },

  { id: 2, itemName: "Fork", color: "Silver", quantity: 8 },
];
app.post("/items", (req, res) => {
  const newItems = req.body;
  if (
    !newItems.id ||
    !newItems.itemName ||
    !newItems.color ||
    !newItems.quantity
  ) {
    res
      .status(400)
      .json({ error: "itemName,color and quantity is required!." });
  } else {
    items.push(newItems);
    res.status(200).json({ message: "newItem added successfully" });
  }
});
//5
app.get("/items", (req, res) => {
  res.json(items);
});
