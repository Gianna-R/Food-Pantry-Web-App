const express = require("express");
const volunteerRoutes = require("./volunteerRoutes");
const app = express();

app.use(express.json());
app.use("/api", volunteerRoutes);

app.get("/", (req, res) => {
    res.send("Volunteer Backend Test Server Running!");
});

app.listen(3001, () => {
    console.log("Volunteer test server running on port 3001");
});