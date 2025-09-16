import { Route, Routes } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="grid grid-cols-2 p-5 mb-8 bg-orange-600">
      <div className="">
        <a href=""> <img src="daraz.png" alt="Daraz logo" /></a>
       
      </div>
      <div className="grid grid-cols-6 text-white font-bold text-2xl cursor-pointer">
        
      <Routes>
        <Route to="/" element={Home}>Home</Route>
      </Routes>
        <a href="">BECOME A SELLER</a>
        <a href="">HELP & SUPPORT</a>
        <a href="">LOGIN</a>
        <a href="">SIGN UP</a>
        
      </div>
    </div>
  );
};

export default Navbar;

// import React, { Component } from "react";

// // Class-Based Card Component
// class SocialCardClass extends Component {
//     render() {
//         const { image, title, description, link } = this.props;
//         return (
//             <div >

//             </div>
//         );
//     }
// }

// // Parent Component
// class App extends Component {
//     render() {
//         return (
//             <div >
//                 <p>this is the class based component.</p>

//             </div>
//         );
//     }
// }

// export default App;
