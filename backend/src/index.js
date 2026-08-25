import express from 'express';
import mediaRouter from "./router/media.js";
import cors from 'cors';


const app = express();
//Global middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use("/api", mediaRouter);

//Fallback route
app.use((req, res) => {
    return res.status(404).json({ error: "Page Not Found." });
});

export default app;