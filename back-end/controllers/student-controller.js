import mongoose from "mongoose";

import { checkUserPrivilege } from "./auth-controller.js";

await mongoose.connect("mongodb://127.0.0.1:27017/Clearance");

const Student = mongoose.model("Student");


// get all students
const getStudents = async (req, res) => {
  const students = await Student.find({});
  res.send(students);
};

// get student by code
const getStudentByCode = async (req, res) => {
  const student = await Student.findOne({ code: req.query.code });
  res.send(student);
};

// delete
const deleteStudent = async (req, res) => {
  const { code } = req.body;

  const result = await Student.deleteOne({ code });

  if (result.deletedCount == 1) {
    res.send({ success: true });
  } else {
    res.send({ success: false });
  }
};



export {
  getStudents,
  deleteStudent,
};
