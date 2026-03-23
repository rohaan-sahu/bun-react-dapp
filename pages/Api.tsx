import "@/index.css";
import logo from "../src/logo.svg";
import reactLogo from "../src/react.svg";
import { APITester } from "@/APITester";

export function Api() {
  return (
    <>
      <div className="app">
      <div className="logo-container">
        <img src={logo} alt="Bun Logo" className="logo bun-logo" />
        <img src={reactLogo} alt="React Logo" className="logo react-logo" />
      </div>

      <h1>Bun + React</h1>
      <p>
        Edit <code>src/App.tsx</code> and save to test HMR
      </p>
      <APITester />
    </div> 
    </>
  );
}

export default Api;