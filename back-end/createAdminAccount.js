import mongoose from "mongoose";
import jwt from "jsonwebtoken";

// models
import "./models/user.js";
import "./models/student.js";
import "./models/approver.js";
import "./models/admin.js";

await mongoose.connect("mongodb://127.0.0.1:27017/Clearance");

// get models registered in Mongoose
const User = mongoose.model("User");
const Admin = mongoose.model("Admin");

const createAdmin = async () => {
  const email = "test@placeholder.com";

  const newAdmin = new Admin({
    fname: "foo",
    mname: "test",
    lname: "bar",
    email,
  });

  // save object from switch case to database
  const savedInfo = await newAdmin.save();

  // checking if saving failed
  if (!savedInfo) {
    console.log("failed to save admin account details");
    return;
  }

  // saving login credentials of user in users collection
  const newUser = new User({
    email,
    password: "adminadmin",
    type: "admin",
    moreInfo: savedInfo._id,
  });
  const result = await newUser.save();

  // checking if saving failed
  if (!result) {
    await Student.deleteOne({ _id: savedStudent._id });
    console.log("failed to save admin account credentials");
  }

  // else
  console.log("successfully added admin account");
};

createAdmin();
