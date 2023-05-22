import {
  getStudents,
  getRequests,
  updateRequestStatus,
  getRequestByStdNum,
  createRequest,
} from "./controllers/subject-controller.js";
import {
  addApprover,
  deleteApprover,
  updateApprover,
  findApproverByName,
  getApprovers,
} from "./controllers/admin-controller.js";

export default function router(app) {
  // Allow Cross Origin Resource Sharing
  app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Credentials", "true");
    res.setHeader(
      "Access-Control-Allow-Methods",
      "GET,HEAD,OPTIONS,POST,PUT,DELETE"
    );
    res.setHeader(
      "Access-Control-Allow-Headers",
      "Access-Control-Allow-Headers, Origin,Accept, X-Requested-With, Content-Type, Access-Control-Request-Method, Access-Control-Request-Headers"
    );
    next();
  });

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
}
