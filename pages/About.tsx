import { BrowserRouter, Routes } from "react-router-dom";
import "@/index.css";
import Navbar from "@/Components/NavBar";

export function About() {
  return (
    <>
      <div className="app">
        <h1>About Us</h1>
        <p>We build fast, modern web apps using Bun and React.</p>
      </div>  
    </>
  );
}

export default About;