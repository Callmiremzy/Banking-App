# MyBank – Banking Web Application

![React](https://img.shields.io/badge/React-19.2.8-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.2.0-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

A modern, responsive **online banking** frontend built with **React 19** and **Vite**.  
The app demonstrates core banking flows—account overview, money transfer, deposits, transaction history, and profile management—using a clean, component‑driven architecture.

> **Demo credentials**  
> Email: `emmanuel@example.com` Password: `123456`  
> Email: `john@example.com` Password: `123456`

---

## ✨ Features

- **Authentication** – secure login with session persistence (localStorage).
- **Dashboard** – real‑time balance, money‑in/out summaries, activity overview, and quick actions.
- **Accounts** – view account details, copy account/routing numbers, and mask sensitive info.
- **Transfers** – send money to other users, review & confirm, and track processing status.
- **Deposits** – add money to your account with duplicate‑deposit protection.
- **Transactions** – full history with filtering, pagination, and detailed transaction view.
- **Responsive UI** – sidebar navigation, header, and cards adapt to all screen sizes.
- **State management** – React Context API (AuthContext + BankContext) with localStorage persistence.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | React 19 (functional components + hooks) |
| **Routing** | React Router DOM v7 |
| **Build tool** | Vite 8 |
| **Styling** | Plain CSS (modular, responsive) |
| **State** | React Context API + localStorage |
| **Linting** | ESLint 10 + React Hooks plugin |
| **Package manager** | npm |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (recommended: LTS)
- npm 9+

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Callmiremzy/Banking-App.git
cd Banking-App/banking-app

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at **http://localhost:5173**.

### Build for Production

```bash
npm run build        # outputs to dist/
npm run preview      # serve the production build locally
```

### Linting

```bash
npm run lint
```

---

## 📁 Project Structure

```
banking-app/
├─ public/               # static assets
├─ src/
│  ├─ components/        # reusable UI (Header, Sidebar, BalanceCard, …)
│  ├─ context/           # AuthContext & BankContext (React Context)
│  ├─ data/              # mock users & accounts
│  ├─ pages/             # route components (Dashboard, Login, SendMoney, …)
│  ├─ services/          # transactionService (transfer logic)
│  ├─ App.jsx            # route definitions
│  ├─ main.jsx           # app entry point
│  ├─ index.css          # global styles
│  └─ …
├─ package.json
├─ vite.config.js
└─ README.md
```

---

## 🔐 Security Notes

- Passwords are stored **in plain text** (demo data only).  
- No real banking APIs are used; all operations are simulated in the browser.  
- Do **not** use this code in a production environment without proper backend authentication, encryption, and compliance measures.

---

## 🤝 Contributing

1. Fork the repo  
2. Create a feature branch (`git checkout -b feature/amazing-feature`)  
3. Commit your changes (`git commit -m 'Add some amazing feature'`)  
4. Push to the branch (`git push origin feature/amazing-feature`)  
5. Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 👤 Author

**Callmiremzy**  
- GitHub: [@Callmiremzy](https://github.com/Callmiremzy)  

---

*Built with ❤️ using React + Vite.*