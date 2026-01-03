const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static("views"));
app.use(express.static("images"));

const emailDB = "muhammedaslamshahsofficial@gmail.com";
const passwordDB = "12345678";

app.post("/login", (req, res) => {
    const { email, password } = req.body;

    if (email === emailDB && password === passwordDB) {
        res.send("Login successful ...!!!");
    }
    return res.redirect("/");
});

const PORT = process.env.PORT || 3001;

app.listen(PORT);
