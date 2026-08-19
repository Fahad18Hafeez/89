const express = require('express');
const app = express();
const port = 3000;

app.use(express.static("public"))


app.get('/', (req, res) => {
    console.log("get")
  res.send('Hello World 2!');
});

app.put('/', (req, res) => {
    console.log("get")
  res.send('Hello World put.');
});

app.post('/', (req, res) => {
    console.log("post")
  res.send('Hello World post req.');
});

app.get('/index', (req, res) => {
    console.log("index")
  res.sendFile('templates/index.html',{root:__dirname});
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});