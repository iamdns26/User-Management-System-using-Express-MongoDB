const express = require('express');
const app = express();
const port = 3000;

const userModel = require('./models/user');

app.set("view engine", "ejs");

const path = require('path');
// optional when folder name is other than views
app.set("views",path.join(__dirname, "views"));
// we can use static files like css, js, images etc
app.use(express.static(path.join(__dirname, "public")));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/",(req,res)=>{
    res.render("index");
});

app.get("/read", async (req, res) => {
    let users = await userModel.find();
    res.render("read",{ users });
});

app.get("/delete/:id", async (req, res) => {
  
  let deleteUser = await userModel.findByIdAndDelete({_id: req.params.id}); ;
  res.redirect("/read");
});

app.get("/edit/:id", async (req, res) => {
  let user = await userModel.findById(req.params.id);
  res.render("edit", { user });
});

app.post("/update/:id", async (req, res) => {
  let { name, email, image } = req.body;
  let user = await userModel.findOneAndUpdate(
    { _id: req.params.id },
    { name, email, image },
    { new: true }
  );
  res.redirect("/read");
});

app.post("/create", async (req, res) => {
  // get all data from form
  let { name, email, image } = req.body;
  let user = await userModel.create({
    name,
    email,
    image,
  });
  res.redirect("/read");
});



app.listen(port);