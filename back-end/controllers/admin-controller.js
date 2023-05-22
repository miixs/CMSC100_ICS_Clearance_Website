import mongoose from "mongoose";

await mongoose.connect("mongodb://127.0.0.1:27017/Clearance");

const Approver = mongoose.model("Approver", {
  name: String,
  clearanceOfficer: Boolean,
});

// GET approvers
const getApprovers = async (req, res) => {
  const approvers = await Approver.find({});
  res.send(approvers);
};

// POST add-approver
const addApprover = async (req, res) => {
  const { name, clearanceOfficer } = req.body;
  const newApprover = new Approver({
    name,
    clearanceOfficer,
  });

  const result = await newApprover.save();
  res.send(result);
};

// POST update-approver
const updateApprover = async (req, res) => {
  const newApprover = new Approver({
    name: req.body.name,
    clearanceOfficer: req.body.clearanceOfficer,
  });
  const result = await newApprover.save();
  res.send({ success: true, request: updatedRequest });
};

// // GET find-approver-by-name
// const findApproverByName = async (req, res) => {
//   const myRequest = await Approver.findOne({ name: req.query.name });
//   res.send(myRequest);
// };

// POST delete-approver
const deleteApprover = async (req, res) => {
  const { code } = req.body;

  const result = await Approver.deleteOne({ code });

  if (result.deletedCount == 1) {
    res.send({ success: true });
  } else {
    res.send({ success: false });
  }
};

export default {
  addApprover,
  deleteApprover,
  updateApprover,
  findApproverByName,
  getApprovers,
};
