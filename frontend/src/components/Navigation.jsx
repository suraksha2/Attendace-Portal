import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navigation() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="bg-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center space-x-4">
            <Link to="/dashboard" className="font-bold text-xl">
              Attendance Portal
            </Link>
            <div className="flex space-x-1">
              <Link
                to="/check-in-out"
                className="px-3 py-2 rounded-md hover:bg-slate-700 transition-colors"
              >
                Check In/Out
              </Link>
              <Link
                to="/timesheet"
                className="px-3 py-2 rounded-md hover:bg-slate-700 transition-colors"
              >
                Timesheet
              </Link>
              <Link
                to="/apply-leave"
                className="px-3 py-2 rounded-md hover:bg-slate-700 transition-colors"
              >
                Apply Leave
              </Link>
              {user.role === 'MANAGER' && (
                <Link
                  to="/leave-approval"
                  className="px-3 py-2 rounded-md hover:bg-slate-700 transition-colors"
                >
                  Leave Approval
                </Link>
              )}
              {user.role === 'HR' && (
                <>
                  <Link
                    to="/user-management"
                    className="px-3 py-2 rounded-md hover:bg-slate-700 transition-colors"
                  >
                    User Management
                  </Link>
                  <Link
                    to="/leave-config"
                    className="px-3 py-2 rounded-md hover:bg-slate-700 transition-colors"
                  >
                    Leave Config
                  </Link>
                </>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-slate-300">
              {user.name} ({user.role})
            </span>
            <button
              onClick={handleLogout}
              className="px-3 py-2 bg-red-600 rounded-md hover:bg-red-700 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
