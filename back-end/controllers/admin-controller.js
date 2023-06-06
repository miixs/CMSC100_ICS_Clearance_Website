import mongoose from "mongoose";

// import { checkUserPrivilege } from "./auth-controller.js";

await mongoose.connect("mongodb://127.0.0.1:27017/Clearance");

const Approver = mongoose.model("Approver");

const NewAccount = mongoose.model("Student");

// GET approvers
const getApprovers = async (req, res) => {
  const approvers = await Approver.find({});
  res.send(approvers);
};

// GET advisers
const getAdvisers = async (req, res) => {
  const advisers = await Approver.find({ cOfficer: false });
  res.send(advisers);
};

// POST update-approver
// const updateApprover = async (req, res) => {

//   const {fname, mname, lname, email} = req.body;

//   const account = await Approver.findOne({email});
//   if(!account) return res.send({success:false});

//     account.fname = fname;
//     account.mname = mname;
//     account.lname =  lname;

//   const updated = await account.save();
//   res.send({ success: true, account: updated });
// };
const updateApprover = async (req, res) => {
  const { fname, mname, lname, email } = req.body;

  const account = await Approver.findOne({ email });
  if (!account) return res.send({ success: false });

  account.fname = fname;
  account.mname = mname;
  account.lname = lname;

  const updatedAccount = await account.save();
  res.send({ success: true, request: updatedAccount })
};



// GET find-approver-by-name
const findApproverByName = async (req, res) => {
  const myRequest = await Approver.findOne({ fname: req.query.fname });
  res.send(myRequest);
};

const findApproverById = async (req, res) => {
  const approver = await Approver.findOne({ id: req.query.id });
  res.send(approver.fname);
};

// POST delete-approver
const deleteApprover = async (req, res) => {
  const { email } = req.body;

  const result = await Approver.deleteOne({ email });

  if (result.deletedCount == 1) res.send({ success: true });
  else res.send({ success: false });
};

// GET new-accounts
const getNewAccounts = async (req, res) => {
  const newAccounts = await NewAccount.find({ approved: false });
  res.send(newAccounts);
};

// POST update-new-account
const updateNewAccount = async (req, res) => {
  const { accountId, adviserId } = req.body;

  try {
    const updatedAccount = await NewAccount.findByIdAndUpdate(
      accountId,
      { adviser: adviserId, approved: true },
      { new: true }
    );

    res.send({ success: true, account: updatedAccount });
  } catch (error) {
    res.status(500).send({ success: false, error: error.message });
  }
};

// POST delete-account
const deleteAccount = async (req, res) => {
  const { accountId } = req.body;

  try {
    const deletedAccount = await NewAccount.findByIdAndDelete(accountId);

    if (deletedAccount) {
      res.send({ success: true });
    } else {
      res.status(404).send({ success: false, message: "Account not found" });
    }
  } catch (error) {
    res.status(500).send({ success: false, error: error.message });
  }
};

export {
  deleteApprover,
  updateApprover,
  findApproverByName,
  findApproverById,
  getApprovers,
  getNewAccounts,
  getAdvisers,
  updateNewAccount,
  deleteAccount
};
