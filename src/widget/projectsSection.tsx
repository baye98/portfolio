import { ArrowRight } from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';

interface ProjectsSectionProps {
  portfolioData: PortfolioData;
}

const ProjectsSection = ({ portfolioData }: ProjectsSectionProps) => {
  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-midnight mb-10 border-b-4 border-tahiti inline-block pb-1">
          Mes Réalisations
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {portfolioData.projects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-gray-50 p-6 rounded-xl shadow-xl border-t-8 border-midnight overflow-hidden cursor-pointer"
            >
              {/* Mockup responsive */}
              <div className="absolute right-4 bottom-4 z-0 pointer-events-none">

                {/* Mockup iPhone — mobile only */}
                <div  className="block md:hidden w-28 opacity-0 group-hover:opacity-100  translate-y-6 group-hover:translate-y-0  transition-all duration-500 ease-out "
                >
                  <div className="relative w-full h-52 bg-black rounded-3xl shadow-2xl overflow-hidden border-[6px] border-black">
                    <img
                      src={project.image}
                      className="w-full h-full"
                      alt=""
                    />
                  </div>
                  <div className="w-8 h-1 mx-auto mt-2 bg-gray-300 rounded-full"></div>
                </div>

                {/* Mockup Laptop — desktop only */}
                <div className="hidden md:block w-44 opacity-0 group-hover:opacity-100 translate-y-6 group-hover:translate-y-0 transition-all duration-500 ease-out"
                >


                  {/* Base laptop */}
                  <div className="hidden md:block w-40 opacity-0 group-hover:opacity-100 translate-y-6 group-hover:translate-y-0 transition-all duration-500 ease-out"
                  >
                    <div className="relative w-full pb-[65%] bg-black rounded-lg shadow-2xl overflow-hidden border-8 border-gray-800">
                      <img src={project.image} className="absolute inset-0 w-full h-full" />
                    </div>
                    <div className="w-full h-3 bg-gray-800 rounded-b-lg mx-auto"></div>
                  </div>
                </div>

              </div>


              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

              <div className="relative z-10 flex flex-col h-full transition-all duration-500 group-hover:translate-y-4">
                <h3 className="text-xl font-semibold text-midnight group-hover:text-white mb-3 transition-all">
                  {project.title}
                </h3>

                <p className="text-sm text-gray-700 group-hover:text-gray-100 mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="text-xs font-medium bg-tahiti text-midnight px-3 py-1 rounded-full group-hover:bg-white group-hover:text-midnight transition-all"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  className="mt-auto inline-flex items-center text-midnight font-semibold 
                    group-hover:text-white transition-all duration-300"
                >
                  Voir le Projet/Code
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
