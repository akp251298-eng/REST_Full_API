const { Router } = require("express");

const route = Router();

const Student = require("../models/student.model");

route.patch("/:id", async (req, res) => {
  try {
    const updateStudent = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true },
    );
    if (!updateStudent) {
      res.status(404).json({ message: "student not  found" });
    }
    res.json(updateStudent);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

route.get("/", async (req, res) => {
  try {
    const student = await Student.find();
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

route.get("/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      res.status(400).json({ message: "student not found" });
    }
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

route.post("/", async (req, res) => {
  try {
    const newstudent = await Student.create(req.body);
    res.status(201).json(newstudent);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

route.delete("/:id", async (req, res) => {
  try {
    const deleteStudent = await Student.findOneAndDelete(req.params.id);
    if (!deleteStudent) {
      res.status(404).json({ message: "student not found" });
    }

    res.json(deleteStudent);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


module.exports= route