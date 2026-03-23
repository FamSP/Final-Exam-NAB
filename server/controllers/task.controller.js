const Task = require("../models/task.model");

// 1. สร้างงานใหม่ (POST /tasks)
const createTask = async (req, res) => {
  try {
    const { title, description, priority, dueDate } = req.body;

    const newTask = new Task({
      title,
      description,
      priority,
      dueDate,
      owner: req.user._id, // ดึง ID มาจาก middleware (protectedRoute)
    });

    const savedTask = await newTask.save();
    res.status(201).json(savedTask);
  } catch (error) {
    res
      .status(400)
      .json({ message: "Error while creating task", error: error.message });
  }
};

// 2. ดึงรายการงานของผู้ใช้ปัจจุบัน (GET /tasks)
const getTasks = async (req, res) => {
  try {
    // หาเฉพาะงานที่เป็นของคน login อยู่เท่านั้น
    const tasks = await Task.find({ owner: req.user._id }).sort({
      createdAt: -1,
    });
    res.status(200).json(tasks);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error while fetching tasks", error: error.message });
  }
};

// 3. อัปเดตงาน (PUT /tasks/:id)
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;

    // ตรวจสอบก่อนว่างานนี้เป็นของผู้ใช้คนนี้จริงหรือไม่
    const task = await Task.findOne({ _id: id, owner: req.user._id });

    if (!task) {
      return res
        .status(404)
        .json({ message: "Task not found or unauthorized" });
    }

    const updatedTask = await Task.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    res.status(200).json(updatedTask);
  } catch (error) {
    res
      .status(400)
      .json({ message: "Error while updating task", error: error.message });
  }
};

// 4. ลบงาน (DELETE /tasks/:id)
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    // ลบเฉพาะถ้าเป็นเจ้าของงานเท่านั้น
    const deletedTask = await Task.findOneAndDelete({
      _id: id,
      owner: req.user._id,
    });

    if (!deletedTask) {
      return res
        .status(404)
        .json({ message: "Task not found or unauthorized" });
    }

    res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error while deleting task", error: error.message });
  }
};

// 5. ดึงงานเดียว (GET /tasks/:id)
const getTaskById = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findOne({ _id: id, owner: req.user._id });

    if (!task) {
      return res
        .status(404)
        .json({ message: "Task not found or unauthorized" });
    }

    res.status(200).json(task);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error while fetching task", error: error.message });
  }
};

const taskController = { createTask, getTasks, getTaskById, updateTask, deleteTask };

module.exports = taskController;
