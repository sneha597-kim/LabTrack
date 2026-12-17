const express = require("express");
const router = express.Router();

const {
    createUser,
    getAllUsers
} = require("../controllers/userController");

const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.use(protect);
router.use(authorize("Admin"));

router.get("/", getAllUsers);
router.post("/", createUser);

module.exports = router;