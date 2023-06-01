import mongoose from "mongoose";

import { checkUserPrivilege } from "./auth-controller.js";

await mongoose.connect("mongodb://127.0.0.1:27017/Clearance");

const Student = mongoose.model("Student");

const Request = mongoose.model("Request", {
  fname: String,
  mname: String,
  lname: String,
  snumber: String,
  email: String,
  githubLink: String,
  advApproved: Boolean,
  cloApproved: Boolean,
  remark: String,
  status: String
});


// get all students
const getStudents = async (req, res) => {
  const students = await Student.find({});
  res.send(students);
};

// GET get-request
const getRequests = async (req, res) => {
  const requests = await Request.find({});
  res.send(requests);
};

// POST create-request
const createRequest = async (req, res) => {
  const { fname, mname, lname, snumber, email, githubLink } = req.body;
  const newRequest = new Request({
    fname,
    mname,
    lname,
    snumber,
    email,
    githubLink,
    advApproved: false,
    cloApproved: false,
    remark: "",
    status: "Open"
  });

  const result = await newRequest.save();
  res.send(result);
};

// POST update-request (update status)
const updateRequestStatus = async (req, res) => {

  // check if user is approver
    // if (!req.cookies || !req.cookies.authToken) return res.send({ success: false, err: "no-auth-token" });
    // let priv = checkUserPrivilege(["approver"], req.cookies.authToken)
    // if (!priv.success) res.send(priv);


  const { stdNum, advApproved, cloApproved } = req.body;

  const request = await Request.findOne({ stdNum });
  if (!request) return res.send({ success: false });

  request.advApproved = advApproved;
  request.cloApproved = cloApproved;

  const updatedRequest = await request.save();
  res.send({ success: true, request: updatedRequest });
};

// GET request by using student number
const getRequestByStdNum = async (req, res) => {
  const myRequest = await Request.findOne({ stdNum: req.query.stdNum });
  res.send(myRequest);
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
  getRequests,
  updateRequestStatus,
  getRequestByStdNum,
  createRequest,
};
