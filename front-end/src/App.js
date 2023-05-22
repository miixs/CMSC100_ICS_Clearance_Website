import './App.css';
import Approver from './Aprover';
import StudentApplication from './StudentApplication';

/* 
Sign in
 |
 |---- Sign up
 |---- Home
       |
       |---- Student (Nav Bar)
       |      |--- Form for Clearance
       |      |--- Details Page of Clearance  ----dupe
       |
       |---- Admin
       |      |--- View Students
       |      |      |--- View List of Requests  ----dupe  
       |      |      |--- Verify Student Accounts (Add Adviser)
       |      |
       |      |--- Approver
       |             |--- View List of Approvers
       |             |--- Add Approver
       |             |--- Update Approver (Delete -- Update)
       |             
       |
       |---- Approver
              |--- View List of Requests    ----dupe
                     |--- Details Page of Clearance (Edit Remarks, Approve) ----dupe


*/




function App() {
  return (
    <>
      <Approver />
      <StudentApplication />
    </>
  );
}

export default App;
