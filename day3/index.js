
const express = require("express");

const app = express();

// Enable JSON parsing
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Express API is working...");
});

// About route
app.get("/about", (req, res) => {
    res.send("This is the About page!");
});

// Contact route
app.post("/contact", (req, res) => {
    res.send("Contact form submitted!");
});
app.get("/api/user", (req, res) => {

    res.json({
        id: 1,
        name: "Ananya",
        role: "Intern",
        skills: ["Node.js", "Express.js", "Git"]
    });

});
// Route Parameters
app.get("/users/:id", (req, res) => {
    res.send(`User ID is: ${req.params.id}`);
});

// Query Strings
app.get("/search", (req, res) => {
    res.json(req.query);
});

// Start server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
