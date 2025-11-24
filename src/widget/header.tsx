import { Mail, Briefcase, Code, User, Menu, X, HomeIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

const navItems: NavItem[] = [
   { name: "Accueil", href: "#home", icon: HomeIcon },
  { name: "À Propos", href: "#about", icon: User },
  { name: "Compétences", href: "#skills", icon: Code }, 
  { name: "Projets", href: "#projects", icon: Briefcase },
  { name: "Contact", href: "#contact", icon: Mail },
];

 const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
 useEffect(() => {
    const sections = navItems.map((item) =>
      document.querySelector(item.href)
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      {
        threshold: 0.4,
      }
    );

    sections.forEach((sec) => sec && observer.observe(sec));

    return () => observer.disconnect();
  }, []);
  return (
 <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <a href="#home" className="text-2xl font-bold text-midnight tracking-wider hover:text-tahiti transition duration-300">
          B.I.D
        </a>
        <nav className="hidden md:flex space-x-6">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={`text-midnight flex items-center gap-1 font-medium transition duration-200 ${
                activeSection === item.href ? "text-tahiti font-bold" : "hover:text-tahiti"
              }`}    >
              <item.icon className="w-4 h-4" />
              {item.name}
            </a>
          ))}
        </nav>
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)} 
          className="md:hidden text-midnight hover:text-tahiti p-2 rounded-full transition duration-300"
         aria-label="Toggle menu"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Menu Mobile */}
      {isMenuOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-xl py-2 transform animate-scale-y-in origin-top">
          
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
             className={`block px-6 py-3 font-medium transition duration-200 ${
                  activeSection === item.href ? "text-tahiti font-bold" : "text-midnight hover:bg-tahiti hover:text-midnight"
                }`} >
              {item.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
   
 }

  export default Header;