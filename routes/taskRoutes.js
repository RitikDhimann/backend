// const router = require("express").Router();
// const auth = require("../middleware/authMiddleware");
// const {
//   getTasks,
//   createTask,
//   updateTask,
//   deleteTask
// } = require("../controllers/taskController");

// router.get("/", auth, getTasks);
// router.post("/", auth, createTask);
// router.put("/:id", auth, updateTask);
// router.delete("/:id", auth, deleteTask);

// module.exports = router;

const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const taskController = require("../controller/taskController");

router.get("/", auth, taskController.getTasks);
router.post("/", auth, taskController.createTask);
router.put("/:id", auth, taskController.updateTask);
router.delete("/:id", auth, taskController.deleteTask);

module.exports = router;
