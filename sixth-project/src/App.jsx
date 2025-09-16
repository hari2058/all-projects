// import "./App.css";
// import Modal from "./components/Modal";
// import NewCard from "./components/Newcard";
// import Home from "./pages/Home";

// function App() {
//   return (
//     <>
//       <NewCard />
//       <Modal />
//     </>
//   );
// }

// export default App;

import { useState } from "react";
import { IoMdCloseCircle } from "react-icons/io";
import Modal from "./components/Modal";
import NewCard from "./components/Newcard";
import "./App.css";
import Home from "./pages/Home";
import { Form } from "formik";
import SimpleForm from "./forms/SimpleForm";
import LoginForms from "./forms/LoginForms";
import AddProductForm from "./forms/addForm";

function Contact() {
  const [openModal, setOpenModal] = useState(false);

  return (
    <div>
      {openModal ? (
        <Modal>
          <div className="bg-white w-2/6 rounded-md p-4">
            <div className="flex justify-end">
              <IoMdCloseCircle
                onClick={() => setOpenModal(false)}
                className="text-red-500 text-xl cursor-pointer"
              />
            </div>
            <AddProductForm />
            {/* <SimpleForm /> */}
            {/* <LoginForms /> */}
          </div>
        </Modal>
      ) : null}

      <div className="border-b-2 border-black">
        <button
          onClick={() => setOpenModal(true)}
          className="bg-cyan-500 rounded-md p-2 m-4 text-black bold"
        >
         Add new product
        </button>
      </div>

      <NewCard />
    </div>
  );
}

export default Contact;
