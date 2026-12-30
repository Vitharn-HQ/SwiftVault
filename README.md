> **Lab demonstration — not production.** Mock wallet approval workflow; no real keys, funds or cryptographic protection. Backend-independent demonstration UI: existing frontend uses local synthetic data; any separately supplied backend is a separate prototype. Original conceptual claims and benchmark figures below are unverified. [Engineering audit and limitations](docs/LABS_AUDIT.md).

**Frontend local preview:** `cd code/frontend && npm install && npm run dev` (sample data only).

# SwiftVault
# Multi-sig Crypto Asset Management for Families

[![FastAPI](https://img.shields.io/badge/FastAPI-0.109.0-green?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-18.2.0-blue?style=for-the-badge&logo=react)](https://reactjs.org)
[![Security](https://img.shields.io/badge/Security-Multi--sig-amber?style=for-the-badge&logo=shield)](https://ethereum.org)
[![License](https://img.shields.io/badge/License-MIT-purple?style=for-the-badge)](LICENSE)

> Secure family crypto wealth with multi-signature protection

## 🌟 Overview

SwiftVault is a multi-signature cryptocurrency wallet platform designed for families to securely manage digital assets together. It provides collaborative control, inheritance planning, and governance mechanisms for preserving wealth across generations.

## ✨ Features

- **Multi-Signature Security**: Configurable signature requirements for transactions
- **Family Governance**: Role-based permissions and voting mechanisms
- **Inheritance Planning**: Time-locked transfers and beneficiary designation
- **Emergency Protocols**: Dead man's switches and emergency access
- **Cross-Chain Support**: Bitcoin, Ethereum, and EVM-compatible networks
- **Threshold Cryptography**: Distributed key shares without reconstruction
- **Smart Contracts**: Automated distributions and conditional transfers
- **Mobile Access**: Sign transactions from anywhere with biometric auth

## 🏗️ Architecture

```mermaid
graph TB
    A[Family Members] --> B[Key Shares]
    B --> C[Threshold Signature]
    C --> D[Multi-Sig Vault]
    D --> E[Blockchain Network]
    
    F[Governance Engine] --> D
    G[Smart Contracts] --> D
    H[Inheritance System] --> D
    
    I[Mobile App] --> C
    J[Hardware Wallet] --> C
    
    K[Emergency Protocol] --> D
    L[Legal Integration] --> H
    
    style A fill:#f59e0b
    style C fill:#8b5cf6
    style D fill:#3b82f6
    style E fill:#22c55e
```

## 🚀 Quick Start

### Backend Setup

```bash
cd code/backend
pip install -r requirements.txt
python main.py
```

The API will be available at `http://localhost:8007`

### Frontend Setup

```bash
cd code/frontend
npm install
npm run dev
```

The application will be available at `http://localhost:3007`

## 📊 Performance Metrics

| Metric | Value |
|--------|-------|
| Signature Threshold | 3-of-4 |
| Transaction Speed | <30s |
| Security Level | Military-grade |
| Supported Chains | 5+ |
| Recovery Time | 24h |

## 🔧 API Endpoints

- `GET /` - System status
- `GET /health` - Health check
- `POST /member/add` - Add family member
- `GET /members` - List all members
- `POST /transaction/create` - Create transaction
- `POST /transaction/{tx_id}/sign` - Sign transaction
- `POST /transaction/{tx_id}/execute` - Execute transaction
- `GET /transactions` - List all transactions
- `GET /transaction/{tx_id}` - Get transaction details
- `GET /metrics` - System performance metrics

## 👨‍👩‍👧‍👦 Use Cases

- **Family Wealth**: Multi-generational asset management
- **Inheritance**: Time-locked wealth transfer
- **Joint Accounts**: Shared family expenses
- **Emergency Funds**: Reduced signature access
- **Investment Clubs**: Collaborative crypto investing

## 🔒 Security Features

- **Threshold Signatures**: No single point of failure
- **Key Distribution**: Cryptographic share splitting
- **Biometric Auth**: Multi-factor authentication
- **Hardware Wallet**: Cold storage integration
- **Emergency Access**: Dead man's switch protocols

## 📈 Family Impact

- **Security**: Protection against loss and theft
- **Governance**: Democratic decision making
- **Continuity**: Generational wealth transfer
- **Collaboration**: Shared asset management
- **Peace of Mind**: Emergency access protocols

## 📚 Documentation

Detailed academic abstract available in [docs/Abstract.md](docs/Abstract.md)

## 🤝 Contributing

Contributions welcome! Please review our guidelines before submitting.

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Multi-sig wallet standards
- Threshold cryptography research
- Family wealth management community

---

Securing family wealth together
