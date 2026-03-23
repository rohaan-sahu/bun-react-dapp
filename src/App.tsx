import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import {
    WalletModalProvider,
  } from '@solana/wallet-adapter-react-ui';

// Default styles that can be overridden by your app
import '@solana/wallet-adapter-react-ui/styles.css';

import "./index.css";
import Navbar from "@/Components/NavBar";
import About from "pages/About";
import Api from "@pages/Api";
import Portfolio from "./Components/Portfolio";

//dotenv.config();

function Home() {

  return (
    <>
    <div className="app">
      <Portfolio />
      <h1>Home</h1>
      <p>Balance, Send functionility to go gere</p>
    </div>
    </>
  )
}


export function App() {
  const endpoint="https://mainnet.helius-rpc.com/?api-key=1d4c3e2f-d1f3-4fe0-8c28-dabf14d2a6d1"

  return (
    <>
      <BrowserRouter>
        <ConnectionProvider endpoint={endpoint}>
          <WalletProvider wallets={[]} autoConnect>
            <WalletModalProvider>
              <Navbar/>
                <Routes>
                  <Route path="/" element={<Home/>}/>
                  <Route path="/about" element={<About/>}/>
                  <Route path="/api" element={<Api/>}/>
                </Routes>
            </WalletModalProvider>
          </WalletProvider>
        </ConnectionProvider>
      </BrowserRouter>
    </>
  );
}



export default App;
