import {Link, NavLink, Outlet} from 'react-router'
// import "./header.css"
function College() {
  

  return (
   <div className="college" style={{textAlign:'center'}}>

    <h2>College Page</h2>

    <NavLink className="link" to="student">Student</NavLink>
    <NavLink className="link" to="department">Department</NavLink>
    <NavLink className="link" to="branch">Branch</NavLink>
    <Outlet /> 
   
      
    </div>
  )
}

export default College
