import React, { useEffect } from 'react';
import { MenuIcon, CloseIcon, SearchIcon, ExternalLinkIcon, ArrowLeftIcon, PanelLeftCloseIcon, PanelLeftOpenIcon } from './Icons';
import { Logo } from './Logo';

interface NavigationProps {
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (isOpen: boolean) => void;
  onSearchClick: () => void;
}

interface SidebarProps {
  navLinks: any[];
  isCollapsed: boolean;
  toggleSidebar: () => void;
}

export const Header: React.FC<NavigationProps> = ({ isMobileMenuOpen, setIsMobileMenuOpen, onSearchClick }) => {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-xl z-50 flex items-center justify-between px-4 md:px-6 transition-all duration-300 border-b border-gray-100/50 shadow-sm support-[backdrop-filter]:bg-white/60">
      <div className="flex items-center gap-4">
        {/* Mobile Menu Trigger */}
        <button 
          className="lg:hidden p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors active:scale-95"
          onClick={() => setIsMobileMenuOpen(true)}
          aria-label="Open Menu"
        >
          <MenuIcon />
        </button>

        <a href="#" className="hover:opacity-80 transition-opacity active:scale-95 duration-200">
            <Logo />
        </a>
      </div>

      <div className="flex items-center gap-3">
        {/* Search Trigger */}
        <button 
          onClick={onSearchClick}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors active:scale-95"
          aria-label="Search"
        >
          <SearchIcon />
        </button>

        {/* Desktop CTA */}
        <button className="hidden md:block bg-black text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-all shadow-md hover:shadow-lg active:scale-95 active:bg-gray-900">
          Contact Us
        </button>
      </div>
    </header>
  );
};

export const MobileMenu: React.FC<NavigationProps & { navLinks: any[] }> = ({ isMobileMenuOpen, setIsMobileMenuOpen, navLinks, onSearchClick }) => {
  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  return (
    <>
        {/* Backdrop */}
        <div 
            className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Left Drawer Menu */}
        <div className={`fixed top-0 left-0 bottom-0 w-[85%] max-w-[320px] bg-white z-[70] shadow-2xl transform transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1) flex flex-col ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
            
            {/* Drawer Header */}
            <div className="h-16 flex items-center justify-between px-4 border-b border-gray-100">
                <button 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-black transition-colors"
                >
                    <div className="p-1.5 rounded-full bg-gray-100 group-hover:bg-gray-200">
                        <ArrowLeftIcon />
                    </div>
                    Back
                </button>
                <div className="scale-75 origin-right">
                    <Logo />
                </div>
            </div>

            <div className="flex-1 overflow-y-auto py-6 px-4 no-scrollbar">
                {/* Mobile Search */}
                <button 
                    onClick={() => { setIsMobileMenuOpen(false); onSearchClick(); }}
                    className="w-full flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3.5 mb-8 text-gray-500 border border-gray-100 hover:bg-gray-100 hover:border-gray-300 transition-all group active:scale-[0.98]"
                >
                    <SearchIcon />
                    <span className="font-medium group-hover:text-black transition-colors">Search...</span>
                </button>

                {/* Navigation Links */}
                <nav className="flex flex-col space-y-2">
                    {navLinks.map((link, idx) => (
                        <a 
                            key={link.label} 
                            href={link.href} 
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="flex items-center justify-between p-3.5 rounded-xl hover:bg-gray-50 transition-colors group active:bg-gray-100 active:scale-[0.98] duration-200"
                            style={{ transitionDelay: `${idx * 50}ms` }}
                        >
                            <div className="flex items-center gap-4">
                                <span className="text-gray-400 group-hover:text-black transition-colors">{link.icon}</span>
                                <span className="text-lg font-medium text-gray-800 group-hover:text-black">{link.label}</span>
                            </div>
                            <span className="text-gray-300 group-hover:text-black transition-colors">
                                <ExternalLinkIcon />
                            </span>
                        </a>
                    ))}
                </nav>
            </div>
            
            {/* Drawer Footer */}
            <div className="p-6 border-t border-gray-100 bg-gray-50">
                 <button className="bg-black text-white w-full py-4 rounded-xl text-base font-bold shadow-lg hover:bg-gray-800 hover:scale-[1.02] active:scale-95 transition-all mb-6">
                    Contact Us
                </button>
                <div className="flex justify-center gap-6 text-xs text-gray-400 font-medium uppercase tracking-widest">
                    <a href="#" className="hover:text-black transition-colors">Privacy</a>
                    <a href="#" className="hover:text-black transition-colors">Terms</a>
                    <a href="#" className="hover:text-black transition-colors">Cookies</a>
                </div>
            </div>
        </div>
    </>
  );
};

export const DesktopSidebar: React.FC<SidebarProps> = ({ navLinks, isCollapsed, toggleSidebar }) => {
  return (
    <aside 
        className={`hidden lg:flex flex-col fixed left-0 top-16 bottom-0 bg-white z-30 border-r border-gray-100 transition-all duration-300 ease-in-out ${isCollapsed ? 'w-20' : 'w-64'}`}
    >
      <div className={`flex items-center justify-between px-6 py-6 ${isCollapsed ? 'justify-center' : ''}`}>
        {!isCollapsed && (
            <span className="text-xs font-bold uppercase tracking-widest text-gray-400 whitespace-nowrap overflow-hidden">
                Navigation
            </span>
        )}
        <button 
            onClick={toggleSidebar}
            className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-black transition-colors"
            title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
            {isCollapsed ? <PanelLeftOpenIcon /> : <PanelLeftCloseIcon />}
        </button>
      </div>

      <nav className="flex flex-col space-y-1 px-3">
        {navLinks.map((link) => (
          <a 
            key={link.label} 
            href={link.href} 
            className={`group flex items-center ${isCollapsed ? 'justify-center' : ''} text-[15px] font-medium text-gray-600 hover:text-black hover:bg-gray-50 px-3 py-3 rounded-xl transition-all relative`}
            title={isCollapsed ? link.label : undefined}
          >
            <span className={`text-gray-400 group-hover:text-black transition-colors ${isCollapsed ? '' : 'mr-3'}`}>
                {link.icon}
            </span>
            {!isCollapsed && (
                <span className="whitespace-nowrap overflow-hidden transition-opacity duration-200">
                    {link.label}
                </span>
            )}
            
            {/* Tooltip for collapsed state */}
            {isCollapsed && (
                <div className="absolute left-full ml-2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                    {link.label}
                </div>
            )}
          </a>
        ))}
      </nav>
      
      {!isCollapsed && (
          <div className="mt-auto p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-gradient-to-br from-gray-50 to-white p-5 rounded-2xl border border-gray-100 shadow-sm">
              <p className="text-[10px] font-bold text-black uppercase mb-3 tracking-widest border-b border-gray-200 pb-2">Latest Updates</p>
              <a href="#" className="block text-sm font-semibold hover:underline text-black mb-2">Autism Project →</a>
              <a href="#" className="block text-sm font-medium hover:underline text-gray-600 mb-2">New Hardware</a>
            </div>
          </div>
      )}

      {isCollapsed && (
          <div className="mt-auto p-6 flex justify-center border-t border-gray-50">
               <div className="w-2 h-2 rounded-full bg-green-500 ring-4 ring-green-100"></div>
          </div>
      )}
    </aside>
  );
};
