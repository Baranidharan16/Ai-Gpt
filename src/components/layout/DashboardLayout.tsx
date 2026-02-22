import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    PlusSquare,
    Library,
    Settings,
    LogOut,
    User,
    Bell
} from 'lucide-react';
import { clsx } from 'clsx';

const Sidebar = () => {
    const location = useLocation();

    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
        { icon: PlusSquare, label: 'Create New', path: '/builder' },
        { icon: Library, label: 'Projects', path: '/projects' },
        { icon: Settings, label: 'Settings', path: '/settings' },
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-logo" style={{ marginBottom: '2rem', fontSize: '1.5rem', fontWeight: 'bold' }}>
                AdGen AI
            </div>
            <nav style={{ flex: 1 }}>
                <ul style={{ listStyle: 'none' }}>
                    {menuItems.map((item) => (
                        <li key={item.path} style={{ marginBottom: '0.5rem' }}>
                            <Link
                                to={item.path}
                                className={clsx(
                                    'button',
                                    'button-outline',
                                    location.pathname === item.path && 'active'
                                )}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    width: '100%',
                                    textDecoration: 'none',
                                    color: location.pathname === item.path ? 'var(--accent)' : 'var(--primary-foreground)',
                                    background: location.pathname === item.path ? 'rgba(255,255,255,0.1)' : 'transparent',
                                    border: 'none',
                                    padding: '0.75rem 1rem'
                                }}
                            >
                                <item.icon size={20} />
                                {item.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
            <div className="sidebar-footer">
                <button
                    className="button button-outline"
                    style={{
                        width: '100%',
                        display: 'flex',
                        gap: '0.75rem',
                        color: 'var(--primary-foreground)',
                        border: 'none',
                        justifyContent: 'flex-start'
                    }}
                >
                    <LogOut size={20} />
                    Logout
                </button>
            </div>
        </aside>
    );
};

const Navbar = () => {
    return (
        <header className="navbar">
            <div className="navbar-search">
                <input
                    type="text"
                    placeholder="Search projects..."
                    style={{
                        padding: '0.5rem 1rem',
                        borderRadius: 'var(--radius)',
                        border: '1px solid var(--border)',
                        width: '300px'
                    }}
                />
            </div>
            <div className="navbar-actions" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--secondary)' }}>
                    <Bell size={20} />
                </button>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                    <div style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        background: 'var(--accent)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white'
                    }}>
                        <User size={18} />
                    </div>
                    <span style={{ fontWeight: 500, fontSize: '0.9rem' }}>Deephika</span>
                </div>
            </div>
        </header>
    );
};

const DashboardLayout = () => {
    return (
        <div className="dashboard-layout">
            <Sidebar />
            <div className="main-content">
                <Navbar />
                <main className="container" style={{ flex: 1, overflowY: 'auto' }}>
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
