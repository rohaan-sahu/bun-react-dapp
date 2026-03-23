import { useEffect, useState } from 'react';
import { useConnection, useWallet } from '@solana/wallet-adapter-react';
// Default styles that can be overridden by your app
import '@solana/wallet-adapter-react-ui/styles.css';

export default function Portfolio() {
  const { publicKey } = useWallet();
  const { connection } = useConnection();
  const [balance, setBalance] = useState<null | number>(null)

  useEffect(() => {
    if (publicKey) {
      connection.getBalance(publicKey)
        .then(b => setBalance(b));
    }
  }, [publicKey]);

  return <div>
    Address - {publicKey? publicKey?.toString() : "Connect Wallet"} <br />
    SOL Balance - {balance? (balance / 1000_000_000) : 0}
  </div>
}