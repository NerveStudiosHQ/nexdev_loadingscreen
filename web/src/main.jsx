import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// Browser preview only: fake FiveM's load-progress + ready events. The
// dynamic import sits behind a statically-false branch in production, so
// the simulator never ships in the built bundle.
if (import.meta.env.DEV) {
    import('./devFivemSim.js').then((m) => m.startDevSim());
}

createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
);
