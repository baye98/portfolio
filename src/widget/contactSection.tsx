 import { Mail, Github, Linkedin } from 'lucide-react';
 import type  { PortfolioData } from "../types/portfolio";
 interface ContactSectionProps {
    portfolioData:PortfolioData;
 }
 const ContactSection = ({portfolioData}:ContactSectionProps) => {
    return (
    <section id="contact" className="pb-20 bg-white text-midnight">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold mb-4 border-b-4 border-tahiti inline-block pb-1">
          Contactez-Moi
        </h2>
        <p className="text-gray-600 text-lg mb-10">
          Intéressé(e) par une collaboration ? N'hésitez pas à me contacter.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-8">
          <div className="flex items-center justify-center p-4 bg-tahiti rounded-lg shadow-xl">
            <Mail className="w-6 h-6 text-midnight mr-3" />
            <a href={`mailto:${portfolioData.contact.email}`} className="text-lg text-midnight/70 hover:text-midnight transition duration-300">
              {portfolioData.contact.email}
            </a>
          </div>
          <div className="flex items-center justify-center p-4 bg-tahiti rounded-lg shadow-xl">
            <Linkedin className="w-6 h-6 text-midnight mr-3" />
            <a 
              href={portfolioData.contact.linkedinUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-lg text-midnight/70  hover:text-midnight transition duration-300"
            >
              Profil LinkedIn
            </a>
          </div>
          <div className="flex items-center justify-center p-4 bg-tahiti rounded-lg shadow-xl">
            <Github className="w-6 h-6 text-midnight mr-3" />
            <a 
              href={portfolioData.contact.githubUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-lg text-midnight/70  hover:text-midnight transition duration-300"
            >
              Mon GitHub
            </a>
          </div>
        </div>

      </div>
    </section>
  )
 }
 export default ContactSection;