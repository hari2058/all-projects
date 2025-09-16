import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      {/* //#31BA92 */}
      <div className="grid grid-cols-2 gap-5 bg-black text-white  text-2xl pl-30 pr-30 pt-10 pb-10   ">
        <div>
          <Link to={"/"}>
            {" "}
            <img src="logo.png" alt="" className="w-80" />
          </Link>
        </div>
        <div className="flex gap-7 ">
          <Link to="/" className="hover:text-[rgb(49,186,146)]"
          onClick={() => setColor("blue")}>
            Home
          </Link>
          <Link to={"/academy"} className=" hover:text-[rgb(49,186,146)] ">
            Academy
          </Link>
          <Link to={"/service"} className=" hover:text-[rgb(49,186,146)] ">
            Services
          </Link>
          <Link to={"/events"} className=" hover:text-[rgb(49,186,146)] ">
            Events
          </Link>
          <Link to={"/career"} className=" hover:text-[rgb(49,186,146)] ">
            Career
          </Link>
          <Link to={"/aboutus"} className=" hover:text-[rgb(49,186,146)] ">
            About Us
          </Link>
        </div>
      </div>
    </>
  );
}
export default Navbar;
