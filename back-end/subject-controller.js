import mongoose from 'mongoose';

await mongoose.connect('mongodb://127.0.0.1:27017/Clearance')

const Student = mongoose.model('Student', {
	firstName: String,
	middleName: String,
	lastName: String,
	stdNum: String,
	upMail: String,
	password: String
});

const Request = mongoose.model('Request', {
	name:String,
	stdNum:String,
	email:String,
	githubLink:String,
	advApproved:Boolean,
	cloApproved:Boolean,
	remark:String
})


const getStudents = async (req, res) => {
	const students = await Student.find({});
	res.send(students)
}

const getRequests = async (req, res) => {
	const students = await Request.find({});
	res.send(students)
}

const greetByPOST = async (req, res) => {
	console.log(req.body.name)
	
	const greeting = "Hello, " + req.body.name;
	res.send(greeting)
}


// get student by code
const getStudentByCode = async (req, res) => {
	const student = await Student.findOne({ code: req.query.code })
	res.send(student)
}

// save new student
const addStudent = async (req, res) => {
	const { code, title, desc, units, sem_offered } = req.body

	const newStudent = new Student({ code, title, desc, units, sem_offered })

	const result = await newStudent.save()

	if (result._id) {
		res.send({ success: true })
	} else {
		res.send({ success: false })
	}
}

// delete 
const deleteStudent = async (req, res) => {
	const { code } = req.body

	const result = await Student.deleteOne({ code })

	if (result.deletedCount == 1) {
		res.send({ success: true })
	} else { 
		res.send({ success: false })
	}
	
}


export { getStudents, greetByPOST, getStudentByCode, addStudent, deleteStudent, getRequests };