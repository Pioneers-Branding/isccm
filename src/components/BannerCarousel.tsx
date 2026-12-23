import React from 'react';

const BannerCarousel = () => {
  return (
    <section className="relative">
      <picture>
        {/* Mobile banner */}
        <source media="(max-width: 767px)" srcSet="/home-banner-mobile.jpeg" />
        {/* Desktop banner */}
        <img
          src="/home-banner-desktop.jpeg"
          alt="ISCCM Delhi Executive Committee"
          className="w-full h-auto block object-contain"
        />
      </picture>
    </section>
  );
};

export default BannerCarousel;
