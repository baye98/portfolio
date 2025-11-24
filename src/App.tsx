
import AboutSection from './widget/aboutSection'
import ContactSection from './widget/contactSection'
import Header from './widget/header'
import HeroSection from './widget/heroSection'
import SkillsSection from './widget/skillsSection'
import { portfolioData } from './data/portfoliodata'
import ProjectsSection from './widget/projectsSection'
function App() {
  return (
    <div className="min-h-screen font-sans bg-white">
      <Header />
      <main>
        <HeroSection portfolioData={portfolioData} />
        <AboutSection portfolioData={portfolioData} />
        <SkillsSection portfolioData={portfolioData} />
        <ProjectsSection portfolioData={portfolioData} />
        <ContactSection portfolioData={portfolioData} />
      </main>
      <footer className="bg-midnight text-center py-6 text-sm text-white">
        &copy; {new Date().getFullYear()} {portfolioData.name}. Tous droits réservés.
      </footer>
    </div>
  )
}

export default App
