import React from "react";
import ReactDOM from "react-dom/client";
import RouterApp from "./RouterApp";
import "./styles/App.css";
import "react-toastify/dist/ReactToastify.css";
import { NetworkId, WalletId, WalletManager, WalletProvider } from "@txnlab/use-wallet-react";
import { ToastContainer } from "react-toastify";
import { BrowserRouter } from "react-router-dom";

const walletManager = new WalletManager({
  wallets: [
    WalletId.DEFLY,
    WalletId.PERA,
    {
      id: WalletId.LUTE,
      options: { siteName: "Limit Order" },
    },
  ],
  network: NetworkId.TESTNET,
});

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <WalletProvider manager={walletManager}>
        <RouterApp />
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
        />
      </WalletProvider>
    </BrowserRouter>
  </React.StrictMode>
);
