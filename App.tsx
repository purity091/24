import React, { useState, useRef, useCallback } from 'react';
import { Slide, AppState, TabType, LogoPosition, ColorTheme } from './types';
import { generateCarouselContent } from './services/geminiService';
import CarouselSlide from './components/CarouselSlide';
import * as htmlToImage from 'html-to-image';
import './styles.css';

const PROFESSIONAL_THEMES: ColorTheme[] = [
  { id: 'investor', name: 'كحلي المستثمر', primary: '#0f172a', secondary: '#0ea5e9', background: '#020617', text: '#f8fafc' },
  { id: 'china-red', name: 'الأحمر الصيني', primary: '#7f1d1d', secondary: '#ef4444', background: '#450a0a', text: '#fef2f2' },
  { id: 'innovation-cyan', name: 'سيان الابتكار', primary: '#164e63', secondary: '#22d3ee', background: '#083344', text: '#ecfeff' },
  { id: 'fuchsia-analysis', name: 'فوشيا التحليل', primary: '#701a75', secondary: '#d946ef', background: '#4a044e', text: '#fdf4ff' },
  { id: 'orange-flow', name: 'برتقالي الحركة', primary: '#7c2d12', secondary: '#f97316', background: '#431407', text: '#fff7ed' },
  { id: 'lime-growth', name: 'لايم النمو', primary: '#365314', secondary: '#84cc16', background: '#1a2e05', text: '#f7fee7' },
  { id: 'purple-depth', name: 'بنفسجي العمق', primary: '#581c87', secondary: '#a855f7', background: '#2e1065', text: '#faf5ff' },
  { id: 'dark-mode', name: 'الوضع الداكن', primary: '#111827', secondary: '#10b981', background: '#000000', text: '#ffffff' },
];

const DEFAULT_SLIDES: Slide[] = [
  {
    id: '1',
    title: 'مستقبل الذكاء الاصطناعي',
    subtitle: 'إصدار محدود 2025',
    description: 'نحن نبني الجيل القادم من الأدوات الرقمية التي تفهم احتياجاتك قبل أن تنطق بها. دقة لا تضاهى وأداء فائق.',
    price: '$299',
    originalPrice: '$450',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    website: 'NEXGEN.AI/FUTURE'
  }
];

const SNIPPETS = [
  { name: '✨ توهج نيوني', css: '.poster-headline { text-shadow: 0 0 10px var(--secondary), 0 0 20px var(--secondary); }\n.poster-root { border: 2px solid var(--secondary); }' },
  { name: '🖼️ زجاجي فائق', css: '.poster-content { background: rgba(0,0,0,0.4); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.1); padding: 2rem; border-radius: 4px; }' },
  { name: '🖋️ خط مفرغ', css: '.poster-headline { -webkit-text-stroke: 1.5px currentColor; color: transparent !important; text-shadow: none; }' },
  { name: '🌑 أسود مطفي', css: '.poster-root { background: radial-gradient(circle at center, #1a1a1a 0%, #000 100%) !important; }' },
];

const App: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const slideImageInputRef = useRef<HTMLInputElement>(null);
  const posterRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  const [state, setState] = useState<AppState>({
    slides: DEFAULT_SLIDES,
    currentSlideIndex: 0,
    config: {
      primaryColor: '#0f172a',
      secondaryColor: '#0ea5e9',
      backgroundColor: '#020617',
      textColor: '#f8fafc',
      showPatterns: true,
      customCss: '',
      logoUrl: undefined,
      logoPosition: 'top-left',
      brandName: 'منصة المستثمر'
    },
    isGenerating: false,
    topic: '',
    activeTab: 'design'
  });

  const applyTheme = (theme: ColorTheme) => {
    setState(prev => ({
      ...prev,
      config: {
        ...prev.config,
        primaryColor: theme.primary,
        secondaryColor: theme.secondary,
        backgroundColor: theme.background,
        textColor: theme.text
      }
    }));
  };

  const handleGenerate = async () => {
    if (!state.topic.trim()) return;
    setState(prev => ({ ...prev, isGenerating: true }));
    const content = await generateCarouselContent(state.topic);
    if (content && Array.isArray(content)) {
      const newSlides: Slide[] = content.map((item: any, idx: number) => ({
        id: Math.random().toString(36).substr(2, 9),
        title: item.title,
        subtitle: item.subtitle,
        description: item.description,
        price: item.price,
        originalPrice: item.originalPrice,
        website: item.website?.toUpperCase() || 'CORE.SYSTEM/ACCESS',
        imageUrl: `https://images.unsplash.com/photo-${1670000000000 + idx}?auto=format&fit=crop&q=80&w=800`
      }));
      setState(prev => ({ ...prev, slides: newSlides, currentSlideIndex: 0, isGenerating: false, activeTab: 'text' }));
    } else {
      setState(prev => ({ ...prev, isGenerating: false }));
    }
  };

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setState(prev => ({ ...prev, config: { ...prev.config, logoUrl: reader.result as string } }));
      reader.readAsDataURL(file);
    }
  };

  const handleSlideImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateCurrentSlide({ imageUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const updateCurrentSlide = (updates: Partial<Slide>) => {
    const newSlides = [...state.slides];
    newSlides[state.currentSlideIndex] = { ...newSlides[state.currentSlideIndex], ...updates };
    setState(prev => ({ ...prev, slides: newSlides }));
  };

  const handleExport = useCallback(async () => {
    if (posterRef.current === null) return;
    setIsExporting(true);

    try {
      const dataUrl = await htmlToImage.toPng(posterRef.current, {
        quality: 1,
        pixelRatio: 3,
      });

      const link = document.createElement('a');
      link.download = `carousel-slide-${state.currentSlideIndex + 1}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Error exporting image:', err);
      alert('حدث خطأ أثناء حفظ الصورة، يرجى المحاولة مرة أخرى.');
    } finally {
      setIsExporting(false);
    }
  }, [state.currentSlideIndex]);

  return (
    <div className="app-container">
      {/* Sidebar Editor */}
      <aside className="sidebar-editor">

        {/* Brand Header */}
        <div className="brand-header">
           <div className="brand-title">
              <div className="brand-indicator" />
              <h1 className="brand-name">Carousel Studio <span className="brand-accent">Pro</span></h1>
           </div>
           <div className="brand-version">v4.4.0_READY</div>
        </div>

        {/* Tab Navigation */}
        <div className="tab-navigation">
          {[
            { id: 'customize', label: 'تخصيص', icon: 'fa-wand-magic-sparkles' },
            { id: 'design', label: 'المظهر', icon: 'fa-palette' },
            { id: 'text', label: 'المحتوى', icon: 'fa-font' },
            { id: 'ai', label: 'ذكاء', icon: 'fa-brain' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setState(prev => ({ ...prev, activeTab: tab.id as TabType }))}
              className={`tab-button ${state.activeTab === tab.id ? 'tab-button-active' : 'tab-button-inactive'}`}
            >
              <i className={`fas ${tab.icon} tab-icon`}></i>
              <span className="tab-label">{tab.label}</span>
              {state.activeTab === tab.id && <div className="tab-indicator" />}
            </button>
          ))}
        </div>

        <div className="content-scroll studio-grid">

          {state.activeTab === 'design' && (
             <section className="animate-in fade-in">
                <div>
                  <h3 className="section-title">الثيمات الجاهزة</h3>
                  <div className="theme-grid">
                    {PROFESSIONAL_THEMES.map(theme => (
                      <button
                        key={theme.id}
                        onClick={() => applyTheme(theme)}
                        className={`theme-card ${state.config.backgroundColor === theme.background ? 'theme-card-active' : ''}`}
                      >
                        <div className="theme-colors">
                          <div className="theme-color-dot" style={{ backgroundColor: theme.secondary }} />
                          <div className="theme-color-dot" style={{ backgroundColor: theme.primary }} />
                          <span className="theme-name">{theme.name}</span>
                        </div>
                        <div className="theme-preview-bar">
                           <div className="theme-preview-fill" style={{ backgroundColor: theme.secondary }} />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="section-title">تخصيص الألوان</h3>
                  <div className="color-picker-grid">
                    {[
                      { label: 'الأساسي', key: 'primaryColor' },
                      { label: 'الثانوي', key: 'secondaryColor' },
                      { label: 'النصوص', key: 'textColor' },
                      { label: 'الخلفية', key: 'backgroundColor' }
                    ].map(picker => (
                      <div key={picker.key} className="color-picker-item">
                         <span className="color-picker-label">{picker.label}</span>
                         <div className="color-picker-wrapper">
                            <input 
                              type="color" 
                              value={(state.config as any)[picker.key]} 
                              onChange={(e) => setState(prev => ({ ...prev, config: { ...prev.config, [picker.key]: e.target.value } }))} 
                              className="color-picker-input" 
                            />
                         </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="logo-section">
                  <h4 className="logo-title">
                    <i className="fas fa-image"></i> شعار العلامة التجارية
                  </h4>
                  
                  {/* Preset Logos Selection */}
                  <div className="preset-logos-section">
                    <h5 className="preset-logos-title">اختر شعاراً جاهزاً</h5>
                    <div className="preset-logos-grid">
                      {['logo-1.png', 'logo-2.png', 'logo-3.png', 'logo-4.png'].map((logoName) => (
                        <button
                          key={logoName}
                          onClick={() => setState(prev => ({ 
                            ...prev, 
                            config: { 
                              ...prev.config, 
                              selectedPresetLogo: prev.config.selectedPresetLogo === logoName ? undefined : logoName,
                              logoUrl: undefined // Clear uploaded logo when selecting preset
                            } 
                          }))}
                          className={`preset-logo-button ${state.config.selectedPresetLogo === logoName ? 'preset-logo-selected' : ''}`}
                        >
                          <img src={`/logooo/${logoName}`} alt={logoName} className="preset-logo-image" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="logo-divider">
                    <span>أو</span>
                  </div>

                  {/* Upload Custom Logo */}
                  <button onClick={() => fileInputRef.current?.click()} className="logo-upload-button">
                    <i className="fas fa-upload"></i> رفع لوغو مخصص
                  </button>
                  <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleLogoUpload} />
                  
                  {/* Logo Position Controls - Show when any logo is selected */}
                  {(state.config.logoUrl || state.config.selectedPresetLogo) && (
                    <>
                      <div className="logo-position-section">
                        <h5 className="logo-position-title">موضع الشعار</h5>
                        <div className="logo-position-grid">
                          {(['top-left', 'top-right', 'bottom-left', 'bottom-right'] as LogoPosition[]).map(pos => (
                            <button
                              key={pos}
                              onClick={() => setState(prev => ({ ...prev, config: { ...prev.config, logoPosition: pos } }))}
                              className={`logo-position-button ${state.config.logoPosition === pos ? 'logo-position-button-active' : ''}`}
                            >
                              {pos === 'top-left' ? 'أعلى اليسار' : 
                               pos === 'top-right' ? 'أعلى اليمين' :
                               pos === 'bottom-left' ? 'أسفل اليسار' : 'أسفل اليمين'}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Remove Logo Button */}
                      <button 
                        onClick={() => setState(prev => ({ 
                          ...prev, 
                          config: { 
                            ...prev.config, 
                            logoUrl: undefined,
                            selectedPresetLogo: undefined
                          } 
                        }))} 
                        className="remove-logo-button"
                      >
                        <i className="fas fa-trash"></i> إزالة الشعار
                      </button>
                    </>
                  )}
                </div>
             </section>
          )}

          {state.activeTab === 'customize' && (
            <section className="animate-in fade-in">
              <div className="snippet-grid">
                {SNIPPETS.map(snippet => (
                  <button 
                    key={snippet.name} 
                    onClick={() => setState(prev => ({ ...prev, config: { ...prev.config, customCss: prev.config.customCss + '\n' + snippet.css } }))} 
                    className="snippet-button"
                  >
                    {snippet.name}
                  </button>
                ))}
              </div>
              <textarea 
                dir="ltr" 
                value={state.config.customCss} 
                onChange={(e) => setState(prev => ({ ...prev, config: { ...prev.config, customCss: e.target.value } }))} 
                placeholder="/* CSS محرر */" 
                className="css-editor" 
              />
              <button 
                onClick={() => setState(prev => ({ ...prev, config: { ...prev.config, customCss: '' } }))} 
                className="css-clear-button"
              >
                مسح الأكواد
              </button>
            </section>
          )}

          {state.activeTab === 'text' && (
             <section className="animate-in fade-in">
                <div className="text-editor-section">
                   <div className="text-field-group">
                      <span className="text-field-label">إسم العلامة (Header)</span>
                      <input 
                        type="text" 
                        value={state.config.brandName || ''} 
                        onChange={(e) => setState(prev => ({ ...prev, config: { ...prev.config, brandName: e.target.value } }))} 
                        className="text-field-input" 
                        placeholder="منصة المستثمر"
                      />
                   </div>
                   
                   <div className="logo-divider">
                     <span>محتوى الشريحة</span>
                   </div>

                    <div className="logo-divider">
                      <span>صورة المحتوى</span>
                    </div>

                    <div className="logo-position-section">
                       <button onClick={() => slideImageInputRef.current?.click()} className="logo-upload-button">
                          <i className="fas fa-camera"></i> رفع صورة من جهازك
                       </button>
                       <input type="file" ref={slideImageInputRef} className="hidden" accept="image/*" onChange={handleSlideImageUpload} />
                       
                       <div className="text-field-group" style={{ marginTop: '0.5rem' }}>
                          <span className="text-field-label">أو رابط صورة (URL)</span>
                          <input 
                            type="text" 
                            value={state.slides[state.currentSlideIndex].imageUrl || ''} 
                            onChange={(e) => updateCurrentSlide({ imageUrl: e.target.value })} 
                            className="text-field-input" 
                            placeholder="https://..."
                          />
                       </div>
                    </div>

                   {['title', 'subtitle', 'description', 'price', 'website'].map(field => (
                     <div key={field} className="text-field-group">
                        <span className="text-field-label">{field}</span>
                        {field === 'description' ? (
                          <textarea 
                            rows={4} 
                            value={(state.slides[state.currentSlideIndex] as any)[field] || ''} 
                            onChange={(e) => updateCurrentSlide({ [field]: e.target.value })} 
                            className="text-field-input text-field-textarea" 
                          />
                        ) : (
                          <input 
                            type="text" 
                            value={(state.slides[state.currentSlideIndex] as any)[field] || ''} 
                            onChange={(e) => updateCurrentSlide({ [field]: e.target.value })} 
                            className="text-field-input" 
                          />
                        )}
                     </div>
                   ))}
                </div>
             </section>
          )}

          {state.activeTab === 'ai' && (
            <section className="ai-section">
              <textarea 
                placeholder="عن ماذا يتحدث الكاروسيل؟" 
                className="ai-textarea" 
                value={state.topic} 
                onChange={(e) => setState(prev => ({ ...prev, topic: e.target.value }))} 
              />
              <button 
                onClick={handleGenerate} 
                disabled={state.isGenerating} 
                className="ai-generate-button"
              >
                {state.isGenerating ? 'جاري التوليد...' : 'توليد ذكي'}
              </button>
            </section>
          )}
        </div>

        <div className="footer-actions">
           <button
            onClick={handleExport}
            disabled={isExporting}
            className={`export-button ${isExporting ? 'export-button-disabled' : 'export-button-enabled'}`}
           >
             {isExporting ? (
               <>
                 <i className="fas fa-spinner fa-spin"></i> جاري الحفظ...
               </>
             ) : (
               <>
                 <i className="fas fa-download"></i> تصدير التصميم كـ صورة
               </>
             )}
           </button>
        </div>
      </aside>

      {/* Main Canvas Area */}
      <main className="main-canvas">
        {/* Canvas Toolbar */}
        <div className="canvas-toolbar">
          <div className="slide-indicators">
            {state.slides.map((_, i) => (
              <button 
                key={i} 
                onClick={() => setState(prev => ({ ...prev, currentSlideIndex: i }))} 
                className={`slide-dot ${state.currentSlideIndex === i ? 'slide-dot-active' : ''}`} 
              />
            ))}
          </div>
          <div className="slide-counter">
            Slide {state.currentSlideIndex + 1} 
            <span className="slide-counter-separator">/</span> 
            {state.slides.length}
          </div>
        </div>

        {/* Poster Container */}
        <div className="poster-container">
          <div className="poster-wrapper" ref={posterRef}>
            <CarouselSlide slide={state.slides[state.currentSlideIndex]} config={state.config} />
          </div>

          <button 
            onClick={() => setState(prev => ({ ...prev, currentSlideIndex: Math.max(0, prev.currentSlideIndex - 1) }))} 
            className={`nav-button nav-button-right ${state.currentSlideIndex === 0 ? 'nav-button-hidden' : ''}`}
          >
            <i className="fas fa-chevron-right nav-button-icon"></i>
          </button>
          <button 
            onClick={() => setState(prev => ({ ...prev, currentSlideIndex: Math.min(state.slides.length - 1, prev.currentSlideIndex + 1) }))} 
            className={`nav-button nav-button-left ${state.currentSlideIndex === state.slides.length - 1 ? 'nav-button-hidden' : ''}`}
          >
            <i className="fas fa-chevron-left nav-button-icon"></i>
          </button>
        </div>

        {/* Studio Status Bar */}
        <div className="status-bar">
           <div className="status-info">
             <span>Resolution: 1080 x 1920 (High Definition)</span>
             <span>Format: PNG (9:16)</span>
           </div>
           <div className="status-indicator">
             <span>Render: html-to-image v1.11</span>
             <span className="status-online">● System_Online</span>
           </div>
        </div>
      </main>
    </div>
  );
};

export default App;
