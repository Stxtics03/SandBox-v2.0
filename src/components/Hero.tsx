import React from 'react';
import logo from '../assets/logo.png';

const Hero: React.FC = () => {
    return (
        <section id="hero" className="min-h-screen flex flex-col pt-28 border-b-4 border-black bg-[#fffbeb] relative">
            <div className="container mx-auto px-4 text-center flex-grow flex flex-col justify-center">

                <div className="mb-6 inline-block rotate-[-2deg]">
                    <span className="bg-[#FF66C4] border-4 border-black px-6 py-2 text-xl md:text-2xl font-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                        MAR 7-8, 2026
                    </span>
                </div>

                <div className="flex justify-center mb-8">
                    <img
                        src={logo}
                        alt="Sandbox Logo"
                        className="w-full max-w-sm md:max-w-lg border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:rotate-1 transition-transform duration-200"
                    />
                </div>

                <p className="text-lg md:text-2xl font-bold max-w-2xl mx-auto mb-10 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    24 Hours of Creation, Collaboration, and Chaos. <br />
                    Build the future in the Sandbox.
                </p>

                <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
                    {/* Apply with Devfolio - with cursive text and arrow */}
                    <div className="relative flex flex-col items-center">
                        {/* Cursive text + arrow above button */}
                        <div className="flex items-end gap-1 mb-1">
                            <span
                                className="text-xl md:text-2xl transform -rotate-3"
                                style={{ fontFamily: "'Caveat', cursive" }}
                            >
                                Apply with
                            </span>
                            {/* Curved arrow pointing down */}
                            <svg
                                className="w-8 h-8 transform translate-y-1"
                                viewBox="0 0 40 40"
                                fill="none"
                            >
                                <path
                                    d="M8 8 Q 30 5, 28 25"
                                    stroke="black"
                                    strokeWidth="2.5"
                                    fill="none"
                                    strokeLinecap="round"
                                />
                                <path
                                    d="M22 22 L 28 27 L 33 20"
                                    stroke="black"
                                    strokeWidth="2.5"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>

                        {/* Black Devfolio button */}
                        <a
                            href="https://org.devfolio.co/aegis-sandbox-v"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="neo-button px-6 py-3 bg-black flex items-center justify-center hover:bg-gray-800 transition-colors h-14 md:h-16"
                        >
                            <img src="/Devfolio_Logo-Black.png" alt="Devfolio" className="h-7 md:h-9 brightness-0 invert" />
                        </a>
                    </div>

                    {/* Join Discord - with cursive text and arrow */}
                    <div className="relative flex flex-col items-center">
                        {/* Cursive text + arrow above button (arrow from right to left) */}
                        <div className="flex items-end gap-1 mb-1">
                            {/* Curved arrow pointing down-left */}
                            <svg
                                className="w-8 h-8 transform translate-y-1 scale-x-[-1]"
                                viewBox="0 0 40 40"
                                fill="none"
                            >
                                <path
                                    d="M8 8 Q 30 5, 28 25"
                                    stroke="black"
                                    strokeWidth="2.5"
                                    fill="none"
                                    strokeLinecap="round"
                                />
                                <path
                                    d="M22 22 L 28 27 L 33 20"
                                    stroke="black"
                                    strokeWidth="2.5"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                            <span
                                className="text-xl md:text-2xl transform -rotate-3"
                                style={{ fontFamily: "'Caveat', cursive" }}
                            >
                                Join
                            </span>
                        </div>

                        {/* Dark Discord button with logo and text */}
                        <a
                            href="https://discord.gg/Y7W57ccR"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="neo-button px-6 py-3 bg-[#1A1A1A] flex items-center justify-center gap-2 hover:bg-[#2A2A2A] transition-colors h-14 md:h-16"
                        >
                            <img src="/discordgg.svg" alt="Discord" className="h-8 md:h-10 brightness-0 invert" />
                            <span className="text-white font-bold text-xl md:text-2xl tracking-wide normal-case">Discord.gg</span>
                        </a>
                    </div>
                </div>
            </div>

            <div className="w-full overflow-hidden border-t-4 border-black mt-16 pixel-bg-yellow">
                <div className="whitespace-nowrap py-3 animate-marquee font-black text-xl">
                    BUILD • BREAK • CREATE • SANDBOX • HACKATHON • BUILD • BREAK • CREATE • SANDBOX • HACKATHON • BUILD • BREAK • CREATE • SANDBOX • HACKATHON •
                </div>
            </div>
        </section>
    );
};

export default Hero;
