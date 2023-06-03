import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    fname: { type: String, required: true },
    mname: { type: String, required: true },
    lname: { type: String, required: true },
    snumber: { type: String, required: true },
    email: { type: String, required: true },
    date: { type: String, required: true },
    githubLink: { type: String, required: true },
    advApproved: { type: Boolean, required: true },
    cloApproved: { type: Boolean, required: true },
    remark: { type: String, required: true },
    status: { type: String, required: true },
    step: { type: Number, required: true }
});

mongoose.model("Request", UserSchema);