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
import RequestDetail from './pages/RequestDetail';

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
    return redirect("/user-dashboard");
  } else {
    return 0;
  }
};

// Send a POST request to API to check if the user is logged in. Redirect the user back to / if not logged in
const checkIfLoggedInOnDash = async () => {
  const res = await fetch("http://localhost:3001/checkifloggedin", {
    method: "POST",
    credentials: "include",
  });

  const payload = await res.json();
  if (payload.isLoggedIn) {
    return true;
  } else {
    return redirect("/sign-in");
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
        path: "requests",
        element: <Requests />,
      },
    ],
    loader: checkIfLoggedInOnDash,
  },
  {
    path: "/user-dashboard",
    element: <UserDashboard />,
    loader: checkIfLoggedInOnDash,
  },
  {
    path: "/approver-dashboard",
    element: <ApproverDashboard />,
    loader: checkIfLoggedInOnDash,
  },
  { path: "/admin-requests", element: <AdminRequests /> },
  { path: '/view-requests/:name', element: <RequestDetail />, loader: checkIfLoggedInOnDash },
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
