 import {  ArrowRight } from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';
interface AboutSectionProps{
    portfolioData:PortfolioData;
}
 const AboutSection = ({portfolioData}:AboutSectionProps) => {
    return (
    <section id="about" className="bg-white mb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-midnight mb-10 border-b-4 border-tahiti inline-block pb-1">
          À Propos de Moi
        </h2>
        <div className="flex flex-col md:flex-row gap-10 items-center">
          <div className="md:w-2/3">
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              {portfolioData.bio}
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              Mon approche est centrée sur la performance et l'élégance du code. Je crois que les meilleures solutions sont celles qui sont à la fois puissantes et simples à maintenir.
            </p>
            <a 
              href="#contact" 
              className="mt-6 inline-flex items-center text-midnight/75 font-semibold hover:text-midnight transition duration-300 "
            >
              Discutons de votre projet <ArrowRight className="w-4 h-4 ml-1" />
            </a>
          </div>
          <div className="md:w-1/3 flex justify-center">
            <div className="w-48 h-48 bg-white rounded-full flex items-center justify-center text-gray-500 text-sm font-semibold shadow-xl p-2 border-6 border-tahiti">
              <img src={portfolioData.picture} alt="Image de Profil" className='w-full h-full rounded-full' />
            </div>
          </div>
        </div>
      </div>
    </section>
  );}

  export default AboutSection;