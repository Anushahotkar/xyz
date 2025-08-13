

import React, { useState, useEffect, useRef } from 'react';
import "./css/LandingPage.css";
import "./css/Footer.css"
// import "./css/Header.css"

// --- SVG ICONS (PREMIUM & CONSISTENT) ---
const ArrowRightIcon = ({ className = "h-5 w-5 ml-2" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`${className} group-hover:translate-x-1 transition-transform`}>
        <line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline>
    </svg>
);
const MenuIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>;
const XIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>;
const CheckCircleIcon = ({ className = "h-6 w-6 text-orange-500 mr-3" }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>;
const PlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 transition-transform duration-300"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
const ChevronDownIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><polyline points="6 9 12 15 18 9"></polyline></svg>;

// --- CORE UI & ANIMATION COMPONENTS ---

const AnimatedSection = ({ children, className = '' }) => {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);
    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.unobserve(ref.current);
            }
        }, { threshold: 0.1 });
        if (ref.current) observer.observe(ref.current);
        return () => { if(ref.current) observer.unobserve(ref.current); };
    }, []);
    return (
        <section ref={ref} className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'} ${className}`}>
            {children}
        </section>
    );
};

const PageHeader = ({ title, subtitle, breadcrumbs }) => (
    <AnimatedSection className="bg-gray-900 text-white py-20 md:py-28 bg-cover bg-center" style={{backgroundImage: "url('https://www.transparenttextures.com/patterns/clean-gray-paper.png')"}}>
        <div className="container mx-auto px-6 text-center">
            <div className="text-gray-400 mb-4">
                {breadcrumbs.map((crumb, i) => (
                    <span key={i}>
                        {i > 0 && <span className="mx-2">/</span>}
                        <span className={i === breadcrumbs.length - 1 ? "text-white font-semibold" : ""}>{crumb}</span>
                    </span>
                ))}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{title}</h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">{subtitle}</p>
        </div>
    </AnimatedSection>
);

const CtaSection = ({setPage}) => (
    <AnimatedSection className="bg-gray-800">
        <div className="container mx-auto px-6 py-24 text-center">
            <h2 className="text-4xl font-bold text-white mb-4">Access Your Intelligence Hub</h2>
            <p className="text-gray-300 max-w-2xl mx-auto mb-10">
                Existing clients can log in to access their dashboards, analyze real-time data, and continue to shape their winning strategy.
            </p>
            <button onClick={()=>{setPage('login')}} className="role-button group bg-blue-500 text-white font-bold px-10 py-5 rounded-lg hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center mx-auto">
                Client Login <ArrowRightIcon />
            </button>
        </div>
    </AnimatedSection>
);

const Footer = ({ setPage }) => {
    const navLinks = {
        Platform: ["Predictive Analytics", "Geospatial Intelligence", "Competitor Tracking", "Ad Performance"],
        Solutions: ["Campaign Manager", "Candidate", "Data Analyst", "Field Organizer"],
        Company: ["About Us", "Contact", "Careers", "Security"],
    };

    return (
        <footer className="bg-gray-900 text-white">
            <div className="container mx-auto px-6 py-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10">
                    
                    {/* Logo & description */}
                    <div className="col-span-full lg:col-span-2">
                        <img src="https://lxn.app/lxn.png" alt="LXN Logo" className="h-10 bg-white p-1 rounded-md"/>
                        <p className="text-gray-400 mt-4 max-w-xs">
                            AI-Powered Political Intelligence for Decisive Victories, Worldwide.
                        </p>
                    </div>

                    {/* Platform */}
                    <div>
                        <h3 className="font-bold text-lg mb-4 text-blue-500">Platform</h3>
                        <nav className="flex flex-col space-y-3">
                            {navLinks.Platform.map(link => (
                                <a
                                    key={link}
                                    href="#"
                                    onClick={(e) => { e.preventDefault(); setPage('Platform'); }}
                                    className="no-underline text-gray-400 hover:text-orange-400 transition-colors"
                                >
                                    {link}
                                </a>
                            ))}
                        </nav>
                    </div>

                    {/* Solutions */}
                    <div>
                        <h3 className="font-bold text-lg mb-4 text-blue-500">Solutions</h3>
                        <nav className="flex flex-col space-y-3">
                            {navLinks.Solutions.map(link => (
                                <a
                                    key={link}
                                    href="#"
                                    onClick={(e) => { e.preventDefault(); setPage('Solutions'); }}
                                    className="no-underline text-gray-400 hover:text-orange-400 transition-colors"
                                >
                                    {link}
                                </a>
                            ))}
                        </nav>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="font-bold text-lg mb-4 text-blue-500">Company</h3>
                        <nav className="flex flex-col space-y-3">
                            {navLinks.Company.map(link => (
                                <a
                                    key={link}
                                    href="#"
                                    onClick={(e) => { e.preventDefault(); setPage('About'); }}
                                    className="no-underline text-gray-400 hover:text-orange-400 transition-colors"
                                >
                                    {link}
                                </a>
                            ))}
                        </nav>
                    </div>
                </div>

                {/* Footer bottom */}
                <div className="mt-12 border-t border-gray-800 pt-8 text-center text-gray-500">
                    <p>
                        &copy; {new Date().getFullYear()} LXN Technologies. All Rights Reserved. For demonstration purposes only.
                    </p>
                </div>
            </div>
        </footer>
    );
};


// --- PAGE COMPONENTS ---

const HomePage = ({ setPage }) => (
    <>
        {/* Hero Section */}
        <section id="home" className="relative bg-gray-50 pt-24 pb-32 overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
            <div className="container mx-auto px-6 text-center relative z-10">
                 <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-800 to-gray-800 leading-tight mb-6" style={{textShadow: '0px 2px 4px rgba(0,0,0,0.05)'}}>
                    The Intelligence Behind Modern Victories
                </h1>
                <p className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto mb-10">
                    LXN is the definitive AI-powered intelligence engine for political campaigns worldwide. We decode complexity, predict outcomes, and deliver the actionable insights you need to win.
                </p>
                <div className="flex justify-center items-center space-x-4">
                    <button onClick={() => setPage('Platform')} className="role-button group bg-orange-500 text-white font-bold px-8 py-4 rounded-lg hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center">
                        Explore The Platform <ArrowRightIcon />
                    </button>
                </div>
                <div className="mt-20 relative">
                    <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-orange-500 rounded-2xl blur-xl opacity-20"></div>
                    <img 
                        src="https://images.unsplash.com/photo-1633355444132-695d58763440?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                        alt="LXN Platform Dashboard showing global data" 
                        className="relative rounded-2xl shadow-2xl mx-auto border-8 border-white"
                        onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/1200x675/1E293B/FFFFFF?text=Intelligence+Dashboard'; }}
                    />
                </div>
            </div>
        </section>

        {/* Social Proof */}
        <AnimatedSection className="py-16 bg-white">
            <div className="container mx-auto px-6">
                <p className="text-center text-gray-500 font-semibold text-lg tracking-widest">POWERING STRATEGIC CAMPAIGNS AROUND THE GLOBE</p>
                <div className="flex flex-wrap justify-center items-center gap-x-8 md:gap-x-16 gap-y-4 mt-8 grayscale opacity-60">
                    <span className="font-bold text-2xl">Global Strategies</span>
                    <span className="font-bold text-2xl">Apex Campaigns</span>
                    <span className="font-bold text-2xl">Political Edge</span>
                    <span className="font-bold text-2xl">Veritas Analytics</span>
                    <span className="font-bold text-2xl">The War Room</span>
                </div>
            </div>
        </AnimatedSection>
        
        {/* Core Pillars Section */}
        <AnimatedSection className="py-24 bg-gray-50">
            <div className="container mx-auto px-6">
                 <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900">The Three Pillars of Victory</h2>
                    <p className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto">Our platform is built on a foundation of three core principles that deliver a decisive strategic advantage in any political arena.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
                        <h3 className="text-2xl font-bold text-blue-600 mb-3">Informed Decision-Making</h3>
                        <p className="text-gray-600">Replace guesswork and intuition with a constant stream of empirical data. Understand real-time voter sentiment, identify the issues that truly matter, and track campaign performance with granular KPIs. Every strategic choice is backed by evidence.</p>
                    </div>
                    <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
                        <h3 className="text-2xl font-bold text-orange-500 mb-3">Total Campaign Optimization</h3>
                        <p className="text-gray-600">Maximize the impact of every campaign dollar, every hour, and every message. Our platform analyzes the ROI of your ad spend, optimizes canvassing routes for field teams, and ensures your messaging resonates with target demographics for maximum efficiency.</p>
                    </div>
                    <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
                        <h3 className="text-2xl font-bold text-green-500 mb-3">Hyper-Personalized Connection</h3>
                        <p className="text-gray-600">Move beyond generic messaging. LXN enables you to understand and segment your electorate at a micro-level, allowing for personalized communication that builds genuine support, mobilizes volunteers, and drives turnout on election day.</p>
                    </div>
                </div>
            </div>
        </AnimatedSection>

        {/* Testimonials Section */}
        <AnimatedSection className="py-24 bg-blue-900 text-white bg-opacity-95 bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2672&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')"}}>
            <div className="absolute inset-0 bg-blue-900/80"></div>
            <div className="container mx-auto px-6 relative">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="text-center lg:text-left">
                        <h2 className="text-4xl md:text-5xl font-bold">Trusted by the People Who Win</h2>
                        <p className="text-lg text-blue-200 mt-4">Don't just take our word for it. Hear from the strategists and managers who leverage LXN to secure victory on the world stage.</p>
                    </div>
                    <div className="space-y-8">
                        <div className="bg-white/10 p-8 rounded-xl backdrop-blur-sm border border-white/20">
                            <p className="text-lg text-blue-100 italic">"LXN didn't just give us data; it gave us clarity. For the first time, we could anticipate moves and allocate our budget with surgical precision. It was the single biggest factor in our victory."</p>
                            <div className="flex items-center mt-6">
                                <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=2680&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Alex Chen" className="h-16 w-16 rounded-full border-2 border-orange-400 object-cover" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/100x100/cccccc/ffffff?text=Avatar'; }} />
                                <div className="ml-4">
                                    <p className="font-bold text-white">Alex Chen</p>
                                    <p className="text-blue-300">Chief Strategist, International Campaign</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AnimatedSection>
        <CtaSection setPage={setPage} />
    </>
);

const PlatformPage = ({setPage}) => {
    const features = [
        { title: "Predictive Analytics Engine", description: "Forecast outcomes with proprietary machine learning models. Move beyond reactive polling to proactive, predictive strategy by forecasting voter turnout, election results, and sentiment shifts with unparalleled accuracy.", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
        { title: "Geospatial Intelligence Hub", description: "Visualize your path to victory, district by district. Our interactive mapping tools transform complex demographic and electoral data into clear, actionable visualizations. Identify strongholds, pinpoint swing areas, and optimize resource allocation.", image: "https://images.unsplash.com/photo-1579169182497-9DC9d364a551?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
        { title: "Competitor Intelligence Matrix", description: "Anticipate and neutralize opponent strategies. Gain a 360-degree view of your competitors by monitoring their media mentions, ad campaigns, and public statements in real-time, allowing you to counter their narrative and exploit weaknesses.", image: "https://images.unsplash.com/photo-1611926653458-092a4234cfb2?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
        { title: "Financial & Ad Performance Console", description: "Achieve maximum ROI on every campaign dollar. Track budget allocation vs. spend in real-time and analyze ad performance across digital and traditional media. Understand which messages and channels are delivering results.", image: "https://images.unsplash.com/photo-1642792969935-63713559527f?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    ];
    return (
        <>
            <PageHeader title="The LXN Intelligence Platform" subtitle="An integrated ecosystem of tools designed to provide complete strategic command and control over your campaign." breadcrumbs={["Home", "Platform"]} />
            
            {features.map((feature, index) => (
                <AnimatedSection key={feature.title} className={`py-24 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                    <div className="container mx-auto px-6">
                        <div className={`grid lg:grid-cols-2 gap-16 items-center ${index % 2 !== 0 ? 'lg:grid-flow-col-dense' : ''}`}>
                            <div className={index % 2 !== 0 ? 'lg:col-start-2' : ''}>
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{feature.title}</h2>
                                <p className="text-lg text-gray-600 mb-6">{feature.description}</p>
                                <ul className="space-y-3">
                                    <li className="flex items-center text-gray-700 font-medium"><CheckCircleIcon /> Real-time Global Data Ingestion</li>
                                    <li className="flex items-center text-gray-700 font-medium"><CheckCircleIcon /> Customizable Dashboards</li>
                                    <li className="flex items-center text-gray-700 font-medium"><CheckCircleIcon /> Cross-Module Integration</li>
                                </ul>
                            </div>
                            <div className={index % 2 !== 0 ? 'lg:col-start-1' : ''}>
                                <img src={feature.image} alt={feature.title} className="rounded-xl shadow-2xl object-cover w-full h-full" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x450/cccccc/ffffff?text=Image+Not+Available'; }}/>
                            </div>
                        </div>
                    </div>
                </AnimatedSection>
            ))}
            <CtaSection setPage={setPage} />
        </>
    );
};

const SolutionsPage = ({setPage}) => {
    const roles = [
        { name: "Campaign Manager", title: "The Strategic Command Center", details: "Gain a holistic, at-a-glance overview of the campaign's health. Monitor top-level KPIs, track budget vs. spend, analyze competitor movements, and manage the entire events calendar from a single, integrated dashboard.", image: "https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?q=80&w=2647&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
        { name: "Candidate/Politician", title: "The Actionable Briefing", details: "Receive a distilled, high-level daily briefing on the most critical metrics: public sentiment, media highlights, and key talking points. Access a library of approved speeches and messaging to ensure consistency and confidence.", image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2832&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
        { name: "Data Analyst", title: "The Deep-Dive Laboratory", details: "Access a powerful workspace for advanced analytics. Monitor data pipelines, validate data integrity, track machine learning model performance, and run ad-hoc queries to uncover deep insights that drive strategy.", image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
        { name: "Field Organizer", title: "The Ground-Game Command", details: "Manage on-the-ground operations with ruthless efficiency. Utilize an interactive map to coordinate volunteers, optimize canvassing routes, and monitor Get-Out-The-Vote (GOTV) efforts in real-time on election day.", image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
        { name: "Communications Director", title: "The Narrative Control Room", details: "Control the campaign's public narrative. Leverage a real-time media monitoring feed, manage press releases from draft to distribution, and plan a cohesive social media strategy with a visual content calendar.", image: "https://images.unsplash.com/photo-1543286386-713bdd548da4?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    ];
    const [activeRole, setActiveRole] = useState(roles[0]);

    return (
        <>
            <PageHeader title="Solutions by Role" subtitle="Tailored intelligence for every member of your campaign team, ensuring seamless collaboration and unified strategic execution." breadcrumbs={["Home", "Solutions"]} />
            <AnimatedSection className="py-24 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row gap-12">
                        <div className="lg:w-1/3">
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">Select a Role</h3>
                            <div className="space-y-3">
                                {roles.map(role => (
                                    <button key={role.name} onClick={() => setActiveRole(role)} className={`w-full text-left p-4 rounded-lg transition-all duration-300 ${activeRole.name === role.name ? 'bg-blue-600 text-white shadow-lg scale-105' : 'bg-white hover:bg-gray-100 hover:shadow-md'}`}>
                                        <span className="role-button font-bold">{role.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="lg:w-2/3">
                            <div className="bg-white p-8 rounded-xl shadow-2xl">
                                <img src={activeRole.image} alt={activeRole.name} className="rounded-lg shadow-md mb-6 w-full h-80 object-cover" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/500x350/cccccc/ffffff?text=Image+Not+Available'; }} />
                                <h2 className="text-3xl font-bold text-gray-900 mb-3">{activeRole.title}</h2>
                                <p className="text-lg text-gray-600">{activeRole.details}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </AnimatedSection>
            <CtaSection setPage={setPage} />
        </>
    );
};

const IntelligencePage = ({setPage}) => {
    const sections = [
        { title: "AI & Machine Learning Core", content: "Our platform is powered by a suite of proprietary machine learning models trained on vast datasets of global electoral and demographic information. These models are constantly refined to predict outcomes, understand sentiment with cultural nuance, and identify hidden patterns that are invisible to human analysts.", icon: "🧠" },
        { title: "Global Data Pipeline & Validation", content: "We ingest and process terabytes of data from thousands of sources, including electoral rolls, census data, social media APIs, and media outlets worldwide. Our automated data validation pipeline ensures the highest level of accuracy and integrity, flagging anomalies and cleaning data before it enters our system.", icon: "⚙️" },
        { title: "Enterprise-Grade Security", content: "We understand that campaign data is your most valuable asset. Our platform is built on a secure-by-design private cloud infrastructure, featuring end-to-end encryption, multi-factor authentication, granular role-based access control (RBAC), and regular third-party security audits.", icon: "🛡️" },
        { title: "Seamless Integration", content: "LXN is designed to be the central hub of your tech stack. With a robust API and dedicated support, we integrate seamlessly with your existing tools and data sources, creating a single, unified source of truth for the entire campaign.", icon: "🔗" },
    ];
    return (
        <>
            <PageHeader title="The Intelligence Engine" subtitle="A look under the hood at the technology and security that powers the LXN platform." breadcrumbs={["Home", "Intelligence"]} />
            <AnimatedSection className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-10">
                        {sections.map(section => (
                            <div key={section.title} className="bg-gray-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                                <div className="text-5xl mb-4">{section.icon}</div>
                                <h3 className="text-2xl font-bold text-gray-800 mb-3">{section.title}</h3>
                                <p className="text-gray-600">{section.content}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </AnimatedSection>
            <CtaSection setPage={setPage} />
        </>
    );
};

const AboutPage = ({setPage}) => {
    const faqs = [
        { q: "How secure is our campaign data with LXN?", a: "Data security is our highest priority. We employ end-to-end encryption, multi-factor authentication, and operate on a secure, private cloud infrastructure compliant with the highest international standards. All data is siloed and access is strictly controlled via RBAC." },
        { q: "What is the onboarding process like?", a: "We provide a white-glove onboarding experience. A dedicated account manager and data scientist will be assigned to your campaign to oversee data integration, team training, and initial strategic setup to ensure you are operational within days." },
        { q: "Is the platform customizable?", a: "Yes. We work with high-level campaigns to develop custom models, dashboards, and integrations to meet specific strategic objectives." },
    ];
    return (
        <>
            <PageHeader title="About LXN Technologies" subtitle="Pioneering the future of political strategy worldwide through data and artificial intelligence." breadcrumbs={["Home", "About"]} />
            
            <AnimatedSection className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
                            <p className="text-lg text-gray-600">Our mission is to empower political parties and leaders across the globe with the tools and intelligence they need to run more effective, efficient, and data-driven campaigns. We believe that by replacing guesswork with evidence, we can foster a more responsive and sophisticated political landscape worldwide.</p>
                        </div>
                        <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2671&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="A diverse team collaborating in a modern office" className="rounded-xl shadow-xl" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/cccccc/ffffff?text=Image+Not+Available'; }}/>
                    </div>
                </div>
            </AnimatedSection>

            <AnimatedSection className="py-24 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Frequently Asked Questions</h2>
                    </div>
                    <div className="max-w-4xl mx-auto">
                        {faqs.map((faq, index) => (
                            <div key={index} className="bg-white p-6 rounded-lg shadow-md mb-4">
                                <h3 className="text-xl font-semibold text-gray-800 mb-2">{faq.q}</h3>
                                <p className="text-gray-600">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </AnimatedSection>
            <CtaSection setPage={setPage}/>
        </>
    );
};

// --- MAIN APP COMPONENT (ROUTER) ---

export default function LandingPage({page,setPage}) {
    // const [page, setPage] = useState('Home');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navLinks = ['Home', 'Platform', 'Solutions', 'Intelligence', 'About'];

    const renderPage = () => {
        switch (page) {
            case 'Platform': return <PlatformPage setPage={setPage} />;
            case 'Solutions': return <SolutionsPage setPage={setPage} />;
            case 'Intelligence': return <IntelligencePage setPage={setPage} />;
            case 'About': return <AboutPage setPage={setPage} />;
            case 'Home':
            default:
                return <HomePage setPage={setPage}  />;
        }
    };
    
    // Scroll to top on page change
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [page]);

    return (
        <div className="bg-white font-sans antialiased">
<header className="bg-white/90 backdrop-blur-lg sticky top-0 z-50 shadow-sm">
  <div className="container mx-auto px-6 py-4">
    <div className="flex items-center justify-between">
      {/* Logo */}
      <img
        src="https://lxn.app/lxn.png"
        alt="LXN Logo"
        className="h-10 cursor-pointer"
        onClick={() => setPage('Home')}
      />

      {/* Desktop Navigation */}
      <nav className="hidden lg:flex items-center space-x-8">
        {navLinks.map(link => (
          <a
            key={link}
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setPage(link);
              setIsMobileMenuOpen(false);
            }}
            className={`font-medium text-base transition-colors duration-300 ease-in-out
              ${page === link ? 'text-blue-600' : 'text-gray-700 hover:text-indigo-500'}
            `}
            style={{ textDecoration: 'none' }}
          >
            {link}
          </a>
        ))}
      </nav>

      {/* Login Button (Desktop) */}
      <div className="hidden lg:block">
        <button
          onClick={() => setPage('login')}
          className="bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg hover:bg-indigo-600 transition-all duration-300 shadow-md hover:shadow-lg"
        >
          Login
        </button>
      </div>

      {/* Mobile Menu Button */}
      <div className="lg:hidden">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-gray-600 focus:outline-none"
        >
          {isMobileMenuOpen ? <XIcon /> : <MenuIcon />}
        </button>
      </div>
    </div>

    {/* Mobile Menu */}
    {isMobileMenuOpen && (
      <div className="lg:hidden mt-4 bg-white rounded-lg shadow-md p-4">
        <nav className="flex flex-col space-y-3">
          {navLinks.map(link => (
            <a
              key={link}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setPage(link);
                setIsMobileMenuOpen(false);
              }}
              className={`block text-center py-2 rounded-md transition-colors duration-300 ease-in-out ${
                page === link
                  ? 'text-blue-600 font-bold'
                  : 'text-gray-700 hover:text-indigo-500'
              }`}
              style={{ textDecoration: 'none' }}
            >
              {link}
            </a>
          ))}
          <button
            onClick={() => setPage('login')}
            className="bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg hover:bg-indigo-600 transition-all duration-300 shadow-md hover:shadow-lg mt-3"
          >
            Login
          </button>
        </nav>
      </div>
    )}
  </div>
</header>


            
            <main>
                {renderPage()}
            </main>

            <Footer setPage={setPage} />
        </div>
    );
}

