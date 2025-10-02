console.log("hello express");
console.log("hello nodemon");

const express = require("express");
const os = require("os")
const path = require("path")

const app = express();

// create endpoints w app.get() default http action
// endpoint at the root
app.get("/", (req, res) => {
    console.log("root endpoint")
    res.send("hello from the root")
})

app.get("/system", (req, res) => {
    console.log("system endpoint")
    const sysObject = {
        platform: os.platform(),
        freemem: os.freemem(),
        release: os.release(),
    };
    res.send(sysObject)
})

app.get("/form", (req, res) => {
    console.log("form endpoint");
    res.sendFile(path.join(__dirname, "public", "index.html"));
    
})

app.get("/form-submit", (req, res) => {
    //console.log(req.query)
    const {firstName, lastName, phone} = req.query
    res.send(`ur name is ${firstName} ${lastName}`)}
)

app.listen(1005, () => {
    console.log("server started on http://localhost:1005")
})