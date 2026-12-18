import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TreatmentsSection } from './components/TreatmentsSection';
import { DoctorApproachSection } from './components/DoctorApproachSection';
import { ReviewsSection } from './components/ReviewsSection';
import { BookingAndVisitSection } from './components/BookingAndVisitSection';
import { Footer } from './components/Footer';

export function App() {
  const [selectedTreatment, setSelectedTreatment] = useState('Dental Implants');

  return (
    <div className="min-h-screen bg-[#F8FEFF] text-[#0F2933]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#0E7490] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <TreatmentsSection onSelectTreatmentForBooking={setSelectedTreatment} />
        <DoctorApproachSection />
        <ReviewsSection />
        <BookingAndVisitSection preselectedTreatment={selectedTreatment} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
