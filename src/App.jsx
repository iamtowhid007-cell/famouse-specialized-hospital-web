import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { ToastProvider } from './context/ToastContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Doctors from './pages/Doctors';
import Services from './pages/Services';
import Appointment from './pages/Appointment';
import Serial from './pages/Serial';
import Reports from './pages/Reports';
import Contact from './pages/Contact';

export default function App() {
  return (
    <LanguageProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="doctors" element={<Doctors />} />
              <Route path="services" element={<Services />} />
              <Route path="appointment" element={<Appointment />} />
              <Route path="serial" element={<Serial />} />
              <Route path="reports" element={<Reports />} />
              <Route path="contact" element={<Contact />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </LanguageProvider>
  );
}
