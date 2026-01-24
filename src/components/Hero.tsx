import React from 'react';
import { ArrowRight, Terminal } from 'lucide-react';

const Hero: React.FC = () => {
    return (
        <section id="hero" className="min-h-screen flex flex-col pt-20 border-b-4 border-black bg-[#fffbeb] relative">
            <div className="container mx-auto px-4 text-center flex-grow flex flex-col justify-center">

                <div className="mb-6 inline-block rotate-[-2deg]">
                    <span className="bg-[#FF66C4] border-4 border-black px-6 py-2 text-2xl font-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                        MAR 7-8, 2026
                    </span>
                </div>

                <div className="flex justify-center mb-10">
                    <img
                        src="/src/assets/logo.png"
                        alt="Sandbox Logo"
                        className="w-full max-w-md md:max-w-xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:rotate-1 transition-transform duration-200"
                    />
                </div>

                <p className="text-xl md:text-3xl font-bold max-w-2xl mx-auto mb-10 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    24 Hours of Creation, Collaboration, and Chaos. <br />
                    Build the future in the Sandbox.
                </p>

                <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
                    <a href="#register" className="neo-button text-2xl px-12 py-4 bg-[#5CE1E6] flex items-center gap-2">
                        Register Now <ArrowRight strokeWidth={3} />
                    </a>
                    <a href="#discord" className="neo-button text-2xl px-12 py-4 bg-white flex items-center gap-2">
                        Join Discord <Terminal strokeWidth={3} />
                    </a>
                </div>
            </div>

            <div className="w-full overflow-hidden border-t-4 border-black mt-20 pixel-bg-yellow">
                <div className="whitespace-nowrap py-4 animate-marquee font-black text-2xl">
                    BUILD • BREAK • CREATE • SANDBOX • HACKATHON • BUILD • BREAK • CREATE • SANDBOX • HACKATHON • BUILD • BREAK • CREATE • SANDBOX • HACKATHON •
                </div>
            </div>
        </section>
    );
};

export default Hero;
