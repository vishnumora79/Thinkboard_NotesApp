import express from "express";
import notesRoutes from "./routes/notesRoutes.js"
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/ratelimiter.js";



dotenv.config();
const PORT = process.env.PORT; 

const app = express();

app.use(express.json());
app.use(rateLimiter);


app.use("/api/notes", notesRoutes);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Server started on PORT: ", PORT);
    });
});


// mongodb+srv://moravishnu2005_db_user:AbfxTd02NnUJ0j56@cluster0.bydmmoq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0