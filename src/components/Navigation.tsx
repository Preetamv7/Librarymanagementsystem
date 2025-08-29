import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Book, 
  Users, 
  BarChart3, 
  Menu, 
  X, 
  BookOpen,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useLibrary } from '../hooks/useLibrary';
import { useSidebar } from '../hooks/useSidebar';
import './Navigation.css';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { currentUser } = useLibrary();
  const { isCollapsed, toggleSidebar } = useSidebar();

  const navigationItems = [
    { to: '/', icon: BarChart3, label: 'Dashboard' },
    { to: '/books', icon: Book, label: 'Books' },
    { to: '/users', icon: Users, label: 'Users' },
    { to: '/borrow', icon: BookOpen, label: 'Borrowing' },
  ];

  return (
    <>
      {/* Mobile menu button */}
      <button
        className="nav-mobile-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Navigation sidebar */}
      <nav className={`navigation ${isOpen ? 'navigation--open' : ''} ${isCollapsed ? 'navigation--collapsed' : ''}`}>
        <div className="navigation__header">
          <div className="navigation__logo">
            <BookOpen size={32} />
            {!isCollapsed && <span>LibraryMS</span>}
          </div>
          
          {/* Desktop collapse toggle */}
          <button
            className="navigation__collapse-toggle"
            onClick={toggleSidebar}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
        </div>

        <ul className="navigation__menu">
          {navigationItems.map(({ to, icon: Icon, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `navigation__link ${isActive ? 'navigation__link--active' : ''}`
                }
                onClick={() => setIsOpen(false)}
              >
                <Icon size={20} />
                {!isCollapsed && <span>{label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="navigation__footer">
          {currentUser && !isCollapsed && (
            <div className="navigation__user">
              <div className="navigation__user-info">
                <span className="navigation__user-name">
                  {currentUser.firstName} {currentUser.lastName}
                </span>
                <span className="navigation__user-role">
                  {currentUser.role}
                </span>
              </div>
            </div>
          )}
          
          <div className="navigation__actions">
            <button className="navigation__action-btn" title="Settings">
              <Settings size={18} />
              {!isCollapsed && <span>Settings</span>}
            </button>
            <button className="navigation__action-btn" title="Logout">
              <LogOut size={18} />
              {!isCollapsed && <span>Logout</span>}
            </button>
          </div>
        </div>
      </nav>

      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="navigation__overlay"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
