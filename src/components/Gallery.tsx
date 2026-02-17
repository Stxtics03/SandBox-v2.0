import React from 'react';

const galleryImages = [
    "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334592/13/part_2/img_5045.webp",
    "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334601/13/part_2/img_5071.webp",
    "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334607/13/part_2/img_5074.webp",
    "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334612/13/part_2/img_5078.webp",
    "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334622/13/part_2/img_5098.webp",
    "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334648/13/part_2/img_5101.webp",
    "https://res.cloudinary.com/dyiohvauq/image/upload/v1769334674/13/part_2/img_5127.webp"
];

const Gallery: React.FC = () => {
    // Duplicate images for seamless infinite scroll
    const duplicatedImages = [...galleryImages, ...galleryImages];

    return (
        <section id="gallery" className="py-16 bg-[#fffbeb] overflow-hidden">
            {/* Inline keyframes for the marquee animation */}
            <style>{`
                @keyframes scroll-left {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-scroll-left {
                    animation: scroll-left 30s linear infinite;
                }
                .animate-scroll-left:hover {
                    animation-play-state: paused;
                }
            `}</style>

            {/* Section Title - Neobrutalist Style */}
            <div className="container mx-auto px-4 mb-8">
                <div className="text-center">
                    <h2 className="inline-block text-3xl md:text-5xl font-black uppercase tracking-tighter transform -rotate-1">
                        <span className="bg-[#FF66C4] px-4 md:px-6 py-2 md:py-3 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] md:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] inline-block">
                            Gallery
                        </span>
                    </h2>
                </div>
            </div>

            {/* Carousel Container with Pixelated Border */}
            <div className="relative">
                {/* Top pixel border */}
                <div className="pixel-bg-yellow py-2 border-y-4 border-black"></div>

                {/* Main carousel area */}
                <div className="bg-black py-6 border-y-4 border-black overflow-hidden">
                    <div className="animate-scroll-left flex gap-6 w-max">
                        {duplicatedImages.map((src, index) => (
                            <div
                                key={index}
                                className="flex-shrink-0 group"
                            >
                                {/* Neobrutalist Image Card */}
                                <div className="relative bg-white border-4 border-black p-2 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transform transition-all duration-300 group-hover:-translate-y-2 group-hover:-translate-x-1 group-hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
                                    {/* Pixelated corner decorations */}
                                    <div className="absolute -top-2 -left-2 w-4 h-4 bg-[#FFDE59] border-2 border-black"></div>
                                    <div className="absolute -top-2 -right-2 w-4 h-4 bg-[#5CE1E6] border-2 border-black"></div>
                                    <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-[#FF66C4] border-2 border-black"></div>
                                    <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-[#FFDE59] border-2 border-black"></div>

                                    {/* Image container */}
                                    <div className="w-64 h-44 md:w-80 md:h-56 overflow-hidden border-4 border-black relative">
                                        <img
                                            src={src}
                                            alt={`Gallery image ${(index % galleryImages.length) + 1}`}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            loading="lazy"
                                        />
                                        {/* Scanline effect overlay */}
                                        <div
                                            className="absolute inset-0 pointer-events-none opacity-20"
                                            style={{
                                                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)'
                                            }}
                                        ></div>
                                    </div>

                                    {/* Image number badge */}
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-black text-white px-3 py-1 font-black text-sm border-2 border-black">
                                        #{(index % galleryImages.length) + 1}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom pixel border */}
                <div className="pixel-bg-yellow py-2 border-y-4 border-black"></div>
            </div>

            {/* Caption Section - Enhanced Neobrutalist Style */}
            <div className="container mx-auto px-4 mt-12 mb-8">
                <div className="relative flex flex-col items-center">
                    {/* Main content card */}
                    <div className="relative bg-white border-4 border-black p-6 md:p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] max-w-2xl w-full">
                        {/* Corner decorations */}
                        <div className="absolute -top-3 -left-3 w-6 h-6 bg-[#5CE1E6] border-3 border-black"></div>
                        <div className="absolute -top-3 -right-3 w-6 h-6 bg-[#FF66C4] border-3 border-black"></div>
                        <div className="absolute -bottom-3 -left-3 w-6 h-6 bg-[#FF66C4] border-3 border-black"></div>
                        <div className="absolute -bottom-3 -right-3 w-6 h-6 bg-[#5CE1E6] border-3 border-black"></div>

                        <div className="flex flex-col md:flex-row items-center gap-6">
                            {/* Logo with overlap effect */}
                            <div className="relative -mt-16 md:-mt-0 md:-ml-20 flex-shrink-0">
                                <div className="bg-[#FFDE59] border-4 border-black p-3 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transform -rotate-3 hover:rotate-0 transition-transform">
                                    <img
                                        src="/sandbox.jpeg"
                                        alt="Sandbox"
                                        className="w-28 h-28 md:w-36 md:h-36 object-contain"
                                    />
                                </div>
                            </div>

                            {/* Text content */}
                            <div className="text-center md:text-left flex-1">
                                <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-2">
                                    <span className="bg-[#FFDE59] px-2 border-b-4 border-black">The First Edition</span>
                                </h3>
                                <p className="text-lg md:text-xl font-bold text-gray-700 mb-3">
                                    A glimpse into where it all began
                                </p>
                                <div className="inline-block bg-black text-white px-4 py-2 font-black text-sm uppercase tracking-wider">
                                    March 2025
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Gallery;
