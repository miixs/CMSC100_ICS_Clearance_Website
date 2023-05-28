import {getStudents, getRequests, updateRequestStatus, getRequestByStdNum, createRequest} from "./controllers/subject-controller.js";
import {addApprover,deleteApprover, updateApprover, findApproverByName, getApprovers} from "./controllers/admin-controller.js";
import { signUp, login, checkIfLoggedIn } from "./controllers/auth-controller.js";

const setUpRoutes = (app) => {
  //app.get("/", (req, res) => { res.send("API Home") });
  app.get("/get-students", getStudents);
  app.get("/get-requests", getRequests);
  app.get("/get-my-request", getRequestByStdNum);
  app.post("/update-request", updateRequestStatus);
  app.post("/create-request", createRequest);
  app.post("/add-approver", addApprover);
  app.post("/delete-approver", deleteApprover);
  app.post("/update-approver", updateApprover);
  app.get("find-approver-by-name", findApproverByName);
  app.get("/approvers", getApprovers);

  app.post("/signup", signUp);
  app.post("/login", login);
  app.post("/checkifloggedin", checkIfLoggedIn);
}

export default setUpRoutes;