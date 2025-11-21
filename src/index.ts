import {config} from "dotenv";
config({path: "./Config/dev.env"});
import express from "express";
import { bootstrap } from "./app_controller.js";

const app = express();
// console.log(process.env.TOKEN_KEY, process.env.PORT, process.env.DB_URL);


bootstrap(app, express)
{
    app.listen(process.env.PORT, ()=>{
        console.log(`App is running on port: ${process.env.PORT}`);
    });
};