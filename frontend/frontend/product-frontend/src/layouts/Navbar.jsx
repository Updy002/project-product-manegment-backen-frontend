import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Marka la dhaafiyo 50px, Navbar-ku wuxuu noqonayaa mid cad
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Products', href: '#products' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        isScrolled 
          ? 'py-4 bg-white/80 backdrop-blur-xl shadow-lg border-b border-slate-200' 
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo - Midabka ayaa isbedelaya marka la scroll-gareeyo */}
        <div className={`text-2xl font-black tracking-tighter cursor-pointer ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
          PMS<span className="text-blue-500">.</span>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={`text-sm font-semibold transition-all duration-300 relative group ${
                isScrolled ? 'text-slate-600 hover:text-blue-600' : 'text-white hover:text-blue-200'
              }`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all group-hover:w-full ${
                isScrolled ? 'bg-blue-600' : 'bg-white'
              }`}></span>
            </a>
          ))}
        </div>

        {/* Login Button */}
        <a 
          href="/login" 
          className={`px-6 py-2.5 text-sm font-bold rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg ${
            isScrolled 
              ? 'bg-slate-900 text-white hover:bg-blue-600' 
              : 'bg-white text-slate-900 hover:bg-blue-50'
          }`}
        >
          Login
        </a>
      </div>
    </motion.nav>
  );
};

export default Navbar;