<<<<<<< HEAD
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
=======
# 🎨 T-Shirt Product Customizer

A responsive e-commerce web application built for custom apparel design and product customization, developed as part of the technical assessment for LV8 Tech.

## ✨ Features

* **Multi-Side Customization:** Switch seamlessly between **Front** and **Back** views. Each side maintains independent design layers and state persistence.
* **Interactive Design Canvas:** Built using Fabric.js, allowing users to move, scale, rotate, and flip text, graphics, and logos precisely.
* **Rich Template & Clipart Library:** Pre-loaded vector templates and streetwear badges for instant custom application.
* **Custom Image & Logo Upload:** Users can upload their own images or brand logos directly onto the canvas.
* **Advanced Typography Suite:** Add custom text with live editing, multiple font-family selections, text sizing, and style formatting (Bold, Italic, Underline, and element colors).
* **Dynamic T-Shirt Coloring:** Instantly switch t-shirt base colors using dynamic background color layers.
* **Layer Management Panel:** Complete control over layer stacking order (Bring Forward, Send Backward), visibility toggles, single-layer deletion, and a "Delete All" option.
* **Shopping Cart Integration:** Frontend state tracking for cart items with a live counter and interactive "Add to Cart" flow.

---

## 🛠️ Tech Stack

* **Frontend Framework:** React (Vite)
* **Styling:** Tailwind CSS
* **Canvas Manipulation:** Fabric.js
* **State Management:** Zustand
* **Icons:** Lucide React

---

## 🤖 AI-Assisted Development Disclosure

In accordance with modern software development workflows, this project was built with the assistance of **Google's Gemini** as an AI collaborator. 

* **How AI Contributed:** 
  * Architected state management strategies to handle independent front and back canvas memory snapshots without layer duplication bugs.
  * Resolved complex Fabric.js v6 lifecycle rendering quirks and cross-origin image filter configurations.
  * Accelerated UI styling and responsive component layout structuring (Sidebar, Canvas, Right Panel).

---

## 🚀 Getting Started Locally

Follow these steps to run the project locally on your machine:

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd tshirt-customizer
Install dependencies:

Bash
npm install
Run the development server:

Bash
npm run dev
Build for production:

Bash
npm run build
>>>>>>> 8fba28b8e2bc4583b7012aa47274dda19c7498fb
