const express = require('express');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is required');
}
const app = express();
app.use(express.json());


const Users = [];


app.post("/signup", function (req, res) {
  const username = req.body.username;
  const password = req.body.password;

  Users.push({
    username: username,
    password: password
  })

  res.json({
    message: "you are signed In"
  })
})

app.post("/signin", function (req, res) {
  const username = req.body.username;
  const password = req.body.password;

  let foundUser = null;

  for (let i = 0; i < users.length; i++) {

    if (users[i].username == username && users[i].password == password) {
      foundUser = users[i]
    }
  }
  if (foundUser) {
    const token = generateToken();
    foundUser.token = token;
    res.json({
      message: token
    })
  }

})

function auth(req, res, next){
  const token = req.headers.token;
  const decodedData = jwt.verify(token, JWT_SECRET);

  if (decodedData.username){
    req.username = decodedData.username;
    next()
  }else{
    res.json({
      message: "you are not logged in"
    })
  }
}

app.get("/me", function (req, res) {
  const token = req.headers.token
  let foundUser = null;

  for (let i = 0; i < users.length; i++) {
    if (users[i].token == token) {
      foundUser = users[i]
    }
  }

})

app.listen(3000);