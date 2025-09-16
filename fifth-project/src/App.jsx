import "./App.css";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/home";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import AboutUs from "./pages/aboutus";
import Academy from "./pages/academy";
import Service from "./pages/service";
import Events from "./pages/event";

function App() {
  return (
    <>
      <div className="">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/academy" element={<Academy />} />
          <Route path="/Service" element={<Service />} />
          <Route path="/Events" element={<Events />} />
        </Routes>
        <Footer />
      </div>
    </>
  );
}

export default App;
