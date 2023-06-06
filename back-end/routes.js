import { getStudents, getRequests, updateRequestStatus, getRequestByStdNum, createRequest, closeRequest } from "./controllers/student-controller.js";
import { deleteApprover, updateApprover, findApproverByName, findApproverById, getApprovers, getNewAccounts, getAdvisers, updateNewAccount, deleteAccount } from "./controllers/admin-controller.js";
import { signUp, login, checkIfLoggedIn } from "./controllers/auth-controller.js";

const setUpRoutes = (app) => {
  //app.get("/", (req, res) => { res.send("API Home") });
  app.get("/get-students", getStudents);
  app.get("/get-requests", getRequests);
  app.get("/get-my-request", getRequestByStdNum);
  app.post("/update-request", updateRequestStatus);
  app.post("/create-request", createRequest);
  app.post("/close-request", closeRequest);
  app.post("/delete-approver", deleteApprover);
  app.post("/update-approver", updateApprover);

  app.get("find-approver-by-name", findApproverByName);
  app.get("/find-approver-by-id", findApproverById);
  app.get("/approvers", getApprovers);
  app.get("/get-new-accounts", getNewAccounts);
  app.post("/update-student-adviser", updateNewAccount);
  app.post("/delete-new-account", deleteAccount);
  app.get("/get-advisers", getAdvisers);
  app.post("/signup", signUp);
  app.post("/login", login);
  app.post("/checkifloggedin", checkIfLoggedIn);
}

export default setUpRoutes;