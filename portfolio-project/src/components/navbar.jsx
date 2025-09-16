import { Link } from "react-router-dom";
import Home from "../pages/home";
import About from "../pages/about";
import Contact from "../pages/contact";

const Navbar = () => {
  return (
    <>

<Link to={"/"}>
  <div className="grid grid-cols-2 bg-black text-amber-50 p-15 rounded-2xl mt-">
        <div>
          <h1 className="font-extrabold  text-3xl">Hari Bhandari</h1>
        </div>

      
        <div className="grid grid-cols-4 font-bold">
        <h3 className=" hover:text-red-500 cursor-pointer">Home</h3>
          <h3 className=" hover:text-red-500 cursor-pointer"  onClick={<Link to={"/about"}></Link>}>About </h3>
          <h3 className=" hover:text-red-500 cursor-pointer">Contact</h3>
          <h3 className=" hover:text-red-500 cursor-pointer">Sign Up</h3>
        </div>
      </div>
  
  </Link>

<Link to={"/contact"}></Link>






      
     
    </>
  );
};

export default Navbar;
