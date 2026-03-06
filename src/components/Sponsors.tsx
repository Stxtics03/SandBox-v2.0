import React from 'react';
import nopalLogo from '../../nopal-cyber-logo.png';
import secpodLogo from '../../secpod-logo.png';

const sponsorGroups = [
  {
    title: 'Main Sponsors',
    tagClass: 'bg-[#b8f0f2]',
    tierClass: 'sponsor-tier-main',
    logos: [
      { src: '/DERBI.png', alt: 'DERBI' },
      { src: '/Sagar_Logo.png', alt: 'SAGAR Hospitals' },
    ],
    columns: 'grid grid-cols-1 sm:grid-cols-2',
  },
  {
    title: 'Title Sponsor',
    tagClass: 'bg-[#f7c8e8]',
    tierClass: 'sponsor-tier-title',
    logos: [{ src: '/title-sponser.png', alt: 'Hacker School' }],
    columns: 'grid grid-cols-1',
  },
  {
    title: 'Platinum Sponsor',
    tagClass: 'bg-[#dbe7f4]',
    tierClass: 'sponsor-tier-platinum',
    logos: [{ src: nopalLogo, alt: 'Nopal' }],
    columns: 'grid grid-cols-1',
  },
  {
    title: 'Gold Sponsor',
    tagClass: 'bg-[#f9edb8]',
    tierClass: 'sponsor-tier-gold',
    logos: [{ src: secpodLogo, alt: 'SecPod' }],
    columns: 'grid grid-cols-1',
  },
] as const;

const Sponsors: React.FC = () => {
  return (
    <section id="sponsors" className="border-b-4 border-black bg-[#fffbeb] py-12 md:py-16">
      <div className="container mx-auto px-4">
        <h2 className="section-title bg-[#FFDE59]">Sponsors</h2>

        <div className="mt-8 md:mt-10 space-y-8 md:space-y-10">
          {sponsorGroups.map((group, index) => (
            <div
              key={group.title}
              className={`sponsor-tier ${group.tierClass} ${index > 0 ? 'border-t-2 border-black/25' : ''}`}
            >
              <div className="flex items-center gap-4 md:gap-6 mb-5 md:mb-6">
                <h3
                  className={`sponsor-tier-tag ${group.tagClass} inline-block px-4 py-2 text-xl md:text-2xl font-black uppercase tracking-tight whitespace-nowrap`}
                >
                  {group.title}
                </h3>
                <div className="h-[2px] flex-1 bg-black/20" />
              </div>
              <div
                className={`${group.columns} gap-4 md:gap-6 ${group.logos.length === 1 ? 'max-w-3xl mx-auto' : ''}`}
              >
                {group.logos.map((logo) => (
                  <div
                    key={logo.alt}
                    className="sponsor-logo-slot flex items-center justify-center min-h-[140px] md:min-h-[190px] px-2"
                  >
                    <div className="sponsor-logo-stage">
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        className="sponsor-logo-image h-24 md:h-32 w-[310px] md:w-[460px] object-contain"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sponsors;
