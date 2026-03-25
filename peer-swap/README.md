# 🌀 PeerSwap — Peer-to-Peer Limit Order Swaps on Algorand

**PeerSwap** is an open-source decentralized application (dApp) that enables **peer-to-peer (P2P)** token swaps on the **Algorand blockchain** — without liquidity pools, slippage, or unwanted fees.

Built entirely with **AlgoKit**, **Algorand Smart Contracts**, and a **React + Tailwind frontend**, PeerSwap brings a true **decentralized limit-order trading experience** to Algorand users.

---

## 🚀 Features

- 🔄 **Peer-to-Peer Limit Orders** — Create and fill orders directly with other users
- 💸 **No Slippage / No Impermanent Loss** — Swap exactly what you want, at your chosen rate
- 🛡️ **Trustless Escrow via Smart Contracts** — Funds only move when both parties agree
- 🌐 **Connect Wallets Easily** — Supports Pera, Defly, and other Algorand wallets
- 🧱 **Full Stack Open Source** — Smart contracts, backend, and frontend available
- 🧩 **Composable Protocol** — Easy to integrate into wallets or DeFi apps

---

## 🏗️ Project Structure

PeerSwap/
├── projects/
│ ├── limit-order-contracts/ # Algorand smart contracts (Beaker / PyTeal)
│ ├── limit-order-frontend/ # React frontend (Tailwind, Vite, AlgoKit utils)
│
├── .env # Environment variables
├── algokit.toml # AlgoKit project configuration
└── README.md # You are here

yaml
Copy code

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository
```bash
git clone https://github.com/ssaikumar1/peer-swap
cd limit-order
2️⃣ Install AlgoKit and Docker
Follow the official setup guide → https://github.com/algorandfoundation/algokit-cli

3️⃣ Bootstrap the project
bash
Copy code
algokit project bootstrap all
4️⃣ Generate environment file for localnet
bash
Copy code
cd projects/limit-order-contracts
algokit generate env -a target_network localnet
5️⃣ Build smart contracts
bash
Copy code
algokit project run build
6️⃣ Run frontend locally
bash
Copy code
cd ../limit-order-frontend
npm install
npm run dev
🌍 Deploy to TestNet
Update your .env file with your TestNet mnemonic and network info.

Deploy your smart contracts using:

bash
Copy code
npx tsx LimitOrder.deploy.ts
Visit your deployed frontend and connect your wallet to start swapping!

🧠 How It Works
User A creates a limit order specifying what token they want to give and receive.

The smart contract escrows the offered tokens.

User B accepts the order by providing the matching amount of the requested token.

When matched, the contract atomically swaps assets between both users — no middleman, no slippage.
 
