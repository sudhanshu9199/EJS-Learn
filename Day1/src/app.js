const express = require("express");
const morgan = require('morgan');

const app = express();

app.use(morgan("dev"));

app.set("view engine", "ejs");

app.post("/api/auth/register", (req, res) => {
  res.status(201).send({
    message: "User registered successfully!",
  });
});

app.get('/', (req, res) => {
    res.render('mama', {
        message: 'Heelo from EJS',
        messages:[
            'Hello from EJS',
            'Welcome to the Express View Engine',
            'This is a sample message',
            'EJS makes templating easy',
            'Enjoy coding with EJS'
        ],
        htmls: [
            `<h1>Helps Need</h1>`,
            `<p>Fat the weight</p>`,
            `<button>On Click</button>`,
        ]
    })
})


module.exports = app;
