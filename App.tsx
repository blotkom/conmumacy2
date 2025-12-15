import React, { useState } from 'react';
import { Header, MobileMenu, DesktopSidebar } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { ArticleCard } from './components/ArticleCard';
import { SearchModal } from './components/SearchModal';
import { Reveal } from './components/Reveal';
import { 
    TwitterIcon, GithubIcon, LinkedinIcon, YoutubeIcon, InstagramIcon, ArrowRightIcon,
    HomeIcon, ServicesIcon, ProjectsIcon, WhyUsIcon, ExpertiseIcon, AboutIcon, ContactIcon
} from './components/Icons';
import { Article } from './types';

const navLinks = [
  { label: 'Home', href: '#', icon: <HomeIcon /> },
  { label: 'Our Services', href: '#services', icon: <ServicesIcon /> },
  { label: 'Projects', href: '#projects', icon: <ProjectsIcon /> },
  { label: 'Why Choose Us?', href: '#why-us', icon: <WhyUsIcon /> },
  { label: 'Our Expertise', href: '#expertise', icon: <ExpertiseIcon /> },
  { label: 'About Us', href: '#about', icon: <AboutIcon /> },
  { label: 'Contact', href: '#contact', icon: <ContactIcon /> },
];

const projects: Article[] = [
  {
    id: '1',
    category: 'Healthcare AI',
    date: 'Recent Project',
    title: 'Autism Detection Project',
    imageUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    featured: true
  },
  {
    id: '2',
    category: 'Medical Research',
    date: 'Case Study',
    title: 'AI for Psychiatry',
    imageUrl: 'https://images.unsplash.com/photo-1617791160505-6f00504e3519?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '3',
    category: 'Hardware',
    date: 'R&D',
    title: 'AI Accelerators & Fabrication',
    imageUrl: 'https://images.unsplash.com/photo-1591453089816-0fbb971b454c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-white text-black selection:bg-black selection:text-white font-sans overflow-x-hidden">
      <Header 
        isMobileMenuOpen={isMobileMenuOpen} 
        setIsMobileMenuOpen={setIsMobileMenuOpen} 
        onSearchClick={() => setIsSearchOpen(true)}
      />
      
      <MobileMenu 
        isMobileMenuOpen={isMobileMenuOpen} 
        setIsMobileMenuOpen={setIsMobileMenuOpen} 
        navLinks={navLinks}
        onSearchClick={() => {
          setIsMobileMenuOpen(false);
          setIsSearchOpen(true);
        }}
      />
      
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      
      <div className="flex pt-16">
        <DesktopSidebar 
            navLinks={navLinks} 
            isCollapsed={isSidebarCollapsed}
            toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />
        
        {/* Main Content Area */}
        <main 
            className={`flex-1 w-full transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'opacity-50 pointer-events-none overflow-hidden h-[calc(100vh-64px)]' : ''} ${isSidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'}`}
        >
          {/* Full width container but respecting sidebar padding on desktop */}
          <div className="w-full">
            
            <HeroSection />

            <div className="max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12 pb-20 mt-12">
                
                {/* Vision Statement - High Impact */}
                <section className="mb-32">
                    <Reveal>
                        <div className="border-l-4 border-black pl-8 py-4">
                            <h3 className="text-xl font-mono uppercase tracking-widest text-gray-500 mb-4">Our Vision</h3>
                            <p className="text-3xl md:text-5xl lg:text-6xl font-medium leading-tight max-w-5xl tracking-tight">
                                To be the global leader in AI-driven solutions and education, fostering a future where technology works hand in hand with knowledge.
                            </p>
                        </div>
                    </Reveal>
                </section>

                {/* Services Section - Grid Layout */}
                <section id="services" className="mb-32">
                    <Reveal>
                         <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-black pb-8">
                            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">Our Services</h2>
                            <p className="text-right text-gray-500 max-w-md mt-6 md:mt-0 font-medium">
                                Explore Our Expertise in AI Consultancy, Hardware Design, and Educational Services
                            </p>
                        </div>
                    </Reveal>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-gray-200 border border-gray-200">
                        {[
                            {
                                title: "Consultancy Services",
                                icon: "🧠",
                                items: ["Artificial Intelligence Strategy", "AI Hardware Design Architecture", "Expert Industry Guidance"]
                            },
                            {
                                title: "Hardware Design",
                                icon: "💾",
                                items: ["AI Accelerators & Fabrication", "Communication Systems", "Robust Execution"]
                            },
                            {
                                title: "Educational Services",
                                icon: "🎓",
                                items: ["AI Training & Development", "Workshops & Programs", "Effective Deployment Assistance"]
                            }
                        ].map((service, idx) => (
                            <Reveal key={idx} delay={idx * 100}>
                                <div className="bg-white p-10 h-full hover:bg-gray-50 transition-colors group cursor-default flex flex-col justify-between">
                                    <div>
                                        <div className="text-5xl mb-8 grayscale group-hover:grayscale-0 transition-all transform group-hover:scale-110 origin-left duration-300">{service.icon}</div>
                                        <h3 className="text-3xl font-bold mb-6 tracking-tight">{service.title}</h3>
                                        <ul className="space-y-4">
                                            {service.items.map((item, i) => (
                                                <li key={i} className="flex items-start text-gray-600 group-hover:text-black transition-colors">
                                                    <span className="mr-2 text-xs mt-1.5">●</span>
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="mt-12 pt-8 border-t border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="text-sm font-bold uppercase tracking-widest border-b-2 border-black pb-1 hover:text-gray-600 hover:border-gray-600 transition-colors">Learn More</button>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </section>

                {/* Projects Section */}
                <section id="projects" className="mb-32">
                    <Reveal>
                        <div className="flex items-center justify-between mb-16">
                             <div className="flex items-center gap-6">
                                <span className="w-16 h-1.5 bg-black"></span>
                                <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Projects & Research</h2>
                             </div>
                             <button className="hidden md:flex items-center gap-2 hover:gap-4 transition-all font-medium text-lg group">
                                View Full Portfolio <span className="group-hover:translate-x-1 transition-transform"><ArrowRightIcon /></span>
                             </button>
                        </div>
                    </Reveal>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                       {/* Main Feature */}
                       <Reveal delay={100}>
                           <ArticleCard article={projects[0]} large />
                       </Reveal>
                       
                       {/* Secondary Features */}
                       <Reveal delay={200}>
                           <ArticleCard article={projects[1]} />
                       </Reveal>
                       <Reveal delay={300}>
                            <ArticleCard article={projects[2]} />
                       </Reveal>
                    </div>
                </section>

                {/* Why Choose Us - Dark Mode Section */}
                <section id="why-us" className="mb-32 py-24 bg-black text-white -mx-4 md:-mx-8 lg:-mx-12 px-4 md:px-8 lg:px-12 relative overflow-hidden">
                   {/* Abstract decoration */}
                   <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gray-800 rounded-full blur-[150px] opacity-20 pointer-events-none mix-blend-screen"></div>
                   
                   <Reveal>
                       <div className="max-w-4xl mx-auto text-center mb-20">
                           <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter">Why Choose Compumacy?</h2>
                           <p className="text-gray-400 text-xl font-light">Commitment to Excellence, Innovation, and Customer Satisfaction.</p>
                       </div>
                   </Reveal>
                   
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-7xl mx-auto">
                        <Reveal delay={100}>
                            <div className="p-10 border border-white/10 rounded-3xl hover:bg-white/5 transition-colors group">
                                <div className="text-5xl mb-8 transform group-hover:scale-110 transition-transform duration-300">💎</div>
                                <h4 className="text-2xl font-bold mb-4">Excellence & Innovation</h4>
                                <p className="text-gray-400 text-base leading-relaxed">We prioritize excellence in everything we do, striving for innovation and ensuring utmost satisfaction for our customers.</p>
                            </div>
                        </Reveal>
                        <Reveal delay={200}>
                            <div className="p-10 border border-white/10 rounded-3xl hover:bg-white/5 transition-colors group">
                                 <div className="text-5xl mb-8 transform group-hover:scale-110 transition-transform duration-300">🤝</div>
                                <h4 className="text-2xl font-bold mb-4">Value & Collaboration</h4>
                                <p className="text-gray-400 text-base leading-relaxed">We believe in the power of collaboration, maintaining transparency in our dealings, and upholding ethical practices.</p>
                            </div>
                        </Reveal>
                        <Reveal delay={300}>
                            <div className="p-10 border border-white/10 rounded-3xl hover:bg-white/5 transition-colors group">
                                 <div className="text-5xl mb-8 transform group-hover:scale-110 transition-transform duration-300">🚀</div>
                                <h4 className="text-2xl font-bold mb-4">Dedicated Partnership</h4>
                                <p className="text-gray-400 text-base leading-relaxed">Choosing Compumacy means more than selecting a service provider; it means partnering with a dedicated team committed to your success.</p>
                            </div>
                        </Reveal>
                   </div>
                </section>

                {/* About Section */}
                <section id="about" className="mb-32">
                    <Reveal>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                            <div>
                                <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-10">About Us</h2>
                                <div className="space-y-8 text-xl text-gray-600 font-light leading-relaxed">
                                    <p>
                                        Compumacy is at the forefront of transforming the landscape of learning and technological advancement. Founded in 2020, our mission is to empower organizations and individuals by unleashing the potential of Artificial Intelligence.
                                    </p>
                                    <p>
                                        Our team consists of world-class AI researchers, developers, and educators, all united by a passion for innovation. With decades of combined experience, we leverage the latest technologies to ensure success.
                                    </p>
                                </div>
                                <div className="mt-12 grid grid-cols-2 gap-8 border-t border-gray-100 pt-8">
                                    <div>
                                        <span className="block text-5xl font-bold text-black mb-2">2020</span>
                                        <span className="text-sm text-gray-500 uppercase tracking-widest font-semibold">Founded</span>
                                    </div>
                                    <div>
                                        <span className="block text-5xl font-bold text-black mb-2">100+</span>
                                        <span className="text-sm text-gray-500 uppercase tracking-widest font-semibold">Global Projects</span>
                                    </div>
                                </div>
                            </div>
                            <div className="relative group">
                                 <div className="aspect-[4/5] bg-gray-100 rounded-2xl overflow-hidden relative z-10 shadow-2xl">
                                    <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Team" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105" />
                                 </div>
                                 <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-black z-0 hidden md:block rounded-2xl"></div>
                            </div>
                        </div>
                    </Reveal>
                </section>

                 {/* Impact CTA */}
                <section className="mb-12">
                   <Reveal>
                    <div className="bg-gray-50 rounded-[2.5rem] p-8 md:p-20 text-center border border-gray-100 relative overflow-hidden">
                        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]"></div>
                        <div className="relative z-10">
                            <h2 className="text-4xl md:text-7xl font-bold mb-8 tracking-tighter">Ready to Unleash Innovation?</h2>
                            <p className="text-2xl text-gray-600 mb-10 max-w-3xl mx-auto font-light">
                                Connect with us to explore how our AI solutions can transform your organization.
                            </p>
                            <button className="bg-black text-white px-12 py-6 rounded-full text-xl font-bold hover:bg-gray-800 hover:scale-105 transition-all shadow-xl active:scale-95">
                                Contact Us Now
                            </button>
                        </div>
                    </div>
                   </Reveal>
                </section>

                {/* Footer */}
                <footer id="contact" className="mt-32 border-t border-gray-200 pt-20 pb-24">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 text-sm mb-20">
                        <div className="lg:col-span-2 pr-12">
                            <a href="#" className="text-3xl font-bold tracking-tighter block mb-8">Compumacy</a>
                            <p className="text-gray-500 mb-8 leading-relaxed max-w-xs text-base">
                                Pioneering AI solutions and education for a smarter, more efficient future.
                            </p>
                            <div className="flex gap-4">
                                <a href="#" className="p-3 bg-gray-100 rounded-full hover:bg-black hover:text-white transition-colors"><TwitterIcon /></a>
                                <a href="#" className="p-3 bg-gray-100 rounded-full hover:bg-black hover:text-white transition-colors"><GithubIcon /></a>
                                <a href="#" className="p-3 bg-gray-100 rounded-full hover:bg-black hover:text-white transition-colors"><LinkedinIcon /></a>
                            </div>
                        </div>
                        <div>
                            <h5 className="font-bold mb-8 text-black text-lg">Services</h5>
                            <ul className="space-y-5 text-gray-600 text-base">
                                <li><a href="#" className="hover:text-black transition-colors">AI Consultancy</a></li>
                                <li><a href="#" className="hover:text-black transition-colors">Hardware Design</a></li>
                                <li><a href="#" className="hover:text-black transition-colors">Educational Services</a></li>
                                <li><a href="#" className="hover:text-black transition-colors">Deployment</a></li>
                            </ul>
                        </div>
                         <div>
                            <h5 className="font-bold mb-8 text-black text-lg">Projects</h5>
                            <ul className="space-y-5 text-gray-600 text-base">
                                <li><a href="#" className="hover:text-black transition-colors">Autism Project</a></li>
                                <li><a href="#" className="hover:text-black transition-colors">AI for Psychiatry</a></li>
                                <li><a href="#" className="hover:text-black transition-colors">Communication Systems</a></li>
                            </ul>
                        </div>
                         <div>
                            <h5 className="font-bold mb-8 text-black text-lg">Company</h5>
                            <ul className="space-y-5 text-gray-600 text-base">
                                <li><a href="#" className="hover:text-black transition-colors">About Us</a></li>
                                <li><a href="#" className="hover:text-black transition-colors">Why Choose Us</a></li>
                                <li><a href="#" className="hover:text-black transition-colors">Contact</a></li>
                                <li><a href="#" className="hover:text-black transition-colors">Careers</a></li>
                            </ul>
                        </div>
                         <div className="lg:col-span-1">
                            <h5 className="font-bold mb-8 text-black text-lg">Contact</h5>
                            <p className="text-gray-600 mb-2 text-base">info@compumacy.com</p>
                            <p className="text-gray-600 text-base">+1 (555) 123-4567</p>
                         </div>
                    </div>
                    
                    <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-gray-100 text-xs text-gray-400 font-mono uppercase tracking-widest">
                        <div className="mb-6 md:mb-0">
                            <span>© 2025 Compumacy, Inc.</span>
                        </div>
                        <div className="flex gap-10">
                            <a href="#" className="hover:text-black transition-colors">Privacy</a>
                            <a href="#" className="hover:text-black transition-colors">Terms</a>
                            <a href="#" className="hover:text-black transition-colors">Cookies</a>
                        </div>
                    </div>
                </footer>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
