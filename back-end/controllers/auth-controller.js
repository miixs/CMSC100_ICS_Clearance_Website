import mongoose from "mongoose";
import jwt from "jsonwebtoken";

// get models registered in Mongoose
const User = mongoose.model("User");
const Student = mongoose.model("Student");
const Approver = mongoose.model("Approver");
const Admin = mongoose.model("Admin");

const signUp = async (req, res) => {
  // checking for same email already existing in database
  const duplicate = await User.findOne({ email: req.body.email });
  if (duplicate) return res.send({ success: false, err: "exisiting" });

  let newUserInfo;

  switch (req.body.type) {
    case "student":
      newUserInfo = new Student({
        fname: req.body.fname,
        mname: req.body.mname,
        lname: req.body.lname,
        snumber: req.body.snumber,
        email: req.body.email,
      });
      break;

    case "approver":
      try {
        // try to verify the token
        const tokenPayload = jwt.verify(
          req.cookies.authToken,
          "THIS_IS_A_SECRET_STRING"
        );
        

          // FAIL Scenario 1 - No cookies / no authToken cookie sent
        if (!req.cookies || !req.cookies.authToken) return res.send({ success: false, err: "no-auth-token" });

        // check if user has privilege to make account
        let priv = await checkUserPrivilege(["admin"], req.cookies.authToken);
        if (!priv.success) return res.send(priv);

        // SUCCESS Scenario - User has privilege
        newUserInfo = new Approver({
          fname: req.body.fname,
          mname: req.body.mname,
          lname: req.body.lname,
          email: req.body.email,
          cOfficer: req.body.cOfficer,
        });
        break;

      } catch (e){
        // FAIL Scenario 2 - Error in validating token / Token is not valid
        // console.log(e);
        return res.send({ success: false, err: "auth-token-invalid" });
      }

    default:
      return res.send({ success: false, err: "type-not-specified" });
  }

  // save object from switch case to database
  const savedInfo = await newUserInfo.save();

  // checking if saving failed
  if (!savedInfo) return res.send({ success: false, err: "saving-fail" });

  // saving login credentials of user in users collection
  const newUser = new User({
    email: req.body.email,
    password: req.body.password,
    type: req.body.type,
    moreInfo: savedInfo._id,
  });
  const result = await newUser.save();

  // checking if saving failed
  if (!result) {
    await Student.deleteOne({ _id: savedStudent._id });
    return res.send({ success: false, err: "saving-fail" });
  }

  // else
  res.send({ success: true });
};

const login = async (req, res) => {
  const email = req.body.email.trim();
  const password = req.body.password;

  // Check if email exists
  const user = await User.findOne({ email });

  //  Scenario 1: FAIL - User doesn't exist
  if (!user) return res.send({ success: false, err: "not exist" });

  // Check if password is correct using the Schema method defined in User Schema
  user.comparePassword(password, async (err, isMatch) => {
    // Scenario 2: FAIL - Wrong password
    if (err || !isMatch) return res.send({ success: false, err: "password wrong" });

    // Scenario 3: SUCCESS - time to create a token
    const tokenPayload = {
      _id: user._id,
    };

    const token = jwt.sign(tokenPayload, "THIS_IS_A_SECRET_STRING");

    // get moreInfo about user
    let moreInfo = undefined;
    switch (user.type) {
      case "student":
        moreInfo = await Student.findOne({ _id: user.moreInfo });
        // Scenario 4: FAIL - the student user is not yet approved by admin
        if (!moreInfo.approved) return res.send({success:false, err: "not yet approved"});
        break;
      case "approver":
        moreInfo = await Approver.findOne({ _id: user.moreInfo });
        break;
      case "admin":
        moreInfo = await Admin.findOne({ _id: user.moreInfo });
        break;
      default:
    }

    // return the token to the client
    return res.send({
      success: true,
      token,
      moreInfo: moreInfo ? moreInfo : {},
      type: user.type,
    });
  });
};

const checkUserPrivilege = async (userTypes, token) => {
  try {
    // try to verify the token
    const tokenPayload = jwt.verify(
      token,
      "THIS_IS_A_SECRET_STRING"
    );
    

    // check if the _id in the payload is an existing user id
    const user = await User.findById(tokenPayload._id);
    if (!user) return {success: false, err: "not-logged-in"};


    // check if user has privilege, defined by userType array parameter
    let noPrivilege = true;
    for (let i = 0; i < userTypes.length; i++) {
      if (user.type === userTypes[i]) {noPrivilege = false; break;}
    }

    if (noPrivilege) return {success: false, err: "no-privilege"};

    // else
    return {success: true};
    
  } catch (e){
    // FAIL Scenario 3 - Error in validating token / Token is not valid
    // console.log(e);
    return res.send({ success: false, err: "no-token" });
  }

}

const checkIfLoggedIn = async (req, res) => {
  // FAIL Scenario 1 - No cookies / no authToken cookie sent
  if (!req.cookies || !req.cookies.authToken) return res.send({ isLoggedIn: false });

  try {
    // try to verify the token
    const tokenPayload = jwt.verify(
      req.cookies.authToken,
      "THIS_IS_A_SECRET_STRING"
    );

    // check if the _id in the payload is an existing user id
    const user = await User.findById(tokenPayload._id);

    // SUCCESS Scenario - User is found
    if (user) return res.send({ isLoggedIn: true });

    // FAIL Scenario 2 - Token is valid but user id not found
    else return res.send({ isLoggedIn: false });
    
  } catch {
    // FAIL Scenario 3 - Error in validating token / Token is not valid
    return res.send({ isLoggedIn: false });
  }
};

export { signUp, login, checkIfLoggedIn, checkUserPrivilege };
