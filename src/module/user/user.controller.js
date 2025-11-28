const userService = require("./user.service")

exports.create = async (req, res) => {
    try {
        const user = await userService.createUser(req.body)
        res.status(201).json({ message: "user created", user })
    }
    catch (err) {
        res.status(500).json({ message: "error", error: err.message })
    }
}

exports.getAll = async (req, res) => {
    const users = await userService.getUsers()
    res.json(users)
}

exports.getOne = async (req, res) => {
    const user = await userService.getUser(req.params.id);
    res.json(user)
}

exports.update = async (req, res) => {
    const user = await userService.updateUser(req.params.id, req.body)
    res.json(user)
}
exports.delete = async (req, res) => {
    await userService.deleteUser(req.params.id);
    res.json({ message: "user deleted" })
}

// all done here