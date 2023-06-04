import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    fname: { type: String, required: true },
    mname: { type: String, required: true },
    lname: { type: String, required: true },
    snumber: { type: String, required: true },
    email: { type: String, required: true },
    date: { type: String, required: true },
    adviser: { type: String, required: true },
    githubLink: { type: String, required: true },
    advApproved: { type: Boolean, required: true, default: false },
    cloApproved: { type: Boolean, required: true, default: false },
    remark: { type: String, required: true, default: "Open" },
    status: { type: String, required: true, default: "Open"},
    step: { type: Number, required: true, default: 0 }
});

mongoose.model("Request", UserSchema);