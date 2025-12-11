const express = require("express");
const cors = require("cors");

const topupRoute = require("./routes/topup.route");

const app = express();

app.use(cors());
app.use(express.json());

// ROUTES
app.use("/api/topup", topupRoute);

// RUN SERVER
app.listen(5000, () =>
    console.log("Server is running on port 5000...")
);
