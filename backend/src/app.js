import express from "express";

const app = express();

app.use(express.json());

app.use("/api", (req, res) => {
    return res.status(200).json({ message: "This is a api route." })
})

export default app;