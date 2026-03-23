import { Link } from "react-router-dom";
import logo from "../logo.svg";
import WalletButton from "./WalletButtons";

import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import {
    WalletModalProvider,
  } from '@solana/wallet-adapter-react-ui';

// Default styles that can be overridden by your app
import '@solana/wallet-adapter-react-ui/styles.css';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <img src={logo} alt="Logo" height={32} />
        <span>BunAdapter</span>
      </div>
      <nav className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/api">API</Link>
      </nav>
      <div className="navbar-brand">
        <WalletButton/>
      </div>
    </header>
  );
}