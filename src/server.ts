import express from "express";
import cors from "cors";
import postsRouter from "./routes/posts.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Dynamic Internal Interlinking Engine API"
    });
});

app.use("/posts", postsRouter);


app.listen(3000, () => {
    console.log("Server running on port 3000");
});