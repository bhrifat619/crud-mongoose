const express = require("express")
const router = express.Router()

const userControll = require("./user.controller")

// routes
router.post("/", userControll.create)
router.get("/", userControll.getAll)
router.get("/:id",userControll.getOne)
router.put("/:id",userControll.update)
router.delete("/:id",userControll.delete)

module.exports = router;
// all done here