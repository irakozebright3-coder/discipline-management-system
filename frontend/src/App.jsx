import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './lib/AuthContext.jsx';
import { OrgProvider } from './hooks/useOrg.jsx';
import ProtectedRoute from './lib/ProtectedRoute.jsx';
import PlatformOwnerRoute from './lib/PlatformOwnerRoute.jsx';
import PageNotFound from './lib/PageNotFound.jsx';
import PublicNavbar from './components/PublicNavbar.jsx';
import PublicFooter from './components/PublicFooter.jsx';
import AuthLayout from './components/AuthLayout.jsx';
import Layout from './components/Layout.jsx';
import PlatformLayout from './components/PlatformLayout.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import Landing from './pages/Landing.jsx';
const TrackPage = lazy(() => import('./pages/TrackPage.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const Community = lazy(() => import('./pages/Community.jsx'));
const HelpCenter = lazy(() => import('./pages/HelpCenter.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const Faqs = lazy(() => import('./pages/Faqs.jsx'));
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx';
import ResetPassword from './pages/ResetPassword.jsx';
import Setup from './pages/Setup.jsx';
const Dashboard = lazy(() => import('./pages/Dashboard.jsx'));
const People = lazy(() => import('./pages/People.jsx'));
const StudentScoreCard = lazy(() => import('./pages/StudentScoreCard.jsx'));
const Incidents = lazy(() => import('./pages/Incidents.jsx'));
const Categories = lazy(() => import('./pages/Categories.jsx'));
const Structure = lazy(() => import('./pages/Structure.jsx'));
const History = lazy(() => import('./pages/History.jsx'));
const Reports = lazy(() => import('./pages/Reports.jsx'));
const Settings = lazy(() => import('./pages/Settings.jsx'));
const OwnerDashboard = lazy(() => import('./pages/platform/OwnerDashboard.jsx'));
const Organizations = lazy(() => import('./pages/platform/Organizations.jsx'));
const Portals = lazy(() => import('./pages/Portals.jsx'));
const PortalDetail = lazy(() => import('./pages/PortalDetail.jsx'));
const Subscribers = lazy(() => import('./pages/platform/Subscribers.jsx'));
const PlatformMessages = lazy(() => import('./pages/platform/Messages.jsx'));
const PlatformUsers = lazy(() => import('./pages/platform/Users.jsx'));
const AuditLogs = lazy(() => import('./pages/platform/AuditLogs.jsx'));
const Contributors = lazy(() => import('./pages/platform/Contributors.jsx'));
const CreatorProfileManage = lazy(() => import('./pages/platform/CreatorProfileManage.jsx'));
const HelpCenterManage = lazy(() => import('./pages/platform/HelpCenterManage.jsx'));
const SystemControl = lazy(() => import('./pages/platform/SystemControl.jsx'));

function PageLoading() {
  return <div className="flex min-h-[40vh] items-center justify-center text-sm text-muted-foreground" role="status">Loading…</div>;
}

function PublicPage({ children }) {
  return <div className="dm-public-page flex min-h-screen flex-col"><PublicNavbar /><div className="dm-public-content flex-1">{children}</div><PublicFooter /></div>;
}

export default function App() {
  return (
    <AuthProvider>
      <OrgProvider>
        <ScrollToTop />
        <Suspense fallback={<PageLoading />}>
        <Routes>
          {/* Public */}
          <Route path="/" element={<PublicPage><Landing /></PublicPage>} />
          <Route path="/about" element={<PublicPage><About /></PublicPage>} />
          <Route path="/tracks/:track" element={<PublicPage><TrackPage /></PublicPage>} />
          <Route path="/community" element={<PublicPage><Community /></PublicPage>} />
          <Route path="/help" element={<PublicPage><HelpCenter /></PublicPage>} />
          <Route path="/faqs" element={<PublicPage><Faqs /></PublicPage>} />
          <Route path="/contact" element={<PublicPage><Contact /></PublicPage>} />

          {/* Auth */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
          </Route>

          {/* App (organization-scoped) */}
          <Route path="/setup" element={<ProtectedRoute><Setup /></ProtectedRoute>} />
          <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/people" element={<People />} />
            <Route path="/people/:personId" element={<StudentScoreCard />} />
            <Route path="/portals" element={<Portals />} />
            <Route path="/portals/:unitId" element={<PortalDetail />} />
            <Route path="/incidents" element={<Incidents />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/structure" element={<Structure />} />
            <Route path="/history" element={<History />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
          </Route>

          {/* Platform owner console */}
          <Route path="/platform" element={<PlatformOwnerRoute><PlatformLayout /></PlatformOwnerRoute>}>
            <Route index element={<OwnerDashboard />} />
            <Route path="organizations" element={<Organizations />} />
            <Route path="users" element={<PlatformUsers />} />
            <Route path="subscribers" element={<Subscribers />} />
            <Route path="messages" element={<PlatformMessages />} />
            <Route path="audit-logs" element={<AuditLogs />} />
            <Route path="contributors" element={<Contributors />} />
            <Route path="creator-profile" element={<CreatorProfileManage />} />
            <Route path="help-center" element={<HelpCenterManage />} />
            <Route path="system-control" element={<SystemControl />} />
          </Route>

          <Route path="*" element={<PageNotFound />} />
        </Routes>
        </Suspense>
      </OrgProvider>
    </AuthProvider>
  );
}
