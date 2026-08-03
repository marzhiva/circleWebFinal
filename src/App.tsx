import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BrowsePage from '@/pages/BrowsePage';
import ActivityDetailPage from '@/pages/ActivityDetailPage';
import PublicTeacherProfilePage from '@/pages/PublicTeacherProfilePage';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import TeacherPortalPage from '@/pages/TeacherPortalPage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-background text-on-surface">
          <Header />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<BrowsePage />} />
              <Route path="/activity/:id" element={<ActivityDetailPage />} />
              <Route path="/teacher/:id" element={<PublicTeacherProfilePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/portal" element={<TeacherPortalPage />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
