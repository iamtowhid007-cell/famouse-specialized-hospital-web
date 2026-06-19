import Hero, { QuickServices, FeaturedDoctors, AboutSection, AppointmentCTA } from '../components/home/HomeSections';

export default function Home() {
  return (
    <>
      <Hero />
      <QuickServices />
      <FeaturedDoctors />
      <AboutSection />
      <AppointmentCTA />
    </>
  );
}
