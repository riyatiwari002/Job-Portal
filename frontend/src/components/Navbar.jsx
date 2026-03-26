import { Link, useNavigate, useLocation } from "react-router-dom";
import { LogOut, Briefcase, User, LayoutDashboard, Building2 } from "lucide-react";
import { getUser, logout } from "../utils/helpers";
import { ROLES } from "../utils/constants";
import NotificationBell from "./NotificationBell";

export default function Navbar({ lastMsg }) {
  const navigate = useNavigate();
  const location = useLocation();
  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  const navLink = (to, label, Icon) => (
    <Link
      to={to}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
        isActive(to)
          ? "bg-indigo-100 text-indigo-700"
          : "text-gray-600 hover:text-indigo-600 hover:bg-gray-100"
      }`}
    >
      <Icon size={15} />
      {label}
    </Link>
  );

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <Briefcase size={16} className="text-white" />
            </div>
            <span className="font-bold text-gray-900 text-lg">HireHub</span>
          </Link>

          {/* Nav Links */}
          {user && (
            <div className="flex items-center gap-1">
              {navLink("/jobs", "Jobs", Briefcase)}
              {user.role === ROLES.ADMIN && navLink("/admin", "Dashboard", LayoutDashboard)}
              {user.role === ROLES.RECRUITER && navLink("/recruiter", "Dashboard", LayoutDashboard)}
              {user.role === ROLES.SEEKER && navLink("/seeker", "Dashboard", LayoutDashboard)}
              {navLink("/companies", "Companies", Building2)}
            </div>
          )}

          {/* Right */}
          <div className="flex items-center gap-2">
            {user ? (
              <>
                <NotificationBell newMsg={lastMsg} />
                <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-xl">
                  <div className="w-6 h-6 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-full flex items-center justify-center">
                    <User size={12} className="text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">{user.name}</span>
                  <span className="text-xs bg-indigo-100 text-indigo-600 px-1.5 py-0.5 rounded-full capitalize">{user.role}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-red-500 hover:bg-red-50 rounded-lg transition-all"
                >
                  <LogOut size={15} />
                  Logout
                </button>
              </>
            ) : (
              <div className="flex gap-2">
                <Link to="/login" className="px-4 py-1.5 text-sm font-medium text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">
                  Login
                </Link>
                <Link to="/register" className="px-4 py-1.5 text-sm font-medium bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-lg hover:opacity-90 transition-all">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
