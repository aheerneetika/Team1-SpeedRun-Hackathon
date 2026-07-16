# 🔒 Confidential Marketplace

> A privacy-first decentralized marketplace built on **Avalanche**, enabling buyers and sellers to negotiate and transact securely using confidential payments powered by **Avalanche eERC**.

![Avalanche](https://img.shields.io/badge/Avalanche-Fuji_Testnet-red)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![Solidity](https://img.shields.io/badge/Solidity-0.8.x-blue)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📌 Project Overview

Traditional online marketplaces expose sensitive information such as product prices, negotiated deals, and transaction amounts. This transparency can lead to unfair competition, price manipulation, and loss of business privacy.

**Confidential Marketplace** solves this problem by enabling **private buyer-seller transactions** on the Avalanche blockchain. Using **Avalanche eERC**, negotiated prices and payment amounts remain confidential while ownership transfers remain secure and verifiable.

---

## ✨ Features

- 🔐 Confidential buyer offers
- 💰 Private payments using Avalanche eERC
- 👛 MetaMask wallet integration
- 🛍️ Product listing marketplace
- ⚡ Fast transactions on Avalanche Fuji Testnet
- 📜 Smart contract powered ownership transfer
- 📱 Responsive modern UI

---

## 🛠️ Tech Stack

### Frontend
- Next.js 16
- React
- TypeScript
- Tailwind CSS

### Backend
- Node.js
- Express.js
- MongoDB

### Blockchain
- Solidity
- Hardhat
- Ethers.js
- OpenZeppelin
- Avalanche Fuji Testnet
- Avalanche eERC

### Tools
- VS Code
- Git & GitHub
- MetaMask

---

## 📂 Project Structure

```text
ConfidentialMarketplace/
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── styles/
│   │   └── types/
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   └── middleware/
│
├── contracts/
│   ├── contracts/
│   ├── scripts/
│   └── test/
│
├── docs/
│
├── README.md
├── LICENSE
└── .gitignore
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/ConfidentialMarketplace.git
```

```bash
cd ConfidentialMarketplace
```

---

## Install Frontend

```bash
cd frontend
npm install
npm run dev
```

Open:

```
http://localhost:3000
```

---

## Install Backend

```bash
cd backend
npm install
npm start
```

---

## Smart Contracts

```bash
cd contracts
npm install
npx hardhat compile
```

Deploy to Avalanche Fuji:

```bash
npx hardhat run scripts/deploy.js --network fuji
```

---

## Environment Variables

Create a `.env` file inside the `contracts` folder.

```env
PRIVATE_KEY=YOUR_METAMASK_PRIVATE_KEY
FUJI_RPC_URL=https://api.avax-test.network/ext/bc/C/rpc
```

---

## How It Works

1. Connect MetaMask wallet.
2. Seller creates a product listing.
3. Buyer browses available products.
4. Buyer submits a confidential offer.
5. Seller accepts or rejects the offer.
6. Payment is executed privately using Avalanche eERC.
7. Ownership is transferred securely on-chain.

---

## 🏗️ System Architecture

```text
Buyer
   │
   ▼
Next.js Frontend
   │
   ▼
Express Backend
   │
   ├────────► MongoDB
   │
   ▼
Marketplace Smart Contract
   │
   ▼
Avalanche eERC
   │
   ▼
Seller
```

---

## 🚀 Future Enhancements

- ⭐ Seller reputation system
- 📦 IPFS image storage
- 💬 Encrypted buyer-seller chat
- 🔔 Real-time notifications
- 📊 Dashboard analytics
- 🤖 AI-powered price recommendations
- 🌐 Multi-language support

---

## 🎯 Hackathon Theme

**Privacy on Avalanche**

This project demonstrates how Avalanche's privacy capabilities can enable confidential commerce while preserving blockchain security and transparency.

---

## 👥 Team

**Team Name:** Team1 India SpeedRun

Project developed for the **Team1 India SpeedRun Hackathon**.

---

## 📄 License

This project is licensed under the MIT License.

---

## ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub!

---

## 📬 Contact

For questions or collaborations, feel free to open an issue or submit a pull request.
