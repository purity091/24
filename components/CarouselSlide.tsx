
import React from 'react';
import { Slide, DesignConfig } from '../types';

interface CarouselSlideProps {
  slide: Slide;
  config: DesignConfig;
}

const CarouselSlide: React.FC<CarouselSlideProps> = ({ slide, config }) => {
  const getLogoPositionStyle = () => {
    switch (config.logoPosition) {
      case 'top-left': return { top: '2rem', left: '2rem' };
      case 'top-right': return { top: '2rem', right: '2rem' };
      case 'bottom-left': return { bottom: '2rem', left: '2rem' };
      case 'bottom-right': return { bottom: '2rem', right: '2rem' };
      default: return { top: '2rem', right: '2rem' };
    }
  };

  // Determine which logo to display
  const getLogoSource = () => {
    if (config.selectedPresetLogo) {
      return `/logooo/${config.selectedPresetLogo}`;
    }
    if (config.logoUrl) {
      return config.logoUrl;
    }
    return null;
  };

  const logoSource = getLogoSource();

  return (
    <div
      className="poster-root"
      style={{
        backgroundColor: config.backgroundColor,
        color: config.textColor,
        fontFamily: "'IBM Plex Sans Arabic', sans-serif",
        '--primary': config.primaryColor,
        '--secondary': config.secondaryColor,
        '--bg': config.backgroundColor,
        '--text': config.textColor,
      } as React.CSSProperties}
    >
      {/* Dynamic CSS Injection */}
      <style>
        {`
          .poster-root { ${config.customCss} }
          .poster-headline { color: ${config.textColor} !important; }
          .poster-description { color: ${config.textColor}99 !important; }
          .poster-tag-text { color: ${config.secondaryColor} !important; }
          .poster-brand-dot { background-color: ${config.secondaryColor} !important; }
          .poster-brand-icon { border-color: ${config.secondaryColor}44 !important; }
          .poster-divider { background-color: ${config.secondaryColor} !important; }
          .poster-url-line { background: linear-gradient(90deg, transparent, ${config.secondaryColor}, transparent) !important; }
          .poster-glow { background-color: ${config.secondaryColor} !important; }
        `}
      </style>

      {/* Logo Display */}
      {logoSource && (
        <div className="poster-logo" style={getLogoPositionStyle()}>
          <img
            src={logoSource}
            alt="Logo"
            crossOrigin="anonymous"
            className="poster-logo-image"
          />
        </div>
      )}

      {/* Technical Motifs / Patterns */}
      {config.showPatterns && (
        <div className="poster-patterns">
          <div 
            className="poster-pattern-dots" 
            style={{ color: config.textColor }} 
          />
          <div 
            className="poster-pattern-corner" 
            style={{ color: config.textColor }} 
          />
          <div className="poster-pattern-letter" style={{ color: config.textColor }}>
            {slide.title.charAt(0)}
          </div>
        </div>
      )}

      {/* Header / Brand */}
      <div className="poster-header">
        <div className="poster-brand">
          {(!config.logoUrl || config.logoPosition !== 'top-left') && (
            <div className="poster-brand-top">
               <div className="poster-brand-icon">
                  <div className="poster-brand-dot" />
               </div>
               <span className="poster-brand-name">NexGen</span>
            </div>
          )}
          <span className="poster-brand-series">Tech_Series_2025</span>
        </div>
      </div>

      {/* Main Content Area - Center Aligned */}
      <div className="poster-content">
        <div className="poster-tag-badge">
           <span className="poster-tag-text">{slide.subtitle}</span>
        </div>

        <h1 className="poster-headline">
          {slide.title}
        </h1>

        <div className="poster-divider" />

        <p className="poster-description">
          {slide.description}
        </p>
      </div>

      {/* Visual Centerpiece - Responsive Image */}
      <div className="poster-image-container">
        <div className="poster-glow" />
        <img
          src={slide.imageUrl}
          alt="Technical Subject"
          crossOrigin="anonymous"
          className="poster-image"
        />
      </div>

      {/* Footer / CTA - Fixed at bottom */}
      <div className="poster-footer">
        <div className="poster-social">
           <i className="fab fa-instagram poster-social-icon"></i>
           <i className="fab fa-linkedin poster-social-icon"></i>
           <i className="fab fa-twitter poster-social-icon"></i>
        </div>
        <div className="poster-url-container">
           <span className="poster-url">{slide.website}</span>
           <div className="poster-url-line" />
        </div>
      </div>
    </div>
  );
};

export default CarouselSlide;
