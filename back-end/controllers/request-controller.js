import mongoose from "mongoose";

import { checkUserPrivilege } from "./auth-controller.js";


const Request = mongoose.model("Request");

// GET get-request
const getRequests = async (req, res) => {
  const requests = await Request.find({});
  res.send(requests);
};

// POST create-request
const createRequest = async (req, res) => {
  try {
    const newRequest = new Request({
      ...req.body,
    });
    const result = await newRequest.save();
    if (!result) return res.send({ success: false, err: "fail to save" });
    res.send({ success: true });
  } catch (e) {
    console.log(e);
    res.send({ success: false, err: e._message })
  }
};

// POST update-request (update status)
const updateRequestStatus = async (req, res) => {
  const { snumber, advApproved, cloApproved, remark, step, status } = req.body;

  const request = await Request.findOne({ snumber });
  if (!request) return res.send({ success: false });

  request.advApproved = advApproved;
  request.cloApproved = cloApproved;
  request.remark = remark;
  request.step = step;
  request.status = status;

  const updatedRequest = await request.save();
  res.send({ success: true, request: updatedRequest });
};

//POST delete-request
const closeRequest = async (req, res) => {
  const { snumber } = req.body;

  const result = await Request.deleteOne({ snumber });

  if (result.deletedCount == 1) res.send({ success: true });
  else res.send({ success: false });
};

// GET request by using student number
const getRequestByStdNum = async (req, res) => {
  const myRequest = await Request.findOne({ snumber: req.query.snumber });
  res.send(myRequest);
};

export {
  getRequests,
  updateRequestStatus,
  closeRequest,
  getRequestByStdNum,
  createRequest,
};