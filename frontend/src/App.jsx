import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { setDarkMode } from "@redux/slices/uiSlice";

import PublicLayout from "@layouts/PublicLayout";
import AppLayout from "@layouts/AppLayout";
import PageLoader from "@components/common/PageLoader";

const Home = lazy(() => import("@pages/public/Home"));
const NotFound = lazy(() => import("@pages/public/NotFound"));
const { Features, Pricing, About, Contact, FAQ, PrivacyPolicy, TermsOfService } = {
  Features: lazy(() => import("@pages/public/PublicPages").then(m => ({ default: m.Features }))),
  Pricing: lazy(() => import("@pages/public/PublicPages").then(m => ({ default: m.Pricing }))),
  About: lazy(() => import("@pages/public/PublicPages").then(m => ({ default: m.About }))),
  Contact: lazy(() => import("@pages/public/PublicPages").then(m => ({ default: m.Contact }))),
  FAQ: lazy(() => import("@pages/public/PublicPages").then(m => ({ default: m.FAQ }))),
  PrivacyPolicy: lazy(() => import("@pages/public/PublicPages").then(m => ({ default: m.PrivacyPolicy }))),
  TermsOfService: lazy(() => import("@pages/public/PublicPages").then(m => ({ default: m.TermsOfService }))),
};

const Login = lazy(() => import("@pages/auth/Login"));
const Register = lazy(() => import("@pages/auth/Register"));
const ForgotPassword = lazy(() => import("@pages/auth/ForgotPassword"));
const ResetPassword = lazy(() => import("@pages/auth/ResetPassword"));

const Dashboard = lazy(() => import("@pages/app/Dashboard"));
const Garage = lazy(() => import("@pages/app/Garage"));
const VehicleDetail = lazy(() => import("@pages/app/VehicleDetail"));
const VehicleAdd = lazy(() => import("@pages/app/VehicleAdd"));
const VehicleEdit = lazy(() => import("@pages/app/VehicleEdit"));
const ServiceHistory = lazy(() => import("@pages/app/ServiceHistory"));
const FuelLog = lazy(() => import("@pages/app/FuelLog"));
const Expenses = lazy(() => import("@pages/app/Expenses"));
const Reminders = lazy(() => import("@pages/app/Reminders"));
const Insurance = lazy(() => import("@pages/app/Insurance"));
const Documents = lazy(() => import("@pages/app/Documents"));
const Analytics = lazy(() => import("@pages/app/Analytics"));
const Notifications = lazy(() => import("@pages/app/Notifications"));
const Profile = lazy(() => import("@pages/app/Profile"));
const Settings = lazy(() => import("@pages/app/Settings"));

const AdminDashboard = lazy(() => import("@pages/admin/AdminDashboard"));
const AdminUsers = lazy(() => import("@pages/admin/AdminUsers"));
const AdminReports = lazy(() => import("@pages/admin/AdminReports"));

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useSelector((s) => s.auth);
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}
function AdminRoute({ children }) {
  const { isAuthenticated, user } = useSelector((s) => s.auth);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (user?.role !== "admin") return <Navigate to="/dashboard" replace />;
  return children;
}
function GuestRoute({ children }) {
  const { isAuthenticated } = useSelector((s) => s.auth);
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : children;
}

export default function App() {
  const dispatch = useDispatch();
  const darkMode = useSelector((s) => s.ui.darkMode);
  useEffect(() => { dispatch(setDarkMode(darkMode)); }, [darkMode, dispatch]);

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />
        </Route>

        <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />
        <Route path="/forgot-password" element={<GuestRoute><ForgotPassword /></GuestRoute>} />
        <Route path="/reset-password/:token" element={<GuestRoute><ResetPassword /></GuestRoute>} />

        <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/garage" element={<Garage />} />
          <Route path="/garage/add" element={<VehicleAdd />} />
          <Route path="/garage/:vehicleId" element={<VehicleDetail />} />
          <Route path="/garage/:vehicleId/edit" element={<VehicleEdit />} />
          <Route path="/garage/:vehicleId/service" element={<ServiceHistory />} />
          <Route path="/garage/:vehicleId/fuel" element={<FuelLog />} />
          <Route path="/garage/:vehicleId/expenses" element={<Expenses />} />
          <Route path="/garage/:vehicleId/reminders" element={<Reminders />} />
          <Route path="/garage/:vehicleId/insurance" element={<Insurance />} />
          <Route path="/garage/:vehicleId/documents" element={<Documents />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/reminders" element={<Reminders />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

        <Route path="/admin" element={<AdminRoute><AppLayout /></AdminRoute>}>
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="reports" element={<AdminReports />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
