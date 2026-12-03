import { Route, Routes } from "react-router-dom";
import { RootLayout } from "@/components/layout/RootLayout";
import Home from "@/pages/Home";
import Explore from "@/pages/Explore";
import PortfolioPage from "@/pages/PortfolioPage";
import About from "@/pages/About";
import ForStudios from "@/pages/ForStudios";
import Legal from "@/pages/Legal";
import NotFound from "@/pages/NotFound";
import Login from "@/pages/auth/Login";
import Signup from "@/pages/auth/Signup";
import ForgotPassword from "@/pages/auth/ForgotPassword";
import ResetPassword from "@/pages/auth/ResetPassword";
import VerifyEmail from "@/pages/auth/VerifyEmail";
import DashboardLayout, { RequireAuth } from "@/pages/dashboard/DashboardLayout";
import Overview from "@/pages/dashboard/Overview";
import Projects from "@/pages/dashboard/Projects";
import ProjectEditor from "@/pages/dashboard/ProjectEditor";
import Profile from "@/pages/dashboard/Profile";
import Education from "@/pages/dashboard/Education";
import Account from "@/pages/dashboard/Account";
import Studio from "@/pages/Studio";

export default function App() {
  return (
    <Routes>
      {/* The Studio is its own environment: full-bleed preview, no dashboard chrome. */}
      <Route
        path="studio"
        element={
          <RequireAuth>
            <Studio />
          </RequireAuth>
        }
      />

      <Route element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="explore" element={<Explore />} />
        <Route path="portfolio/:slug" element={<PortfolioPage />} />
        <Route path="about" element={<About />} />
        <Route path="for-studios" element={<ForStudios />} />
        <Route path="privacy" element={<Legal />} />
        <Route path="terms" element={<Legal />} />

        <Route
          path="dashboard"
          element={
            <RequireAuth>
              <DashboardLayout />
            </RequireAuth>
          }
        >
          <Route index element={<Overview />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/new" element={<ProjectEditor />} />
          <Route path="projects/:id/edit" element={<ProjectEditor />} />
          <Route path="profile" element={<Profile />} />
          <Route path="education" element={<Education />} />
          <Route path="account" element={<Account />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>

      <Route element={<RootLayout hideFooter />}>
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="reset-password" element={<ResetPassword />} />
        <Route path="verify-email" element={<VerifyEmail />} />
      </Route>
    </Routes>
  );
}
