// require("dotenv").config();
import "dotenv/config";
import express from "express";

const app = express();
const port = process.env.PORT || 4000;

// app.get("/", (req, res) => {
//   res.send("Hello");
// });

// app.get("/ice-tea", (req, res) => {
//   res.send("Hello i'm ice tea!!");
// });

// app.get("/twitter", (req, res) => {
//   res.send("Welcome to twitter");
// });

app.use(express.json());

let teaData = [];
let nextId = 1;

// add new tea
app.post("/teas", (req, res) => {
  const { name, price } = req.body;
  const newTea = { id: nextId++, name, price };
  teaData.push(newTea);

  res.status(200).send(newTea);
});

// Prints array
app.get("/teas", (req, res) => {
  res.status(200).send(teaData);
});

// finding by id
app.get("/teas/:id", (req, res) => {
  const tea = teaData.find((t) => t.id === parseInt(req.params.id)); //req.params takes inout from the url

  if (!tea) {
    res.status(404).send("Tea not boiled");
  }

  res.status(200).send(tea);
});

// Update resources which are already present in the array
app.put("/teas/:id", (req, res) => {
  // const teaID = req.params.id
  const tea = teaData.find((t) => t.id === parseInt(req.params.id)); //returns the first matching element
  if (!tea) {
    return res.status(404).send("tea not found");
  }

  const { name, price } = req.body;
  tea.name = name;
  tea.price = price;

  return res.status(200).send(tea);
});

//delete tea
app.delete("/teas/:id", (req, res) => {
  //   if (teaData.find((t) => t.id === parseInt(req.params.id))) {
  //     return res.status(404).send("Tea not found");
  //   }
  //   teaData = teaData.filter((t) => t.id !== parseInt(req.params.id));
  // console.log("Delete");

  //   return res.status(200).send(teaData);

  const index = teaData.findIndex((t) => t.id === parseInt(req.params.id));
  // console.log(index);

  if (index === -1) {
    return res.status(404).send("Tea not found");
  }

  teaData.splice(index, 1);

  return res.status(205).send("deleted");
});

app.listen(port, () => {
  console.log(`Server is running at port: ${port}...`);
});
