import React from 'react';
import { createRoot } from 'react-dom/client';
import { Dashboard } from './features/dashboard/Dashboard.jsx';
import { TooltipProvider } from './components/ui/tooltip.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(<React.StrictMode><TooltipProvider delayDuration={350}><Dashboard /></TooltipProvider></React.StrictMode>);
