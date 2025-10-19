const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const cors = require("cors");
const cookie = require("cookie-parser");
const rootRouter = require("./routes/index.route");
const app = express();
const Port = process.env.PORT || 5000;


app.use(express.json());
app.use(cors(["http://localhost:5173"]));
app.use(cookie());
app.use("/api/v1", rootRouter);



app.listen(Port, () => {
    console.log(`Server is running on port ${Port}`);
});