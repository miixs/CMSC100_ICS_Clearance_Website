import { Outlet, Link } from "react-router-dom";

export default function Root() {



  return (
    <>
      <nav>
        <ul>
          <li><Link to={`/`}>Home</Link></li>
          <li><Link to={`/subjects`}>Subjects</Link></li>
          <li><Link to={`/clearance-form`}>Clearance Form</Link></li>
        </ul>
      </nav>
      <Outlet />
    </>
  )
}