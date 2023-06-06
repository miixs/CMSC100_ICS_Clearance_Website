## Project Title: ICS Clearance Website

### Project Description
This website is a clearance website where students can make clearance requests and wait for approvers to return or approve their requests.

### How to Install and Run the Project
1. Clone the repository
`git clone https://github.com/CMSC100/cmsc-100-project-uv3l-group-5.git`
2. Install the **dependencies** on `back-end` and `front-end` by running `npm install` in the terminal
3. Open **MongoDB Compass** and create a `Clearance` database with the following collecitons:
    - admins
    - approvers
    - requests
    - students
    - users
    ![Screenshot of MongoDB Compass with Clearance database with its collections](/front-end/public/assets/docs/setup%20database.png)
4. Navigate to `back-end` and run `node createAdminAccount.js` to create an admin account
5. Run the `back-end` of the program using `node index.js`
6. Go to your terminal and navigate to `front-end` then run `npm start` to start the program

### How to Use the Project
1. At the start, you may choose to sign up as a **student** or log in as an **admin**
![Screenshot of Sign In Page](/front-end/public/assets/docs/sign%20in%20page.png)

2. For **Students**
    2.1. To create a **student** account, click *Register here* and fill in the text fields
    ![Screenshot of  Sign Up Page](/front-end/public/assets/docs/sign%20up%20page.png)

    2.2. Since this is a new account, you have to wait for the admin to approve your new account
    2.3. Once approved by the admin, you will be redirected to homepage
    ![Screenshot of Student Homepage](/front-end/public/assets/docs/homepage.png)
    
    2.4. In the student dashboard, you can apply for clearance by clicking **Clearance Form** and filling up the text fields
    ![Screenshot of Clearance Form Application](/front-end/public/assets/docs/clearance%20apply.png)

    2.5. Once the application is submitted, the *summary* will show your application
    2.6. Wait for the approvers to return/approve your clearance

3. For **Admin**
    3.1 Once logged in as admin, you will be redirected to the homepage
    ![Screenshot of Admin Homepage](/front-end/public/assets/docs/admin%20homepage.png)

    3.2 To create a new approver, click **Create New Approver Account** in the sidebar and fill in the text fields
    ![Screenshot of Creating a New Approver Account](/front-end/public/assets/docs/create%20approver%20account.png)

    3.3 To view new student accounts, click **View New Student Accounts**. These accounts must be approved/declined by the admin.
    ![Screenshot of List of New Student Accounts](/front-end/public/assets/docs/new%20student%20accounts.png)

       3.3.1. You can view the details of each new account request to approve/decline it
       *Note:Before approving an account, you must assign an adviser to them*

    3.4. To view all approver accounts, click **View Approver Accounts**.
    ![Screenshot of List of Approver Accounts](/front-end/public/assets/docs/approver%20accounts.png)

        3.4.1. You can edit and delete an approver account. Fill in the necessary changes.
    
4. For **Approvers**
    4.1 Once given the approver account and logged in successfully, you will be directed to approver homepage
    ![Screenshot of Approver Homepage](/front-end/public/assets/docs/approver%20homepage.png)

    4.2 To view all clearance request of students click **View Requests**. You can also view the details of each request for you to approve/return them.
    ![Screenshot of List of Clearance Requests](/front-end/public/assets/docs/clearance%20requests.png)
    ![Screenshot of Clearance Details](/front-end/public/assets/docs/clearance%20details.png)

### Milestones
- Division of tasks for each type of user
- Created sample students database that we can initially work out on
- Created endpoints for all backend requests available
- Added authentication for users 
- Added user interface for all users 
- Connected the backend to frontend actions
- Cleaning up the code for better UI and UX
- Fixing bugs

### References
- https://amis.uplb.edu.ph/
[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-24ddc0f5d75046c5622901739e7c5dd533143b0c8e959d652212380cedb1ea36.svg)](https://classroom.github.com/a/54Ojl46X)
