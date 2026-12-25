import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import './motion/motion.css';
import './components/scene0.css';
import './components/scenes.css';
import './components/scenes45.css';
import './components/scene6.css';
import './components/scene7.css';
import './components/scene8.css';
import './components/scenes911.css';
import './scene-surfaces.css';
import './painted-scenes.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
