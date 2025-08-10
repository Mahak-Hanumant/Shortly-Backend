import express from "express";
import "dotenv/config";
import cors from "cors";
import connectToDB from "./config/db.js";
import urlRouter from "./routes/url.js";
import { redirectToUrl } from "./controllers/Url.js";


const app=express();
app.use(express.json());
app.use(cors());
const port=process.env.PORT || 5000;

//connect to db
connectToDB();

//api routes
app.use('/api/url', urlRouter);
app.get('/:shortId', redirectToUrl);


app.listen(port, () => {
  console.log("Server started at port "+port);
});