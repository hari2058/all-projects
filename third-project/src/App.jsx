import { Route, Routes } from "react-router-dom";
import "./App.css";
import Age from "./components/address";
import Card from "./components/card";
import Footer from "./components/footer";
import Home from "./components/home";
import Navbar from "./components/navbar";
import { data } from "./constant/cardData";
import About from "./pages/about";

import Icon from "./pages/icon";

function App() {
  return (
    <>
    <Navbar />
      <Home />

      

      <About />

      <Icon />

      {/* <Navbar />

      <div className="grid grid-cols-3 ">
        {data.map((item) => {
          return (
            <div className="">
              <Card
                title={item.title}
                description={item.description}
                image={item.image}
                price={item.price}
              />
            </div>
          );
        })}
      </div>
      <Footer /> */}
    </>
  );
}

export default App;
