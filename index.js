import express from 'express';
import bodyParser from 'body-parser';
import dotenv from "dotenv";
import routes from "./src/route/routes.js";
import cors from 'cors';

dotenv.config();

const port=process.env.PORT;

const app = express();

app.use(bodyParser.json());

routes(app);

app.use(cors());

app.listen(port , "0.0.0.0", ()=>{
    console.log(`tourne sur ${port}`);
    
});

