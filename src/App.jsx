import { Route, Routes, useMatch } from "react-router";
import Navbar from "./components/Navbar";
import SignupPage from "./pages/auth/SignupPage";
import Homepage from "./pages/Homepage";
import SignInPage from "./pages/auth/SigninPage";
import Dashboard from "./pages/Dashboard";
import PostDetails from "./pages/PostDetails";
import ProtectedRoute from "./components/ProtectedRoute";
function App() {
  const isSignInPage = useMatch("/sign-in");
  const isSignUpPage = useMatch("/sign-up");
  //Returns a PathMatch object if the given pattern matches the current URL. This is useful for components that need to know "active" state, e.g. <NavLink>.
  const showNavbar = !isSignInPage && !isSignUpPage;

  return (
    <div className={showNavbar ? "app-layout" : undefined}>
      {showNavbar && <Navbar />}
      <div className="app-content">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/sign-up" element={<SignupPage />} />
          <Route path="/sign-in" element={<SignInPage />} />
           <Route path="/post/:postId" element={<ProtectedRoute><PostDetails /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
