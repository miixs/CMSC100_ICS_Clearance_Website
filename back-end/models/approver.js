import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    fname: {type: String, required: true},
    mname: {type: String, required: true},
    lname: {type: String, required: true},
    email: {type: String, required: true},
    cOfficer: {type: Boolean, required: true},
});

mongoose.model("Approver", UserSchema);