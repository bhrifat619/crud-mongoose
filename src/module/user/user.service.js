const User = require("./user.model")

exports.createUser = (data) => User.create(data)

exports.getUsers = () => User.find()

exports.getUser = (id) => User.findById(id)

exports.updateUser = (id, data) => User.findByIdAndUpdate(id, data, { new: true })

exports.deleteUser = (id) => User.findByIdAndDelete(id);

// all done here