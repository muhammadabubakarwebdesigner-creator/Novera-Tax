import {BrowserRouter, Route, Routes} from 'react-router-dom';
import {MotionConfig} from 'motion/react';
import {Layout} from './components/Layout';
import {HomePage} from './pages/HomePage';
import {AboutPage} from './pages/AboutPage';
import {ServicesPage} from './pages/ServicesPage';
import {WhyUsPage} from './pages/WhyUsPage';
import {ContactPage} from './pages/ContactPage';
import {ServiceDetailPage} from './pages/ServiceDetailPage';
import {NotFoundPage} from './pages/NotFoundPage';
import {SERVICES} from './data/services';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/why-us" element={<WhyUsPage />} />
            <Route path="/contact" element={<ContactPage />} />

            {SERVICES.map((service) => (
              <Route
                key={service.slug}
                path={`/services/${service.slug}`}
                element={<ServiceDetailPage slug={service.slug} />}
              />
            ))}

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </MotionConfig>
  );
}
