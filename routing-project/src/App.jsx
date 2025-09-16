import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Navbar from "./components/navbar";
import Home from "./pages/home";
import About from "./pages/about";
import "./App.css";
import Contact from "./pages/contact";
import Hooks from "./components/hooks/home";

const App =() => {
  return(
    <>
    
    <Hooks />
    </>
  )
}

export default App;
