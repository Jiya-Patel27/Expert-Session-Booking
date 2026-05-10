import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ExpertDetailsPage from "./pages/ExpertDetailsPage";
import ExpertsPage from "./pages/ExpertsPage";
import MyBookingsPage from "./pages/MyBookingsPage";
import NotFoundPage from "./pages/NotFoundPage";
import BookingPage from "./pages/BookingPage";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/experts" replace />} />
        <Route path="/experts" element={<ExpertsPage />} />
        <Route path="/experts/:id" element={<ExpertDetailsPage />} />
        <Route path="/book/:expertId" element={<BookingPage />} />
        <Route path="/my-bookings" element={<MyBookingsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
