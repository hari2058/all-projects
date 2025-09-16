import { Link } from "react-router-dom";

function Footer() {
  return (
    <>
      <div className="bg-black text-white pl-30 pr-30 pt-10 pb-5">
        <div className="grid grid-cols-4">
          <div>
            <img src="logo.png" alt="" width={140} />
            <p>
              We aim to provide the best platform to learn the skills that are
              required to get the job in the current market and help individuals
              to build and succeed in their career.
            </p>
          </div>

          <div className="flex flex-col ml-10 ">
            <h4 class="text-[rgb(49,186,146)] text-2xl font-bold mb-2">
              Quick Links
            </h4>
            <Link to={"/academy"}>Academy</Link>
            <Link to={"/service"}>Services</Link>
            <Link to={"/events"}>Events</Link>
            <Link to={"/career"}>Career</Link>
          </div>
          <div className=" grid gap-5">
            <h3 class="text-[rgb(49,186,146)] font-bold text-2xl">Contact</h3>
            <div className="flex flex-row">
              <img
                src="telephone-symbol-button.png"
                alt=""
                width={30}
                className="bg-white  w-8 h-8 mr-2 rounded-4xl"
              />
              <span>+977-9849662187 , 00-977-71-591048</span>
            </div>
            <div className="flex flex-row">
              <img
                src="messenger.png"
                alt=""
                width={30}
                className="bg-white w-8 h-8 mr-2"
              />
              <span>info@skillprompt.com</span>
            </div>
            <div className="flex flex-row">
              <img
                src="location.png"
                alt=""
                className="bg-white w-8 h-8 mr-2"
              />{" "}
              <span>
                M-square Building, 2nd Floor, Moti Marga, Rajmarga Chauraha,
                Butwal-09(32907),Nepal
              </span>
            </div>
          </div>
          <div className="grid justify-end">
            <p class="text-[rgb(49,186,146)] font-bold text-2xl">Socials</p>
            <p className="grid grid-cols-2">
              <img src="facebook.png" alt="" width={30} className="bg-white" />{" "}
              <span>Facebook</span>
            </p>
            <a href=""></a>
            <p className="grid grid-cols-2">
              <img src="instagram.png" alt="" width={30} className="bg-white" />{" "}
              <span>Instagram</span>
            </p>
            <a href=""></a>

            <p className="grid grid-cols-2">
              <img
                src="linkedin-logo.png"
                alt=""
                width={30}
                className="bg-white"
              />{" "}
              <span>Linkedin</span>
            </p>
            <a href=""></a>
          </div>
        </div>
        <div></div>
      </div>
    </>
  );
}
export default Footer;
