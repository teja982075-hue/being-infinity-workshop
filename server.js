const express= require("express")
const app= express()
const port= process.env.PORT || 3000;
app.use(express.static("frontend"))
app.use(express.json());
const users = [
    {
        "id": 1,
        "name": "John Doe",
        "gender": "Male",
        "image": "john.png"
    },
    {
        "id": 2,
        "name": "Jane Smith",
        "gender": "Female",
        "image": "jane.png"
    }
]
//get all users
app.get("/api/users",function(req,res){
res.status(200).json(users);
});
var newId = 3;
///add user
app.post("/api/users",function(req,res){
  const newUser = {
    "id": newId++,
    "name": req.body.name,
    "gender": req.body.gender,
    "image": req.body.image,
  };
  users.push(newUser);
  res.status(201).json({
  "message":"User added successfully",
  "user": newUser
});
});
//get user by id
function findIndex(id){
  for (var i=0; i<users.length; i++){
    if (users[i].id == id){
      return i;
    }
  }
  return -1;
}
//random user
app.get("/api/users/randomuser", function(req, res){
  const randomIndex = Math.floor(Math.random() * users.length);
  return res.status(200).json(users[randomIndex]);
});
//get a user by id
//get a user by id
app.get("/api/users/:id", function(req, res){
  const id = Number(req.params.id);
  const index = findIndex(id);

  if (index === -1) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  return res.status(200).json(users[index]);
});
//patch user by id(edit)
app.patch("/api/users/:id", function(req, res){
  const id = Number(req.params.id);
  const index = findIndex(id);
  if(req.body.name){
    users[index].name = req.body.name;
  }
  if(req.body.gender){
    users[index].gender = req.body.gender;
  }
  if(req.body.image){
    users[index].image = req.body.image;
  }
  return res.status(200).json({
    message: "User updated successfully",
    user: users[index]
  });
});
//delete users
app.delete("/api/users/:id", function(req, res){
  const id = Number(req.params.id);
  const index = findIndex(id);
  if (index === -1) {
    return res.status(404).json({
      message: "User not found"
    });
  }
  users.splice(index, 1);
  return res.status(200).json({
    message: "User deleted successfully"
  });
});
app.listen(port,function(){
    console.log("Server is running on http://localhost:" + port)
});

