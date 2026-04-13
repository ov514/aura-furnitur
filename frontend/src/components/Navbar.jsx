import React, { useContext, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { motion } from 'framer-motion';
import { ShoppingCart, User, LogOut, Package } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const { cart } = useContext(CartContext);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const cartCount = cart?.cartItems?.reduce((acc, item) => acc + item.qty, 0) || 0;

    return (
        <motion.nav 
            className="navbar"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            style={{
                background: scrolled ? 'rgba(5, 5, 8, 0.9)' : 'transparent',
                borderBottomColor: scrolled ? 'var(--glass-border)' : 'transparent',
                padding: scrolled ? '15px 60px' : '25px 60px'
            }}
        >
            <Link to="/" className="nav-brand" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <img src="/assets/logo.png" alt="AURA Logo" style={{ height: '35px', filter: 'invert(1)' }} onError={(e) => e.target.style.display='none'} />
                <span style={{ fontSize: '1.8rem', letterSpacing: '4px' }}>AURA</span>
            </Link>
            <div className="nav-links">
                <Link to="/" style={{ color: location.pathname === '/' ? '#ba9ffb' : '' }}>Home</Link>
                <Link to="/products" style={{ color: location.pathname === '/products' ? '#ba9ffb' : '' }}>Showroom</Link>
                <Link to="/about" style={{ color: location.pathname === '/about' ? '#ba9ffb' : '' }}>About Us</Link>
                <Link to="/contact" style={{ color: location.pathname === '/contact' ? '#ba9ffb' : '' }}>Contact</Link>
                
                <Link to="/cart" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <ShoppingCart size={20} />
                    <span style={{ background: 'var(--accent-color)', color: 'black', padding: '2px 8px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                        {cartCount}
                    </span>
                </Link>
                
                {user ? (
                    <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                        <Link to="/profile" title="Dashboard"><User size={20} /></Link>
                        {user.role === 'admin' && <Link to="/admin" title="Admin"><Package size={20} /></Link>}
                        <a href="#" onClick={(e) => { e.preventDefault(); logout(); }} title="Logout">
                            <LogOut size={20} color="#ff6b6b" />
                        </a>
                    </div>
                ) : (
                    <div style={{ display: 'flex', gap: '15px' }}>
                        <Link to="/login" className="btn-outline" style={{ padding: '10px 20px' }}>Log In</Link>
                        <Link to="/register" className="btn-primary" style={{ padding: '10px 20px' }}>Sign Up</Link>
                    </div>
                )}
            </div>
        </motion.nav>
    );
};

export default Navbar;
