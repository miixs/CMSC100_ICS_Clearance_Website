import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    fname: {type: String, required: true},
    mname: {type: String, required: true},
    lname: {type: String, required: true},
    snumber: {type: String, required: true},
    email: {type: String, required: true},
    adviser: {type: String},
    approved: {type: Boolean, required: true, default: false}
});

mongoose.model("Student", UserSchema);