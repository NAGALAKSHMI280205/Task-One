const express = require("express");
const bodyParser = require("body-parser");

const app = express();

// middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");

// serve static files
app.use(express.static("public"));

// ROUTES ---------------------------------

//  show form
app.get("/", (req, res) => {
    res.render("index");
});

//  handle form submission
app.post("/submit", (req, res) => {
    const username = req.body.username;

    // Pass data to EJS template
    res.render("result", { username });
});

// ----------------------------------------

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
