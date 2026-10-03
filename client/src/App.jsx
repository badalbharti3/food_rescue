import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import { AuthProvider } from './context/AuthContext';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './components/layout/DashboardLayout';

const Landing = lazy(() => import('./pages/Landing'));
const Login = lazy(() => import('./pages/Login'));
const RegisterChoice = lazy(() => import('./pages/RegisterChoice'));
const RegisterDonor = lazy(() => import('./pages/RegisterDonor'));
const RegisterReceiver = lazy(() => import('./pages/RegisterReceiver'));

const DonorOverview = lazy(() => import('./pages/donor/Overview'));
const CreateListing = lazy(() => import('./pages/donor/CreateListing'));
const MyListings = lazy(() => import('./pages/donor/MyListings'));
const NgoRequests = lazy(() => import('./pages/donor/NgoRequests'));
const ActiveAllocations = lazy(() => import('./pages/donor/ActiveAllocations'));
const DonorPickups = lazy(() => import('./pages/donor/PickupSchedule'));

const ReceiverOverview = lazy(() => import('./pages/receiver/Overview'));
const NearbyFood = lazy(() => import('./pages/receiver/NearbyFood'));
const MyRequests = lazy(() => import('./pages/receiver/MyRequests'));
const ApprovedAllocations = lazy(() => import('./pages/receiver/ApprovedAllocations'));
const ReceiverPickups = lazy(() => import('./pages/receiver/PickupSchedule'));

const AdminOverview = lazy(() => import('./pages/admin/Overview'));
const Verifications = lazy(() => import('./pages/admin/Verifications'));

function D({ children }) { return <DashboardLayout>{children}</DashboardLayout>; }
function Fallback() { return <div className="flex items-center justify-center min-h-[40vh]"><div className="w-8 h-8 border-4 border-[#245C45] border-t-transparent rounded-full animate-spin" /></div>; }

export default function App() {
  return (
    <AuthProvider>
      <Toaster position="top-right" />
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Suspense fallback={<Fallback />}>
          <Routes>
            <Route path="/" element={<><Navbar /><Landing /><Footer /></>} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<RegisterChoice />} />
            <Route path="/register/donor" element={<RegisterDonor />} />
            <Route path="/register/receiver" element={<RegisterReceiver />} />

            <Route element={<ProtectedRoute roles={['donor']} />}>
              <Route path="/donor" element={<D><DonorOverview /></D>} />
              <Route path="/donor/create" element={<D><CreateListing /></D>} />
              <Route path="/donor/listings" element={<D><MyListings /></D>} />
              <Route path="/donor/requests" element={<D><NgoRequests /></D>} />
              <Route path="/donor/allocations" element={<D><ActiveAllocations /></D>} />
              <Route path="/donor/pickups" element={<D><DonorPickups /></D>} />
            </Route>

            <Route element={<ProtectedRoute roles={['receiver']} />}>
              <Route path="/receiver" element={<D><ReceiverOverview /></D>} />
              <Route path="/receiver/nearby" element={<D><NearbyFood /></D>} />
              <Route path="/receiver/requests" element={<D><MyRequests /></D>} />
              <Route path="/receiver/allocations" element={<D><ApprovedAllocations /></D>} />
              <Route path="/receiver/pickups" element={<D><ReceiverPickups /></D>} />
            </Route>

            <Route element={<ProtectedRoute roles={['admin']} />}>
              <Route path="/admin" element={<D><AdminOverview /></D>} />
              <Route path="/admin/verifications" element={<D><Verifications /></D>} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
}
