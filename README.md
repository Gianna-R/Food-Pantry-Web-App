# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

//List of files to download.

- Vite.config.js file (this is what was needed to connect to the backend).
- The src folder that holds the JavaScript code/components files for both the feedback form and the general account setup page.
  
//How to run the files? 

1. To run the server for the general account page, you need to go into GeneralAccount.jsx
2. Open a terminal and cd into the folder where the front-end code is held, and run for e.g., Set-Location "C:\Users\jljeff1\IT 363 - Web App\Food-Pantry-Web-App"; npm.cmd run dev to ensure the server is running and the cmd is not blocked by PowerShell.
3. Within the terminal window, to ensure the front-end server is running, it should return something along the lines of "vite v8.3.1 ready".
4. Click the localhost link (it may be running on port 5173), and the SignUp form should display.

