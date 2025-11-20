import express from 'express'
const app = express();
const PORT = 9000;

app.get("/product", (req, res) => {
    return res.json({
        id: 1,
        name: "harsh"
    });
})

app.listen(PORT, () => {
    console.log(`Server running on port  ${PORT}`)
})