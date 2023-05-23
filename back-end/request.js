import needle from 'needle';

needle.post('http://localhost:3001/create-request',
    {
        name: "Asd",
        stdnum: "01234567",
        email: "asd@gmail.com",
        githubLink: "asdasdf",
        advApproved: false,
        cloApproved: false,
        remark: ""
    },
    (err, res) => {
        console.log(res.body);
    }
);