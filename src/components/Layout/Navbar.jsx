import { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../../Provider/AuthProvider";

const Navbar = () => {
const {user,logOut} = useContext(AuthContext);
const handleLogOut=()=>{
    logOut()
    .then(()=>{
        alert('LogOut Successful');
    })
}
  const navLink = (
    <>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/Add_Coffee">Add Coffee</NavLink>
      <NavLink to="/Users">Users</NavLink>
    </>
  );
  return (
    <div>
      <div className="navbar rounded-b-lg bg-[#D2B48C]">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"

      </div>
    </div>
  );
};

export default Navbar;
