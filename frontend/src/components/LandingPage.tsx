import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, Coffee, Wifi, Car, Dog, ArrowRight, Utensils, Wind, Clock, Monitor, Users, Tent, Music } from 'lucide-react';

export function LandingPage({ onOpenChat }: { onOpenChat: () => void }) {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const fadeIn = {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6 }
    };

    return (
        <div className="font-sans text-slate-800 bg-white">
            {/* Navigation */}
            <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-4' : 'bg-transparent py-6'}`}>
                <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                    <div className="text-2xl font-bold tracking-tighter text-emerald-900 border-2 border-emerald-900 p-1 px-3">
                        LUSH<span className="font-light">GARDEN</span>
                    </div>
                    <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide text-slate-700">
                        {['HOME', 'VILLAS', 'EVENTS', 'AMENITIES', 'CONTACT'].map((item) => (
                            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-emerald-700 transition-colors uppercase">
                                {item}
                            </a>
                        ))}
                    </div>
                    <button
                        onClick={onOpenChat}
                        className="bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-2 rounded-none text-sm font-bold tracking-widest transition-all uppercase"
                    >
                        Book Now
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <header id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=2049&auto=format&fit=crop"
                        alt="Lush Garden Resort"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40"></div>
                </div>

                <div className="relative z-10 text-center text-white max-w-5xl px-6 pt-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h2 className="text-xl md:text-2xl font-light tracking-[0.2em] mb-4 uppercase">Exceptional Hospitality</h2>
                        <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight tracking-tight">
                            Experience Hospitality <br /> Like Never Before
                        </h1>
                        <p className="text-lg md:text-xl font-light opacity-90 mb-10 max-w-2xl mx-auto leading-relaxed">
                            Where every stay is extraordinary. Enjoy the serene atmosphere, top-notch amenities, and unmatched relaxation at the finest luxury resort in Chennai ECR.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={onOpenChat}
                                className="bg-white text-emerald-900 px-8 py-4 text-sm font-bold tracking-widest hover:bg-emerald-50 transition-colors uppercase border border-white"
                            >
                                Start Your Journey
                            </button>
                            <button className="bg-transparent border border-white text-white px-8 py-4 text-sm font-bold tracking-widest hover:bg-white/10 transition-colors uppercase">
                                View Villas
                            </button>
                        </div>
                    </motion.div>
                </div>
            </header>

            {/* Intro / About Section */}
            <section className="py-24 bg-stone-50">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <motion.div {...fadeIn}>
                        <span className="text-emerald-600 font-bold tracking-widest text-xs uppercase mb-2 block">About Us</span>
                        <h2 className="text-4xl font-serif text-slate-900 mb-6">A Premium Holiday Destination</h2>
                        <div className="space-y-4 text-slate-600 leading-relaxed font-light">
                            <p>
                                Lush Garden Resort is a part of the L Square Facility Management Services, a premium player in the facilities services segment catering to prestigious clients.
                            </p>
                            <p>
                                Located in Muttukadu abutting Chennai's expensive East Coast Road, we offer a refreshing escape from routine. Our resort features swaying palm trees, sandy beaches,
                                and a serene atmosphere, blending traditional culture with modern comforts.
                            </p>
                            <p>
                                Whether for a family vacation, corporate event, or a weekend getaway, Lush Garden Resort is your perfect sanctuary.
                            </p>
                        </div>
                        <a href="#villas" className="inline-flex items-center gap-2 text-emerald-700 font-bold tracking-widest text-sm hover:gap-4 transition-all uppercase mt-8">
                            Explore Accommodations <ArrowRight className="w-4 h-4" />
                        </a>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="aspect-[4/3] overflow-hidden rounded-sm shadow-xl">
                            <img
                                src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2070&auto=format&fit=crop"
                                alt="Resort Grounds"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Amenities Grid */}
            <section id="amenities" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="text-emerald-600 font-bold tracking-widest text-xs uppercase mb-2 block">Our Facilities</span>
                        <h2 className="text-3xl font-serif text-slate-900">Top-Notch Amenities</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: Car, title: 'Free Parking', desc: 'Complimentary on-site parking for all guests.' },
                            { icon: Wifi, title: 'Central Location', desc: 'Easy access to local attractions and ECR.' },
                            { icon: Utensils, title: 'Pre-order Kitchen', desc: 'Delicious homemade meals delivered to your door.' },
                            { icon: Wind, title: 'Air Conditioned', desc: 'Stay cool with AC in every room and hall.' },
                            { icon: Coffee, title: 'Terrace Bar', desc: 'Scenic terrace bar with crafted cocktails.' },
                            { icon: Clock, title: '24/7 Front Desk', desc: 'Always available to assist with your needs.' },
                            { icon: Users, title: 'House Keeping', desc: 'Daily housekeeping for a clean, comfortable stay.' },
                            { icon: Music, title: 'Campfire & Music', desc: 'Unleash your bohemian spirit under the stars.' },
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="group p-8 border border-slate-100 hover:border-emerald-100 hover:shadow-xl hover:shadow-emerald-900/5 transition-all duration-300"
                            >
                                <feature.icon className="w-10 h-10 text-emerald-600 mb-6 group-hover:scale-110 transition-transform" />
                                <h3 className="text-lg font-bold text-slate-900 mb-3 uppercase tracking-wide">{feature.title}</h3>
                                <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Villas & Accommodation Section */}
            <section id="villas" className="py-24 bg-stone-100">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="text-emerald-600 font-bold tracking-widest text-xs uppercase mb-2 block">Accommodations</span>
                        <h2 className="text-4xl font-serif text-slate-900">Our Luxurious Villas</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {/* 3BHK / 4BHK Villa */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="group bg-white shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col"
                        >
                            <div className="aspect-video overflow-hidden relative">
                                <img
                                    src="https://images.unsplash.com/photo-1580587771525-78b9dba3b91d?q=80&w=1974&auto=format&fit=crop"
                                    alt="Complete Villa"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                            <div className="p-8 flex-1 flex flex-col">
                                <h3 className="text-2xl font-bold text-slate-900 mb-4">Complete Private Villa (3BHK / 4BHK)</h3>
                                <p className="text-slate-600 mb-6 font-light leading-relaxed flex-1">
                                    Spacious villas with 2 living halls, dining hall, private terrace, and garden.
                                    Each room features a king-size bed, wardrobe, and study table. Perfect for large families or groups.
                                    Includes 100% power backup and private parking.
                                </p>
                                <div className="flex gap-4 mb-6 text-xs text-slate-500 font-medium tracking-wide uppercase">
                                    <span className="flex items-center gap-1"><Users className="w-3 h-3" /> Up to 12 Guests</span>
                                    <span className="flex items-center gap-1"><Wifi className="w-3 h-3" /> Free Wifi</span>
                                </div>
                                <button
                                    onClick={onOpenChat}
                                    className="text-white bg-emerald-700 py-3 px-6 text-sm font-bold tracking-widest uppercase hover:bg-emerald-800 transition-colors self-start"
                                >
                                    Book Information
                                </button>
                            </div>
                        </motion.div>

                        {/* 2 Bedroom Villa */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="group bg-white shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col"
                        >
                            <div className="aspect-video overflow-hidden relative">
                                <img
                                    src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop"
                                    alt="2 Bedroom Villa"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                            <div className="p-8 flex-1 flex flex-col">
                                <h3 className="text-2xl font-bold text-slate-900 mb-4">2 Bedroom Villa</h3>
                                <p className="text-slate-600 mb-6 font-light leading-relaxed flex-1">
                                    Suitable for 5 to 6 guests, offering well-appointed rooms with stunning views and top-end amenities.
                                    Includes prompt room service, in-room beverages, and laundry services. A perfect blend of comfort and budget.
                                </p>
                                <div className="flex gap-4 mb-6 text-xs text-slate-500 font-medium tracking-wide uppercase">
                                    <span className="flex items-center gap-1"><Users className="w-3 h-3" /> 5-6 Guests</span>
                                    <span className="flex items-center gap-1"><Monitor className="w-3 h-3" /> TV</span>
                                </div>
                                <button
                                    onClick={onOpenChat}
                                    className="text-white bg-emerald-700 py-3 px-6 text-sm font-bold tracking-widest uppercase hover:bg-emerald-800 transition-colors self-start"
                                >
                                    Book Information
                                </button>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Corporate Events Section (New) */}
            <section id="events" className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row gap-12 items-center">
                        <div className="md:w-1/2">
                            <span className="text-emerald-600 font-bold tracking-widest text-xs uppercase mb-2 block">Corporate & Events</span>
                            <h2 className="text-4xl font-serif text-slate-900 mb-6">Suites for Every Occasion</h2>
                            <p className="text-slate-600 leading-relaxed font-light mb-8">
                                Lush Garden Resort is the finest destination for celebrations, team outings, and corporate events.
                                From casual family get-togethers to formal dealer meetings, we host it all with top-end catering and event planning support.
                            </p>
                            <div className="grid grid-cols-2 gap-4">
                                {[
                                    { icon: Monitor, label: 'Training Hall' },
                                    { icon: Users, label: 'Team Outings' },
                                    { icon: Tent, label: 'Camping' },
                                    { icon: Coffee, label: 'Get Togethers' },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3 p-4 bg-stone-50 rounded-lg">
                                        <item.icon className="w-5 h-5 text-emerald-600" />
                                        <span className="font-bold text-slate-700 uppercase text-xs tracking-wide">{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="md:w-1/2 grid grid-cols-2 gap-4">
                            <img src="https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop" className="rounded-lg w-full h-48 object-cover" alt="Event" />
                            <img src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2070&auto=format&fit=crop" className="rounded-lg w-full h-48 object-cover mt-8" alt="Camping" />
                        </div>
                    </div>
                </div>
            </section>



            {/* Footer */}
            <footer id="contact" className="bg-slate-900 text-white py-20 border-t border-slate-800">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
                    <div className="col-span-1 md:col-span-2">
                        <div className="text-2xl font-bold tracking-tighter text-white mb-6 p-1 px-0">
                            LUSH<span className="font-light">GARDEN</span>
                        </div>
                        <p className="text-slate-400 leading-relaxed max-w-sm font-light mb-8">
                            Lush Garden Resort is a part of the L Square Facility Management Services, a premium player in the facilities services segment catering to prestigious clients.
                        </p>
                        <div className="flex gap-4">
                            {[Instagram, Facebook, Twitter].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 bg-slate-800 flex items-center justify-center rounded-full hover:bg-emerald-600 transition-colors">
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6 tracking-wide uppercase">Contact</h4>
                        <div className="space-y-4 text-slate-400 text-sm font-light">
                            <p className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-emerald-500 shrink-0" />
                                <span>Lush Garden Resort ECR - East Coast Road, Thiruvidanthai, Chennai, Tamil Nadu - 603 112.</span>
                            </p>
                            <p className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-emerald-500 shrink-0" />
                                <span>+91 63694 24583</span>
                            </p>
                            <p className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-emerald-500 shrink-0" />
                                <span>info@lushgardenresort.in</span>
                            </p>
                            <p className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-emerald-500 shrink-0" />
                                <span>info@lushgardenresort.in</span>
                            </p>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6 tracking-wide uppercase">Quick Links</h4>
                        <ul className="space-y-3 text-slate-400 text-sm font-light">
                            {['About Us', 'Villas', 'Events', 'Contact', 'Privacy Policy'].map(link => (
                                <li key={link}>
                                    <a href="#" className="hover:text-emerald-500 transition-colors">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-slate-800 text-center text-slate-500 text-xs tracking-widest uppercase">
                    © {new Date().getFullYear()} Lush Garden Resort. All Rights Reserved.
                </div>
            </footer>
        </div>
    );
}
