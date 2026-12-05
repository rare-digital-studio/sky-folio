import { Route, Routes } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import {
  AboutPage,
  AppointmentPage,
  ContactPage,
  GalleryPage,
  TeamPage,
  TestimonialsPage,
  TreatmentDetailPage,
  TreatmentsPage,
} from './pages/SecondaryPages';
import { FAQPage, LegalPage, LocationPage, NotFoundPage } from './pages/UtilityPages';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/treatments" element={<TreatmentsPage />} />
      <Route path="/treatments/:slug" element={<TreatmentDetailPage />} />
      <Route path="/team" element={<TeamPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/testimonials" element={<TestimonialsPage />} />
      <Route path="/gallery" element={<GalleryPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/appointment" element={<AppointmentPage />} />
      <Route path="/faq" element={<FAQPage />} />
      <Route path="/locations" element={<LocationPage />} />
      <Route path="/terms" element={<LegalPage title="Terms & Conditions" />} />
      <Route path="/privacy" element={<LegalPage title="Privacy Policy" />} />
      <Route path="/accessibility" element={<LegalPage title="Accessibility Statement" />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
