const express = require ('express');
const app = express();

function ticketCheker(req, res, next){
  const ticket = req.query.ticket;
  if(ticket === "free"){
    next();
  }else{
    res.status(403).send("Access Denied");
  }
}

// app.use(ticketCheker);

app.get("/ride!", function(){
  res.send("you rode the first ride!");
});

app.get("/ride2",function(){
  res.send("you rode the second Ride");
});
 app.get("/ride3",function(){
  res.send("you rode the third ride");
 });

 app.listen(3000);