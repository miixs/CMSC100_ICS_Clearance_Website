import mongoose from "mongoose";

// import { checkUserPrivilege } from "./auth-controller.js";

// await mongoose.connect("mongodb://127.0.0.1:27017/Clearance");

const Approver = mongoose.model("Approver");

// GET approvers
const getApprovers = async (req, res) => {
  const approvers = await Approver.find({});
  res.send(approvers);
};

// POST update-approver
const updateApprover = async (req, res) => {

  const newApprover = new Approver({
    fname: req.body.fname,
    mname: req.body.mname,
    lname: req.body.lname,
    cOfficer: req.body.cOfficer,
  });
  const result = await newApprover.save();
  res.send({ success: true, request: updatedRequest });
};

// // GET find-approver-by-name
const findApproverByName = async (req, res) => {
  const myRequest = await Approver.findOne({ fname: req.query.fname });
  res.send(myRequest);
};

// POST delete-approver
const deleteApprover = async (req, res) => {
  const { code } = req.body;

  const result = await Approver.deleteOne({ code });

  if (result.deletedCount == 1) res.send({ success: true });
  else                          res.send({ success: false });
};

export {
  deleteApprover,
  updateApprover,
  findApproverByName,
  getApprovers,
};
