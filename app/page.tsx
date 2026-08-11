import Navbar from '@/components/navbar'
import HeroSection from '@/components/hero-section'
import AboutSection from '@/components/about-section'
import ServicesSection from '@/components/services-section'
import ProjectsSection from '@/components/projects-section'
import ToolsSection from '@/components/tools-section'
import CTASection from '@/components/cta-section'
import ExperienceSection from '@/components/experience-section'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#1D1D1B]">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <ToolsSection />
      <ExperienceSection />
      <CTASection />
      <Footer />
    </main>
  )
}
