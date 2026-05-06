import { Routes, Route } from 'react-router-dom';
import Login from '../pages/Login';
import Dashboard from '../pages/Dashboard';
import CheckInOut from '../pages/CheckInOut';
import Timesheet from '../pages/Timesheet';
import ApplyLeave from '../pages/ApplyLeave';
import LeaveApproval from '../pages/LeaveApproval';
import UserManagement from '../pages/UserManagement';
import LeaveConfig from '../pages/LeaveConfig';
import ProtectedRoute from '../components/ProtectedRoute';
import Navigation from '../components/Navigation';

function Layout({ children }) {
  return (
    <>
      <Navigation />
      {children}
    </>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/check-in-out"
        element={
          <ProtectedRoute allowedRoles={['EMPLOYEE', 'MANAGER', 'HR']}>
            <Layout>
              <CheckInOut />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/timesheet"
        element={
          <ProtectedRoute allowedRoles={['EMPLOYEE', 'MANAGER', 'HR']}>
            <Layout>
              <Timesheet />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/apply-leave"
        element={
          <ProtectedRoute allowedRoles={['EMPLOYEE', 'MANAGER', 'HR']}>
            <Layout>
              <ApplyLeave />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/leave-approval"
        element={
          <ProtectedRoute allowedRoles={['MANAGER']}>
            <Layout>
              <LeaveApproval />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/user-management"
        element={
          <ProtectedRoute allowedRoles={['HR']}>
            <Layout>
              <UserManagement />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/leave-config"
        element={
          <ProtectedRoute allowedRoles={['HR']}>
            <Layout>
              <LeaveConfig />
            </Layout>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
