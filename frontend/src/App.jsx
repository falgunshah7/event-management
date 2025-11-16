import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import CreateEventForm from "./pages/CreateEventForm";
import EventsList from "./pages/EventList";
import EventDetails from "./pages/EventDetails";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/create-event" element={<CreateEventForm />} />

        {/* Attendee Pages */}
        <Route path="/events" element={<EventsList />} />
        <Route path="/event/:id" element={<EventDetails />} />

        <Route path="*" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}
