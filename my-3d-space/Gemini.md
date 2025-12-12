# Gemini Project Overview: 3D Memory Isles

This file provides a quick overview of the "3D Memory Isles" project to help you get up to speed quickly when revisiting it in the Gemini CLI.

## Project Description

This is a 3D web application built with React and Three.js. The scene depicts a tranquil ocean environment with several key elements:

*   A central archipelago of floating islands.
*   A prominent, red-and-white striped lighthouse on a rocky base.
*   Several small, low-poly boats that move around the scene.
*   A flock of seagulls flying in circular patterns.
*   A large, low-poly, geometric landmass.

The application is interactive, allowing the user to click on islands to focus the camera.

## Technologies Used

*   **Framework:** React
*   **3D Rendering:** Three.js
*   **React-Three-Fiber:** A React renderer for Three.js, used for declaratively building the 3D scene.
*   **Drei:** A collection of useful helpers for react-three-fiber.
*   **Vite:** The build tool and development server.
*   **Tailwind CSS:** For styling the UI elements.

## Project Structure

The main application logic is in the `my-3d-space/src` directory:

*   `src/components/`: Contains all the React components that make up the 3D scene.
    *   `Scene.jsx`: The main component that orchestrates the entire 3D scene, including lighting, environment, and all the 3D objects.
    *   `islands/`: Components related to the floating islands.
    *   `decorations/`: Components for decorative elements like the `Lighthouse.jsx`, `Boat.jsx`, `Seagulls.jsx`, and `Landmass.jsx`.
*   `src/context/`: Contains React context providers, if any.
*   `src/utils/`: Contains utility functions.
*   `src/App.jsx`: The main application component that renders the `Scene` and other UI elements.
*   `src/main.jsx`: The entry point of the application.

## How to Run

To start the development server and view the application, run the following command from the `my-3d-space` directory:

```bash
npm run dev
```

This will start the Vite development server, and you can view the application in your browser at the local address provided (usually `http://localhost:5173`).
