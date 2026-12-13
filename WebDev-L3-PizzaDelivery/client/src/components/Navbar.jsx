import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ChefHat,
  Clock,
  LogOut,
  Menu,
  Package,
  Phone,
  ShoppingBag,
  Star,
  UserCheck,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { STORE_INFO } from '../utils/storeBrand';

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/');
  };

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-[#B91C1C] text-white'
        : 'text-[#1F1715] hover:bg-[#FAF1E6] hover:text-[#B91C1C]'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-[#FDF8F2]/95 backdrop-blur border-b border-[#EADCD0]">
      {/* Store Info Strip */}
      <div className="bg-[#991B1B] text-[#FDF8F2] text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1 font-semibold">
              <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
              {STORE_INFO.rating} ({STORE_INFO.reviewCount})
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-amber-200" />
              {STORE_INFO.hours}
            </span>
            <span className="hidden md:inline-flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-amber-200" />
              {STORE_INFO.phone}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-[11px] font-medium">
            {STORE_INFO.serviceOptions.map((opt) => (
              <span
                key={opt}
                className="px-2 py-0.5 rounded-full bg-white/15 text-amber-50"
              >
                {opt}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 group">
          <img
            src="/logo.jpg"
            alt={`${STORE_INFO.name} logo`}
            className="w-11 h-11 rounded-xl object-cover border border-[#EADCD0] shadow-sm group-hover:scale-105 transition-transform"
          />
          <div>
            <span className="font-display font-bold text-lg sm:text-xl text-[#1F1715] block leading-tight">
              {STORE_INFO.name}
            </span>
            <span className="text-[11px] text-[#9A3412] font-medium hidden sm:block">
              Jessore Rd, North Dumdum, Kolkata
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-1">
          {!isAdmin && (
            <>
              <NavLink to="/" end className={navLinkClass}>
                Menu
              </NavLink>
              <NavLink to="/build" className={navLinkClass}>
                Build Your Pizza
              </NavLink>
              {isAuthenticated && (
                <NavLink to="/orders" className={navLinkClass}>
                  My Orders
                </NavLink>
              )}
              <NavLink to="/checkout" className={navLinkClass}>
                <span className="inline-flex items-center gap-1.5">
                  <ShoppingBag className="w-4 h-4" />
                  Cart
                  {itemCount > 0 && (
                    <span className="px-1.5 py-0.5 text-[11px] rounded-full bg-[#D97706] text-white font-bold">
                      {itemCount}
                    </span>
                  )}
                </span>
              </NavLink>
            </>
          )}

          {isAdmin && (
            <>
              <NavLink to="/admin/inventory" className={navLinkClass}>
                <span className="inline-flex items-center gap-1.5">
                  <Package className="w-4 h-4" />
                  Inventory
                </span>
              </NavLink>
              <NavLink to="/admin/orders" className={navLinkClass}>
                <span className="inline-flex items-center gap-1.5">
                  <ChefHat className="w-4 h-4" />
                  Kitchen Orders
                </span>
              </NavLink>
            </>
          )}
        </nav>

        {/* Desktop Auth Actions */}
        <div className="hidden md:flex items-center gap-2">
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#FAF1E6] border border-[#EADCD0] text-[#1F1715] inline-flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5 text-[#B91C1C]" />
                {user?.name}
                {isAdmin && (
                  <span className="text-[10px] uppercase tracking-wider bg-[#B91C1C] text-white px-1.5 py-0.5 rounded">
                    Admin
                  </span>
                )}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold text-[#B91C1C] hover:bg-[#FEE2E2] transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-3.5 py-2 rounded-lg text-sm font-semibold text-[#1F1715] hover:bg-[#FAF1E6]"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 rounded-lg text-sm font-semibold bg-[#B91C1C] text-white hover:bg-[#991B1B] shadow-sm"
              >
                Register
              </Link>
              <Link
                to="/admin/login"
                className="px-3 py-2 rounded-lg text-xs font-semibold border border-[#EADCD0] text-[#6B5B53] hover:text-[#B91C1C] hover:border-[#B91C1C]/40"
              >
                Admin
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg text-[#1F1715] hover:bg-[#FAF1E6]"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#EADCD0] bg-[#FDF8F2] px-4 py-4 space-y-2">
          {!isAdmin ? (
            <>
              <NavLink
                to="/"
                end
                className={navLinkClass}
                onClick={() => setMobileOpen(false)}
              >
                Menu
              </NavLink>
              <NavLink
                to="/build"
                className={navLinkClass}
                onClick={() => setMobileOpen(false)}
              >
                Build Your Pizza
              </NavLink>
              {isAuthenticated && (
                <NavLink
                  to="/orders"
                  className={navLinkClass}
                  onClick={() => setMobileOpen(false)}
                >
                  My Orders
                </NavLink>
              )}
              <NavLink
                to="/checkout"
                className={navLinkClass}
                onClick={() => setMobileOpen(false)}
              >
                Cart ({itemCount})
              </NavLink>
            </>
          ) : (
            <>
              <NavLink
                to="/admin/inventory"
                className={navLinkClass}
                onClick={() => setMobileOpen(false)}
              >
                Inventory Management
              </NavLink>
              <NavLink
                to="/admin/orders"
                className={navLinkClass}
                onClick={() => setMobileOpen(false)}
              >
                Kitchen Orders
              </NavLink>
            </>
          )}
          <div className="pt-2 border-t border-[#EADCD0] flex flex-wrap gap-2">
            {isAuthenticated ? (
              <button
                type="button"
                onClick={handleLogout}
                className="w-full px-4 py-2 rounded-lg bg-[#FEE2E2] text-[#B91C1C] font-semibold text-sm"
              >
                Sign Out ({user?.name})
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center px-4 py-2 rounded-lg border border-[#EADCD0] font-semibold text-sm"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center px-4 py-2 rounded-lg bg-[#B91C1C] text-white font-semibold text-sm"
                >
                  Register
                </Link>
                <Link
                  to="/admin/login"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center px-4 py-2 rounded-lg text-xs font-semibold text-[#6B5B53] border border-[#EADCD0]"
                >
                  Admin Portal Login
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
