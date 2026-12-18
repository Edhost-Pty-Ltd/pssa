import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { MemberLayout } from "./components/member/MemberLayout";
import { RequireApprovedMember, RequireMember } from "./components/member/RequireMember";
import { AuthProvider } from "./context/AuthProvider";
import Landing from "./pages/public/Landing";

// Only the landing page loads up front; every other page downloads when it is opened.
const ComingSoon = lazy(() => import("./pages/ComingSoon"));
const ComponentsPreview = lazy(() => import("./pages/dev/ComponentsPreview"));
const Assessment = lazy(() => import("./pages/member/Assessment"));
const ExamPage = lazy(() => import("./pages/member/Assessment").then((m) => ({ default: m.ExamPage })));
const Renewal = lazy(() => import("./pages/member/Renewal"));
const Certificate = lazy(() => import("./pages/member/Certificate"));
const Dashboard = lazy(() => import("./pages/member/Dashboard"));
const MemberComplaints = lazy(() => import("./pages/member/MemberComplaints"));
const Profile = lazy(() => import("./pages/member/Profile"));
const SignIn = lazy(() => import("./pages/member/SignIn"));
const Tutorials = lazy(() => import("./pages/member/Tutorials"));
const Verification = lazy(() => import("./pages/member/Verification"));
const Policy = lazy(() => import("./pages/public/Policy"));
const Register = lazy(() => import("./pages/public/Register"));
const RaiseConcern = lazy(() => import("./pages/public/RaiseConcern"));
const TrackComplaint = lazy(() => import("./pages/public/TrackComplaint"));
const VerifyCertificate = lazy(() => import("./pages/public/VerifyCertificate"));
const ScreensReference = lazy(() => import("./screens-reference"));

// Routes
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/register" element={<Register />} />
          <Route path="/policies/:slug" element={<Policy />} />
          <Route path="/concern" element={<RaiseConcern />} />
          <Route path="/concern/track" element={<TrackComplaint />} />
          <Route path="/verify" element={<VerifyCertificate />} />
          <Route path="/verify/:number" element={<VerifyCertificate />} />

          <Route path="/member/sign-in" element={<SignIn />} />
          <Route path="/member" element={<RequireMember />}>
            <Route element={<MemberLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="profile" element={<Profile />} />
              <Route path="verification" element={<Verification />} />
              <Route path="tutorials" element={<Tutorials />} />
              <Route path="assessment" element={<Assessment />} />
              <Route element={<RequireApprovedMember />}>
                <Route path="certificate" element={<Certificate />} />
                <Route path="complaints" element={<MemberComplaints />} />
                <Route path="renewal" element={<Renewal />} />
                <Route path="renewal/refresher" element={<ExamPage type="refresher" />} />
              </Route>
              <Route path="*" element={<Navigate to="/member" replace />} />
            </Route>
          </Route>

          {import.meta.env.DEV && <Route path="/design/*" element={<ScreensReference />} />}
          {import.meta.env.DEV && <Route path="/dev/components" element={<ComponentsPreview />} />}
          <Route path="*" element={<ComingSoon />} />
        </Routes>
        </Suspense>
      </AuthProvider>
    </BrowserRouter>
  );
}
