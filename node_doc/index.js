import express from "express";

const app = express();
const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Hello World from dockerized app!");
});

app.listen(port, () => {
    console.log(`Docker App listening on port ${port}`);
})