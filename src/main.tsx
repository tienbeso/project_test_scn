import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './components/index.css'
import App from './components/App.tsx'
// import Test from "./components/Test.tsx";
//import Test2 from "./components/Test2.tsx";
// import Pet from "./components/Pet.tsx";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App/>
  </StrictMode>,
)
