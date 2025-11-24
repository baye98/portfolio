import type { PortfolioData } from "../types/portfolio";
import { Code } from 'lucide-react';

interface SkillsSectionProps {
  portfolioData: PortfolioData
}
const SkillsSection = ({ portfolioData }: SkillsSectionProps) => {
  return (
    <section id="skills" className=" bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-midnight mb-10 border-b-4 border-tahiti inline-block pb-1">
          Compétences Techniques
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {portfolioData.skills.map((skill, index) => (
            <div
              key={index}
              className="group  bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 border-t-4 border-midnight/80 opacity-0 animate-fade-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >

              <h3 className="text-xl font-semibold text-gray-800 mb-2 flex items-center gap-2">
                <Code className="w-5 h-5 text-indigo-600 transition-transform duration-300 group-hover:rotate-12" />

                {skill.name}
              </h3>
              <p className="text-gray-600">{skill.level}</p>
              {/* Vous pouvez ajouter une barre de progression si vous le souhaitez */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;