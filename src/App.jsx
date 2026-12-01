import { Route, Routes, useLocation, useMatch } from "react-router";
import Navbar from "./components/Navbar";
import SignupPage from "./pages/auth/SignupPage";
import Homepage from "./pages/Homepage";
import SignInPage from "./pages/auth/SigninPage";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import PostDetails from "./pages/PostDetails";
import ProtectedRoute from "./components/ProtectedRoute";
import Profile from "./pages/profile/profile";
import Follow from "./pages/profile/Follow";
import Followers from "./pages/profile/Followers";

import InterestsPage from "./pages/InterestPage";
function App() {
  const { pathname } = useLocation();
  const isSignInPage = useMatch("/sign-in");
  const isSignUpPage = useMatch("/sign-up");
  const isInterestPage = useMatch("/interests");
  //Returns a PathMatch object if the given pattern matches the current URL. This is useful for components that need to know "active" state, e.g. <NavLink>.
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
          <Route path="/profile/:profileId/followers" element={<ProtectedRoute><Followers /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
          <Route path="/post/:postId" element={<ProtectedRoute><PostDetails /></ProtectedRoute>} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
