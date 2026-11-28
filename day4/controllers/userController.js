
let users = [
    { id: 1, name: "Aman", age: 22 },
    { id: 2, name: "Sara", age: 25 }
];

let nextId = 3;

// GET all users
exports.getUsers = (req, res) => {
    res.status(200).json(users);
};

// GET user by ID
exports.getUserById = (req, res) => {
    const user = users.find(
        u => u.id === Number(req.params.id)
    );

    if (!user) {
        return res.status(404).json({
            error: "User not found"
        });
    }

    res.status(200).json(user);
};

// POST create user
exports.createUser = (req, res) => {
    const { name, age } = req.body;

    if (!name || age === undefined || age === null) {
        return res.status(400).json({
            error: "Name and age are required"
        });
    }

    const newUser = {
        id: nextId++,
        name,
        age
    };

    users.push(newUser);

    res.status(201).json(newUser);
};

// PUT update user
exports.updateUser = (req, res) => {
    const user = users.find(
        u => u.id === Number(req.params.id)
    );

    if (!user) {
        return res.status(404).json({
            error: "User not found"
        });
    }

    const { name, age } = req.body;

    if (name !== undefined) user.name = name;
    if (age !== undefined) user.age = age;

    res.status(200).json(user);
};

// DELETE user
exports.deleteUser = (req, res) => {
    const userId = Number(req.params.id);

    const user = users.find(u => u.id === userId);

    if (!user) {
        return res.status(404).json({
            error: "User not found"
        });
    }

    users = users.filter(u => u.id !== userId);

    res.status(200).json({
        message: "User deleted successfully"
    });
};
