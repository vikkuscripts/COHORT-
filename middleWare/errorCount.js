const express = require('express');

const app = express();

let errCount = 0;

app.get(function (req, res) {
  throw new Error("user not found");
  res.status(200).json({ name: "john" });
})

app.post('/user', fucntion(res, req){

})

app.use(function (err, req, req, next) {

})