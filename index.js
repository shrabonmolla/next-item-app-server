const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// In-memory items database
let items = [
  {
    id: "1",
    name: "Laptop",
    description: "Powerful laptop",
    price: 800,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1zwhySGCEBxRRFYIcQgvOLOpRGqrT3d7Qng&s",
  },
  {
    id: "2",
    name: "Phone",
    description: "Smart phone",
    price: 500,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn2nmWoa-66Yo5xylQwIiAxtvMrK2pB2l4CA&s",
  },
];

app.get("/", (req, res) => {
  res.send("my next server is on");
});

// Get all items
app.get("/items", (req, res) => {
  res.json(items);
});

// Get single item
app.get("/items/:id", (req, res) => {
  const item = items.find((i) => i.id === req.params.id);
  res.json(item);
});

// Add new item
app.post("/items", (req, res) => {
  const newItem = { id: Date.now().toString(), ...req.body };
  items.push(newItem);
  res.json(newItem);
});

app.listen(5000, () => {
  console.log("Express API running on http://localhost:5000");
});
