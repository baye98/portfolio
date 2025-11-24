import { ArrowRight, Linkedin } from 'lucide-react';
import type { PortfolioData } from "../types/portfolio"; '../types/portfolio';
import { TypeAnimation } from 'react-type-animation';
interface HeroSectionprops {
  portfolioData: PortfolioData;
}
const HeroSection = ({ portfolioData }: HeroSectionprops) => {
  return (
    <section id="home" className="pt-32 mb-20 bg-white flex items-center justify-center min-h-screen-minus-header">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-lg text-gray-600 font-semibold mb-2">Bonjour, je suis</p>
        <h1 className="text-2xl sm:text-6xl font-extrabold text-midnight leading-tight mb-4 animate-blink">
          {portfolioData.name}
        </h1>
        <p className="sm:text-2xl text-xl font-light text-gray-600 mb-8">
          <TypeAnimation
            sequence={portfolioData.title.flatMap(title => [title, 1500])}
            wrapper="span"
            speed={30}
            repeat={Infinity}
          />
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <a
            href="#projects"
            className="bg-midnight text-white font-semibold py-3 px-8 rounded-lg shadow-lg transform hover:scale-105 transition duration-300 flex items-center gap-2"
          >
            Voir les Projets <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href={portfolioData.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 text-midnight border-midnight  hover:bg-indigo-50 font-semibold py-3 px-8 rounded-lg transform hover:scale-105 transition duration-300 flex items-center gap-2"
          >
            <Linkedin className="w-5 h-5" />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );

}

export default HeroSection;