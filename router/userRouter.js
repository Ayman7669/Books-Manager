const express = require("express");
const { createUser , getUser , getUserById , updateUser ,deleteUser, verifyEmail } = require("../controller/userCtrl");

const router = express.Router();

router.post("/createUser",createUser);
router.get("/allUsers",getUser);
router.get("/:id",getUserById);
router.patch("/updateUser/:id",updateUser);
router.delete("/:id",deleteUser);
router.patch("/verifyEmail/:id",verifyEmail);

module.exports = router;