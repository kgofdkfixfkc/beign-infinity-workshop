
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("frontend"));

var users = [
    {
        id: 1,
        name: "Satheesh",
        gender: "Male",
        image: "john.png"
    },
    {
        id: 2,
        name: "Shailaja",
        gender: "Female",
        image: "jane.png"
    }
];

var nextId = 3;

// FIND USER INDEX
function findIndex(id) {
    for (var i = 0; i < users.length; i++) {
        if (users[i].id === id) {
            return i;
        }
    }
    return -1;
}

// GET ALL USERS
app.get("/api/users", function(req, res) {
    return res.status(200).json(users);
});

// GET RANDOM USER
app.get("/api/users/randomuser", function(req, res) {

    if (users.length === 0) {
        return res.status(404).json({
            message: "No users available"
        });
    }

    var randomIndex = Math.floor(Math.random() * users.length);

    return res.status(200).json(users[randomIndex]);
});

// GET USER BY ID
app.get("/api/users/:id", function(req, res) {

    var id = Number(req.params.id);
    var index = findIndex(id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found with id: " + id
        });
    }

    return res.status(200).json(users[index]);
});

// CREATE USER
app.post("/api/users", function(req, res) {

    if (!req.body.name || !req.body.gender) {
        return res.status(400).json({
            message: "Name and gender are mandatory"
        });
    }

    var newUser = {
        id: nextId++,
        name: req.body.name,
        gender: req.body.gender,
        image: req.body.image || "john.png"
    };

    users.push(newUser);

    return res.status(201).json({
        message: "New user created successfully",
        CreatedUser: newUser
    });
});

// UPDATE USER (PATCH)
app.patch("/api/users/:id", function(req, res) {

    var id = Number(req.params.id);
    var index = findIndex(id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found with id: " + id
        });
    }

    if (req.body.name !== undefined) {
        users[index].name = req.body.name;
    }

    if (req.body.gender !== undefined) {
        users[index].gender = req.body.gender;
    }

    if (req.body.image !== undefined) {
        users[index].image = req.body.image;
    }

    return res.status(200).json({
        message: "User updated successfully",
        UpdatedUser: users[index]
    });
});

// DELETE USER
app.delete("/api/users/:id", function(req, res) {

    var id = Number(req.params.id);
    var index = findIndex(id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found with id: " + id
        });
    }

    var deletedUser = users.splice(index, 1);

    return res.status(200).json({
        message: "User deleted successfully",
        DeletedUser: deletedUser[0]
    });
});

// START SERVER
app.listen(port, function() {
    console.log("Server is running on http://localhost:" + port);
});
