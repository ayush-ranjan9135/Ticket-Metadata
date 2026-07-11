<div align="center">
  <img src="public/logo.png" alt="ElectroFix Logo" width="100" />
  <h1>⚡ ElectroFix - Support & Ticket Management Dashboard</h1>
  
  <p>
    <strong>A modern, high-performance SaaS dashboard for IT support and repair shops.</strong>
  </p>

  <!-- Badges -->
  <p>
    <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next JS" />
    <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Zustand-443E38?style=for-the-badge&logo=react&logoColor=white" alt="Zustand" />
  </p>
</div>

<br />

## 📖 Detailed Documentation

### 🚨 Problem Statement
Repair shops, IT desks, and customer support teams often struggle with fragmented toolsets. Communicating with customers, tracking repair tickets, managing internal notifications, and keeping track of customer histories are frequently handled across completely different software ecosystems. This disjointed approach leads to:
- 📉 Lost or delayed communication with customers.
- ⏳ Inefficient workflows and slower ticket resolution times.
- 😵 Poor user experience due to cluttered, outdated interfaces.

### 💡 The Solution: ElectroFix
**ElectroFix** acts as a centralized command center. It unifies live chat, ticket tracking, customer relationship management, and real-time notifications into one incredibly fast, intuitive, and beautifully designed application. Built with a premium, sleek monochrome aesthetic, it ensures support agents can work efficiently without visual clutter.

---

## ✨ Key Features
- 💬 **Real-time Live Chat**: Integrated messaging system with typing indicators and read receipts.
- 🎫 **Ticket & Repair Tracking**: Full oversight of active repairs, repair history, and device statuses.
- 👥 **Customer Management**: Centralized customer directory with lifetime value tracking.
- 🔔 **Intelligent Notifications**: Dedicated feed for unread messages, system alerts, and ticket updates.
- ⚙️ **Customizable Settings**: Account preferences, secure 2FA toggles, and status management (Online, Away, DND).
- 🎨 **Premium Aesthetic**: A minimalist "Dark SaaS" monochrome UI built for modern professionals.

---

## 🏗️ High Level Design & Architecture

### User Flow
1. **Authentication**: Users land on the `/login` portal. Secure entry grants access to the dashboard.
2. **Dashboard Overview**: The `/dashboard` acts as the hub, displaying quick KPIs (active tickets, revenue) and recent activity logs.
3. **Task Resolution**: 
   - Agents navigate to the **Live Chat** (`/`) to answer customer inquiries.
   - Agents navigate to **Repairs** (`/repairs`) to update ticket statuses.
4. **Context Switching**: An omnipresent sidebar and header allow for instant switching between customers, notifications, and profile settings without losing context.

### System Architecture
ElectroFix is architected for speed and seamless state synchronization:

```mermaid
graph TD
    %% Define Styles
    classDef default fill:#0a0a0a,stroke:#222,stroke-width:1px,color:#EDEDED
    classDef core fill:#111,stroke:#333,stroke-width:1px,color:#EDEDED
    classDef state fill:#222,stroke:#444,stroke-width:2px,color:#22C55E
    
    Client([💻 Client / Web Browser]) --> Router[Next.js App Router]
    
    subPages[Page Modules]
    Router --> Dashboard[📊 Dashboard]
    Router --> Chat[💬 Live Chat]
    Router --> Tickets[🎫 Tickets/Repairs]
    Router --> Profile[⚙️ Settings]
    
    Dashboard & Chat & Tickets & Profile --> GlobalState
    
    subgraph GlobalState[Zustand Store]
      Auth[Auth Session]
      Status[User Status: Online/DND]
      Messages[Chat Message History]
    end
    
    subgraph Presentation[UI & Styling Layer]
      Tailwind[Tailwind CSS Variables]
      Motion[Framer Motion Animations]
      Lucide[Lucide React Icons]
    end
    
    Dashboard & Chat & Tickets & Profile -.-> Presentation
    
    class Client,Router core;
    class Dashboard,Chat,Tickets,Profile default;
    class GlobalState,Auth,Status,Messages state;
    class Presentation,Tailwind,Motion,Lucide default;
```

- **Presentation Layer**: Built with **Next.js App Router** for robust client-side routing.
- **State Management**: **Zustand** acts as the central nervous system, managing the global state of the chat, currently selected customer, authentication status, and active user presence without heavy boilerplate.
- **Styling**: Engineered with **Tailwind CSS**, utilizing CSS variables for a strict, globally enforced monochrome design system.
- **Animations**: **Framer Motion** powers the micro-interactions, layout transitions, and fluid chat bubbles.

---

## 💻 Tech Stack

| Category | Technology |
| :--- | :--- |
| **Framework** | [Next.js (React)](https://nextjs.org/) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) |
| **State Management** | [Zustand](https://docs.pmnd.rs/zustand/) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) |

---

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Installation
1. Clone the repo
   ```sh
   git clone https://github.com/ayush-ranjan9135/Ticket-Metadata.git
   ```
2. Install NPM packages
   ```sh
   npm install
   ```
3. Run the development server
   ```sh
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

---

## 📬 Contact & Connect

Developed and designed by **Ayush Ranjan**. Feel free to reach out or connect with me on any of the platforms below:

- 🌐 **Portfolio**: [https://alpha-portfolio-five.vercel.app/](https://alpha-portfolio-five.vercel.app/)
- 💼 **LinkedIn**: [Ayush Ranjan](https://www.linkedin.com/in/ayush-ranjan-9135d3/)
- 💻 **GitHub**: [@ayush-ranjan9135](https://github.com/ayush-ranjan9135)
- 📸 **Instagram**: [@ayush.__.srivastava](https://www.instagram.com/ayush.__.srivastava?igsh=dW1zdHFjcTZnenV2)
- 📘 **Facebook**: [Ayush Srivastava](https://www.facebook.com/share/1AhB4q1WeW/)

<br />
<div align="center">
  <i>Made with ❤️ for better customer support.</i>
</div>