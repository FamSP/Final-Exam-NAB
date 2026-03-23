const express = require("express");
const router = express.Router();
const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} = require("../controllers/task.controller");
const { protectedRoute } = require("../middlewares/auth.middleware"); //

// ทุก Route ของ Task ต้องผ่านการตรวจสอบสิทธิ์ก่อน
router.use(protectedRoute);

router.get("/", getTasks); // GET /api/v1/tasks
router.post("/", createTask); // POST /api/v1/tasks
router.put("/:id", updateTask); // PUT /api/v1/tasks/:id
router.delete("/:id", deleteTask); // DELETE /api/v1/tasks/:id

module.exports = router;
