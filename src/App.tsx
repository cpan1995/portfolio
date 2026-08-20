import { Navigate, Route, Routes } from 'react-router-dom';
import ExplorePage from './pages/ExplorePage';
import HomePage from './pages/HomePage';
import SideProjectsPage from './pages/SideProjectsPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/explore" element={<ExplorePage />} />
      <Route path="/explore/side-projects" element={<SideProjectsPage />} />
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
}
