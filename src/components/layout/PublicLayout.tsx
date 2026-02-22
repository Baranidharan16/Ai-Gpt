import React from 'react';
import { Link, Outlet } from 'react-router-dom';

const PublicLayout = () => {
    return (
        <div className="public-layout" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <header className="navbar" style={{ padding: '0 4rem' }}>
                <Link to="/" style={{ textDecoration: 'none', color: 'var(--foreground)' }}>
                    <div className="logo" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                        AdGen AI
                    </div>
                </Link>
                <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <Link to="/features" style={{ textDecoration: 'none', color: 'var(--foreground)', fontWeight: 500 }}>Features</Link>
                    <Link to="/pricing" style={{ textDecoration: 'none', color: 'var(--foreground)', fontWeight: 500 }}>Pricing</Link>
                    <Link to="/case-studies" style={{ textDecoration: 'none', color: 'var(--foreground)', fontWeight: 500 }}>Case Studies</Link>
                    <Link to="/login" className="button button-outline" style={{ textDecoration: 'none' }}>Login</Link>
                    <Link to="/features" className="button button-primary" style={{ textDecoration: 'none' }}>Get Started</Link>
                </nav>
            </header>
            <main style={{ flex: 1 }}>
                <Outlet />
            </main>
            <footer style={{ padding: '4rem', background: 'var(--primary)', color: 'var(--primary-foreground)', textAlign: 'center' }}>
                <p>&copy; 2026 AdGen AI. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default PublicLayout;
