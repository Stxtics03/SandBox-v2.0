import React from 'react';
import { Code2, Coffee, Zap } from 'lucide-react';

const About: React.FC = () => {
    return (
        <section id="about" className="pt-20 bg-[#fffbeb]">
            <div className="container mx-auto px-4">
                <h2 className="section-title bg-[#FFDE59]">What is Sandbox?</h2>

                <div className="grid md:grid-cols-2 gap-8 md:gap-12 mt-8 md:mt-12">
                    <div className="bg-white border-4 border-black p-6 md:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                        <p className="text-xl md:text-2xl font-bold leading-relaxed">
                            Sandbox is the ultimate playground for developers, designers, and innovators.
                            We provide the sand; you build the castles.
                            Whether you're a seasoned pro or just writing your first line of code,
                            this is the space to experiment, fail fast, and build something extraordinary.
                        </p>
                    </div>

                    <div className="grid gap-6">
                        <div className="neo-box p-4 md:p-6 bg-[#5CE1E6] flex items-center gap-4">
                            <Code2 size={48} strokeWidth={2.5} />
                            <div>
                                <h3 className="text-2xl font-black uppercase">24 Hours</h3>
                                <p className="font-bold">Non-stop coding to bring ideas to life.</p>
                            </div>
                        </div>
                        <div className="neo-box p-4 md:p-6 bg-[#FF66C4] flex items-center gap-4">
                            <Zap size={48} strokeWidth={2.5} />
                            <div>
                                <h3 className="text-2xl font-black uppercase">₹50,000+ Prizes</h3>
                                <p className="font-bold">Rewards for the most innovative hacks.</p>
                            </div>
                        </div>
                        <div className="neo-box p-4 md:p-6 bg-[#FFDE59] flex items-center gap-4">
                            <Coffee size={48} strokeWidth={2.5} />
                            <div>
                                <h3 className="text-2xl font-black uppercase">Free Food</h3>
                                <p className="font-bold">Fuel for your brain throughout the event.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Blue Pixelated Banner */}
            <div className="pixel-bg-blue py-8 border-y-6 border-black mt-20"></div>
        </section>
    );
};

export default About;
