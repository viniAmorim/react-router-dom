import { NavLink, type NavLinkRenderProps } from 'react-router-dom';
import { useAuth } from './auth';

export default function Navbar() {
  const auth = useAuth()
  const navLinkStyles = ({ isActive }: NavLinkRenderProps): React.CSSProperties => {
    return {
      fontWeight: isActive ? 'bold' : 'normal',
      textDecoration: isActive ? 'none' : 'underline'
    };
  };
  return (
    <nav className="fixed top-0 left-0 w-full h-16 bg-white/80 backdrop-blur-md border-b border-gray-200 flex items-center justify-between px-8 z-50">
      <span className="font-bold text-xl text-blue-600">React Route DOM</span>
      
      <div className="flex gap-6">
        <NavLink 
          to="/" 
          className={({ isActive }) => 
            `transition-colors ${isActive ? 'text-blue-600 font-semibold' : 'text-gray-600 hover:text-blue-500'}`
          }
        >
          Home
        </NavLink>
        <NavLink 
          to="/about" 
          className={({ isActive }) => 
            `transition-colors ${isActive ? 'text-blue-600 font-semibold' : 'text-gray-600 hover:text-blue-500'}`
          }
        >
          About
        </NavLink>

        <NavLink 
          to="/products" 
          className={({ isActive }) => 
            `transition-colors ${isActive ? 'text-blue-600 font-semibold' : 'text-gray-600 hover:text-blue-500'}`
          }
        >
          Products
        </NavLink>

        <NavLink 
          to="/profile" 
          className={({ isActive }) => 
            `transition-colors ${isActive ? 'text-blue-600 font-semibold' : 'text-gray-600 hover:text-blue-500'}`
          }
        >
          Profile
        </NavLink>

        <NavLink 
          to="/users" 
          className={({ isActive }) => 
            `transition-colors ${isActive ? 'text-blue-600 font-semibold' : 'text-gray-600 hover:text-blue-500'}`
          }
        >
          Users
        </NavLink>
        {!auth.user && (
        <NavLink to='/login' style={navLinkStyles}>
          Login
        </NavLink>
        )}
      </div>
    </nav>
  );
}