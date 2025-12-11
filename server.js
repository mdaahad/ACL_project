const express = require("express");
const path = require("path");
const app = express();

// Set EJS as template engine
app.set("view engine", "ejs");

// Serve static files
app.use(express.static("public"));

// Routes
app.get("/", (req, res) => {
    res.render("index", {
        title: "Immigrant Racism Awareness",
        heading: "Understanding Immigrant Racism"
    });
});

app.get("/index", (req, res) => {
    res.render("index", {
        title: "Immigrant Racism Awareness",
        heading: "Understanding Immigrant Racism"
    });
});

app.get("/about", (req, res) => {
    res.render("about", {
        title: "About – Immigrant Racism Awareness",
        heading: "About This Project"
    });
});

app.get("/sources", (req, res) => {
    res.render("sources", {
        title: "Sources – Immigrant Racism Awareness",
        heading: "Research Sources"
    });
});

// REQUIRED for Render (uses PORT variable)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
