import React, { useState } from 'react';

export default function StudentForm() {
    const [form, setForm] = useState({});

    const setField = (field, value) => {
        setForm({
            ...form,
            [field]: value
        })
    }

    const addRequest = (form) => {
        if (window.confirm(`This will add the request for student: ${form.studentNumber}`)) {
            fetch('http://localhost:3001/add-request',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        lastName: form.lastName,
                        firstName: form.firstName,
                        middleName: form.middleName,
                        studentNumber: form.studentNumber,
                        collegeAddress: form.collegeAddress,
                        degreeProgram: form.degreeProgram,
                        major: form.major,
                        adviser: form.adviser,
                        adviserDate: form.adviserDate,
                        collegeSect: form.collegeSect,
                        collegeSectDate: form.collegeSectDate
                    })
                }
            )
                .then(response => response.json())
                .then(status => {
                    if (status) {
                        alert("Request successfully made!");
                    }
                });
        } else {

        }
    }

    const submitHandler = (e) => {
        e.preventDefault();
        console.log(form);
        addRequest(form);
    }

    return (
        <>
            <h1>Student Application Form</h1>

            <div className="flex-container">

                <div className="flex-container-1">
                    <div className="flex-item-1">
                        <p>Open</p>
                    </div>

                    <div className="flex-item-1">
                        <p>Close</p>
                    </div>
                </div>

                <div className="flex-container-2">
                    <form onSubmit={submitHandler}>
                        <div className="header">
                            <p id="form-title">College Clearance Form (Ver. 2023)</p>
                            <img id="univlogo" src="images/logo.png" height="100" width="100" />
                        </div>

                        <br /><br />

                        <div className="column1">
                            <label htmlFor="lname">Last name: </label>
                            <input onChange={e => setField('lastName', e.target.value)} type="text" id="lname" name="lname" />
                            <label htmlFor="fname">First name: </label>
                            <input onChange={e => setField('firstName', e.target.value)} type="text" id="fname" name="fname" /><br />
                            <label htmlFor="mname">Middle name: </label>
                            <input onChange={e => setField('middleName', e.target.value)} type="text" id="mname" name="mname" /><br />
                        </div>

                        <div className="column2">
                            <label htmlFor="snum">Student number: </label>
                            <input onChange={e => setField('studentNumber', e.target.value)} type="text" id="snum" name="snum" />
                            <label htmlFor="coladd">College address: </label>
                            <input onChange={e => setField('collegeAddress', e.target.value)} type="text" id="coladd" name="coladd" />
                        </div>

                        <div className="column3">
                            <label htmlFor="degprog">Degree program: </label>
                            <input onChange={e => setField('degreeProgram', e.target.value)} type="text" id="degprog" name="degprog" />
                            <label htmlFor="major">Major (if applicable): </label>
                            <input onChange={e => setField('major', e.target.value)} type="text" id="major" name="major" />
                        </div>

                        <div className="column4">
                            <p>Reason: </p><br />
                            <input type="radio" id="grad" name="reason" value="Grad" />
                            <label htmlFor="grad">Graduating</label><br />
                            <input type="radio" id="shift" name="reason" value="Shift" />
                            <label htmlFor="shift">Shifting/Transferring to (please specify College/University): </label>
                            <input type="text" id="shift-to" name="shift-to" /><br />
                            <input type="radio" id="cert" name="reason" value="Certificate" />
                            <label htmlFor="cert">Certificate/Transcript of Records</label><br />
                            <input type="radio" id="other" name="reason" value="Other" />
                            <label htmlFor="other">Others (please specify): </label>
                            <input type="text" id="other-reason" name="other-reason" /><br />
                        </div>

                        <div className="column5">
                            <br /><br />
                            <p>The above-named student is cleared from all academic obligations from the undersigned.</p><br />
                            <p>If the said student has a thesis, the undersigned certifies that s/he has submitted a hard</p>
                            <br />
                            <p>copy of the thesis manuscript (with a labeled CD) to the Office of the College Secretary.</p>
                            <br />
                        </div>

                        <h3>Academic/Major Adviser: </h3>
                        <br />

                        <div className="column6">
                            <div className="adviser">
                                <input onChange={e => setField('adviser', e.target.value)} type="text" id="adv" name="adv" /><br />
                                <label htmlFor="adv">Complete Name</label>
                            </div>
                            <div className="adviser">
                                <input onChange={e => setField('adviserDate', e.target.value)} type="text" id="date-adv" name="date-adv" /><br />
                                <label htmlFor="date-adv">Date </label>
                            </div>
                        </div>

                        <div className="column7">
                            <br />
                            <p>THE UNDERSIGNED CERTIFIES THAT THE ABOVE-NAMED STUDENT HAS NO</p><br />
                            <p>ACCOUNTABILITY WITH THE FOLLOWING CAS UNITS: Institute of Biological Sciences,</p>
                            <br />
                            <p>Institute of Chemistry, Institute of Computer Science, Institute of Mathematical Sciences</p>
                            <br />
                            <p>and Physics, Institute of Statistics, Department of Humanities, Department of Social</p><br />
                            <p>Sciences, Department of Human Kinetics, and CAS - Office of the College Secretary.</p><br />
                            <br /><br /><br />
                        </div>

                        <div className="column8">
                            <div className="colsec">
                                <input onChange={e => setField('collegeSect', e.target.value)} type="text" id="collegesec" name="collegesec" /><br />
                                <label htmlFor="collegesec">College Secretary </label>
                            </div>
                            <div className="colsec">
                                <input onChange={e => setField('collegeSectDate', e.target.value)} type="text" id="date-colsec" name="date-colsec" /><br />
                                <label htmlFor="date-colsec">Date </label>
                            </div>
                        </div>

                        <br /><br />
                        <p id="note">STUDENTS NEED TO PRESENT THEIR GITHUB REPOSITORIES FOR APPROVAL</p>
                        <br /><br />

                        <div className="column9">
                            <label htmlFor="requirement">Input your GitHub link below: </label><br />
                            <input onChange={e => setField('githubLink', e.target.value)} type="text" id="requirement" name="requirement" />
                        </div>
                        <br />

                        <div className="buttons">
                            <input id="submit-form" type="submit" value="Submit" />
                            <input type="submit" value="View Status" />
                        </div>

                    </form>
                    <br /><br /><br />
                    <p>NOTES: resubmission == data persistence? ; optiontoprint == to follow</p>
                </div>

            </div>
        </>
    );
}