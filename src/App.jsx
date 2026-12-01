import { Route, Routes, useLocation, useMatch } from "react-router";
import Navbar from "./components/Navbar";
import SignupPage from "./pages/auth/SignupPage";
import Homepage from "./pages/Homepage";
import SignInPage from "./pages/auth/SigninPage";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Profile from "./pages/profile/profile";
import Follow from "./pages/profile/Follow";

import InterestsPage from "./pages/InterestPage";
function App() {
  const { pathname } = useLocation();
  const isSignInPage = useMatch("/sign-in");
  const isSignUpPage = useMatch("/sign-up");
  const isInterestPage = useMatch("/interests");
  const showNavbar = !isSignInPage && !isSignUpPage && !isInterestPage;


  return (
    <div className={showNavbar ? "app-layout" : undefined}>
      {showNavbar && <Navbar />}
      <div key={pathname} className="app-content">
        <Routes>
          <Route path="/interests" element={<ProtectedRoute><InterestsPage /></ProtectedRoute>} />
          <Route path="/" element={<Homepage />} />
          <Route path="/sign-up" element={<SignupPage />} />
          <Route path="/sign-in" element={<SignInPage />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/profile/:profileId" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/profile/:profileId/following" element={<ProtectedRoute><Follow /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
