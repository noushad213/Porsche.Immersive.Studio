# Porsche Immersive Studio 🏎️✨

Welcome to **Porsche Immersive Studio**, a next-generation fully interactive 3D web application allowing users to customize, visualize, and experience Porsche vehicles in real-time straight from their browsers.

![Porsche Immersive Studio Banner](/public/models/porsche-911-gt2rs-54.webp) <!-- You can update this to an actual screenshot later -->

## 🌟 Overview

This project pushes the boundaries of web experiences by combining high-fidelity WebGL 3D rendering with cutting-edge WebXR Augmented Reality (AR) capabilities. Users can select from iconic Porsche models, configure bespoke exterior paint and headlight colors, preview interior layouts with engine sounds, and even seamlessly project the vehicle into their physical living room or driveway using AR on supported mobile devices. 

Designed with an ultra-premium, dark-themed aesthetic, the studio captures the elegance, precision, and performance DNA true to the Porsche brand.

## 🚀 Key Features

- **Real-Time 3D Configurator:** Seamlessly orbit, zoom, and inspect detailed `.glb` HD car models using `@react-three/drei` and `three.js`.
- **Bespoke Customization:** Dynamically change exterior body paints and custom headlight LED glow colors in real-time, instantly reflecting in the 3D canvas and tracking to a dynamic checkout price.
- **WebXR Augmented Reality (AR):** Using `@react-three/xr`, mobile users can tap "View in AR" to activate an AR hit-test placement reticle, dropping their uniquely configured Porsche onto any physical floor in the real world.
- **Dynamic Price Calculation:** A smooth, spring-animated Framer Motion counter tallies base vehicle prices along with any selected performance part upgrades (e.g., Centerlock Wheels, Titanium Exhausts).
- **Interactive UI/UX Flow:** Includes sliding customizer drawers, smooth page routing, and cinematic landing page animations.
- **E-Commerce Ecosystem:** Integrated globally managed React Context hooks for adding custom builds to a Wishlist, and checking out performance upgrade parts in a Cart view.

## 🛠️ Technology Stack

This project is built utilizing a modern, scalable, and highly performant frontend software stack:

*   **Core:** React 18, Next.js 15 (App Router framework)
*   **Language:** TypeScript
*   **3D Engine:** Three.js, `@react-three/fiber` (R3F), `@react-three/drei`
*   **Augmented Reality:** WebXR via `@react-three/xr` (v6 Engine)
*   **Styling & UI:** Tailwind CSS v4, custom utility integrations
*   **Animations:** Framer Motion, GSAP (GreenSock)
*   **Icons:** Lucide-React

## 💻 Installation & Setup

Want to run Porsche Immersive Studio locally? Follow these steps:

### Prerequisites
*   [Node.js](https://nodejs.org/) (v18.x or v20.x recommended)
*   `npm`, `yarn`, or `pnpm`

### 1. Clone the Repository
\`\`\`bash
git clone https://github.com/noushad213/Porsche.Immersive.Studio.git
cd Porsche.Immersive.Studio/frontend
\`\`\`

### 2. Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 3. Run the Development Server
\`\`\`bash
npm run dev
\`\`\`

The application will be running live at [http://localhost:3000](http://localhost:3000).

---

## 📱 How to Test AR (Augmented Reality) Locally

Because WebXR requires a secure \`https://\` connection to access your camera, testing it locally involves setting up a secure tunnel. We recommend using **Ngrok**.

1. Keep your development server running in your terminal (\`npm run dev\`).
2. Open a *new* terminal window.
3. Run Ngrok to generate a secure HTTPS tunnel to your local port 3000:
   \`\`\`bash
   npx ngrok http 3000
   \`\`\`
   *(Note: You will need a free Ngrok account and an authenticated token added to your machine to do this.)*
4. Ngrok will output a **Forwarding URL** (e.g., \`https://abcd-123.ngrok-free.app\`).
5. Open this exact \`https://\` URL on your iPhone (via WebXR Viewer app) or Android (via Google Chrome).
6. Navigate to the Models page, open the Customizer, and tap **👁️ View in AR**! Wait for the white target ring to lock onto your floor, and tap the screen to place the car!

## 📁 Project Structure

Here is a quick overview of the key directories in the Next.js `frontend` app:

*   **`/src/app`**: Next.js App Router root. Contains all page routes (`/models`, `/cart`, `/wishlist`, `/journey`, etc.).
*   **`/src/components`**: Reusable React UI components and 3D Canvas wrappers (e.g., `ConfiguratorScene.tsx`, `Navbar.tsx`).
*   **`/src/context`**: Global React Context providers (e.g., `ShopContext.tsx` handling cart state).
*   **`/public/models`**: Directory holding the optimized raw `.glb` 3D car asset files.
*   **`/public/sounds`**: Directory holding `.mp3` engine revving soundbites.

## 🤝 Contributing
Contributions are always welcome. Feel free to open a Pull Request to fix bugs or propose new features!

## 📜 License
This project is for educational and demonstrative portfolio purposes.

*Created with passion by [Noushad Hamid](https://github.com/noushad213).*
