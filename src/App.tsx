import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import './index.css';
import AIChatBot from './components/chat/AIChatBot';

function App() {
    return (
        <BrowserRouter>
            <AppRoutes />
            <AIChatBot />
        </BrowserRouter>
    );
}

export default App;
