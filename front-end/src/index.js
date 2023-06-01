import React from "react";
import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
  redirect,
} from "react-router-dom";

// pages
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import MainPage from "./pages/MainPage";
import UserDashboard from "./pages/UserDashboard";
import ApproverDashboard from "./pages/ApproverDashboard";
import HomePage from "./pages/HomePage";
import AdminRequests from "./pages/AdminRequests";
import RequestDetail from './components/request_detail/RequestDetail';

import ApproverCreate from "./pages/ApproverCreate";

// componets
import Requests from "./components/requests/Requests";
import Form from "./components/form/Form";
import Summary from "./components/summary/Summary";
import Dashboard from "./components/dashboard/Dashboard";

// Send a POST request to API to check if the user is logged in. Redirect the user to /dashboard if already logged in
const checkIfLoggedInOnHome = async () => {
  const res = await fetch("http://localhost:3001/checkifloggedin", {
    method: "POST",
    credentials: "include",
  });

  const payload = await res.json();

  if (payload.isLoggedIn) {
    return redirect("/home");
  } else {
    return 0;
  }
};

// Send a POST request to API to check if the user is logged in. Redirect the user back to / if not logged in
const checkIfLoggedInOnDash = async () => {
  const adminCan = ["approver-create"];
  const studentCan = ["summary", "clearance-form"];
  const approverCan = ["view-requests"];

  // check if user is logged in
    const res = await fetch("http://localhost:3001/checkifloggedin", {
      method: "POST",
      credentials: "include",
    });

    const payload = await res.json();
    if (!payload.isLoggedIn) return redirect("/sign-in");

  // get path
  const regex = new RegExp("(?<=/home/).+");
  const subpath = regex.exec(window.location.pathname);
  console.log("hello");
  console.log(subpath);

  // when path is in /home
  if (!subpath) return true;

  // check if user should be in page defined by path
  const type = localStorage.getItem("userType");

  switch (type) {
<<<<<<< HEAD
    case "admin":
      return adminCan.includes(subpath)? true: false;     // false works, dunno why
    case "approver":
      return approverCan.includes(subpath)? true: false;
    case "student":
      return studentCan.includes(subpath)? true: false;
    default:
      return "what";
=======
    case "admin":     return adminCan.includes(subpath)? true: false;     // false works, dunno why

    case "approver":  return approverCan.includes(subpath)? true: false;

    case "student":   return studentCan.includes(subpath)? true: false;
    
    default:          return "what";
>>>>>>> baldopena-test
  }
};

const router = createBrowserRouter([
  { path: "/", element: <MainPage />, loader: checkIfLoggedInOnHome },
  { path: "/sign-in", element: <SignIn />, loader: checkIfLoggedInOnHome },
  { path: "/signup", element: <SignUp /> },
  {
    path: "/home",
    element: <HomePage />,
    children: [
      {
        path: "/home",
        element: <Dashboard />,
      },
      {
        path: "clearance-form",
        element: <Form />,
      },
      {
        path: "summary",
        element: <Summary />,
      },
      {
        path: "view-requests",
        element: <Requests />,
      },
      { path: 'view-requests/:name', element: <RequestDetail /> },

      {
        path: "approver-create",
        element: <ApproverCreate />,
      },
    ],
  },
  {
    path: "/user-dashboard",
    element: <UserDashboard />,
  },
  {
    path: "/approver-dashboard",
    element: <ApproverDashboard />,
  },
  { path: "/admin-requests", element: <AdminRequests /> },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
