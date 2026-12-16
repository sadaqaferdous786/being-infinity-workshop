var express = require("express");
var app = express();
var port = process.env.PORT || 8000;

app.use(express.static("frontend"));
app.use(express.json());
var users=[
    {
        "id": 1,
        "name": "John Doe",
        "gender": "Male",
        "image": "john.png",
    },
    {
        "id": 2,
        "name": "Jane Doe",
        "gender": "Female",
        "image": "jane.png",
    }
]
function findindex(id){
    for(var i=0;i<users.length;i++){
        if(users[i].id==id){
            return i;
        }
    }
    return -1;
}
app.get("/api/users",function(req, res){
    return res.status(200).json(users);
})
app.get("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findindex(id);
    if(index==-1){
        return res.status(404).json({"message":"user not found"});
    }
    return res.json(users[index]);
})
app.post("/api/users", function(req, res) {
    var newUser = req.body;

    newUser.id = users.length + 1;

    users.push(newUser);

    return res.status(201).json({
        message: "User added successfully",
        user: newUser
    });
});

app.listen(port, function(){
    console.log("server is running on port: http://localhost:"+port);

});
