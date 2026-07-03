import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowRight, ShieldCheck, Compass, Ruler } from 'lucide-react';

const OurStory: React.FC = () => {
  const { setActivePage } = useApp();

  return (
    <div className="story-page">
      {/* 1. Editorial Hero Section */}
      <section className="story-hero">
        <div className="story-hero-overlay"></div>
        <div className="story-hero-content">
          <span className="story-tag">THE BLUEPRINT</span>
          <h1 className="story-title">Structure In Minimalism</h1>
          <p className="story-lead">
            Conceived in Dubai. Engineered for the modern world. We redefine basic streetwear through heavy custom-weaves, architectural silhouettes, and premium longevity.
          </p>
        </div>
      </section>

      <div className="container">
        {/* 2. Narrative Section */}
        <section className="story-narrative-section">
          <div className="story-grid">
            <div className="story-text-col">
              <span className="section-label">Our Philosophy</span>
              <h2 className="story-section-title">The Search for Structural Integrity</h2>
              <p>
                KYBR was established in Dubai to solve a specific problem: the lack of premium, heavyweight basics that maintain their structure in warm climates. Streetwear demands volume and drape, yet traditional heavy garments often compromise on breathability or stretch out of shape after a few washes.
              </p>
              <p>
                We spent over a year custom-weaving 100% organic cotton to hit the absolute sweet spot. The result is a clothing line that holds a clean, architectural shape, drapes naturally, and maintains maximum ventilation.
              </p>
              <blockquote className="story-quote">
                "We don't build collections for single seasons. We design garments to serve as the structural anchor of your wardrobe for years."
              </blockquote>
            </div>
            <div className="story-image-col">
              <img 
                src="/assets/brand-lookbook.jpg" 
                alt="KYBR Streetwear Silhouette Design" 
                className="story-image"
              />
              <div className="story-image-caption">
                Pristine silhouettes designed and tested under the UAE sun.
              </div>
            </div>
          </div>
        </section>

        {/* 3. The Fabric Spec Grid (GSM Breakdown) */}
        <section className="gsm-section">
          <div className="gsm-header">
            <span className="section-label">Fabric Blueprint</span>
            <h2 className="story-section-title">The GSM Specifications</h2>
            <p className="gsm-subtitle">
              We define our garments by fabric weight and weave. Here is how we build the signature KYBR feel:
            </p>
          </div>

          <div className="gsm-cards-grid">
            <div className="gsm-card">
              <div className="gsm-badge">280 GSM</div>
              <h3>Heavyweight Tee Weave</h3>
              <p className="gsm-card-desc">
                Crafted using a tight-knit custom organic cotton. Offers a solid, boxy silhouette that stays completely opaque and doesn't cling, while remaining highly breathable. Finished with a double-stitched 1.25" mock collar.
              </p>
              <ul className="gsm-features">
                <li><ShieldCheck size={14} className="gsm-feature-icon" /> 100% Organic Cotton</li>
                <li><ShieldCheck size={14} className="gsm-feature-icon" /> Anti-stretch Ribbed Collar</li>
                <li><ShieldCheck size={14} className="gsm-feature-icon" /> Boxy, Drop-shoulder Fit</li>
              </ul>
            </div>

            <div className="gsm-card">
              <div className="gsm-badge">400 GSM</div>
              <h3>French Terry Loopback</h3>
              <p className="gsm-card-desc">
                Used in our Relaxed Sweatpants. A heavy loopback terry cotton that is incredibly smooth on the outer face, with soft, structured loops inside. Gives the sweatpants a clean vertical fall without looking bulky.
              </p>
              <ul className="gsm-features">
                <li><ShieldCheck size={14} className="gsm-feature-icon" /> Heavy French Terry</li>
                <li><ShieldCheck size={14} className="gsm-feature-icon" /> Metal-tipped Waist Cords</li>
                <li><ShieldCheck size={14} className="gsm-feature-icon" /> Concealed Zipper Pockets</li>
              </ul>
            </div>

            <div className="gsm-card">
              <div className="gsm-badge">450 GSM</div>
              <h3>Super-heavy Cropped Fleece</h3>
              <p className="gsm-card-desc">
                Our hoodies are built from a ultra-dense double-lined terry fleece. The hood is structurally reinforced with a double layer of fabric, allowing it to sit perfectly upright without drawstrings, creating a modern, clean frame.
              </p>
              <ul className="gsm-features">
                <li><ShieldCheck size={14} className="gsm-feature-icon" /> Double-layered Hood</li>
                <li><ShieldCheck size={14} className="gsm-feature-icon" /> No Drawcords for Clean Look</li>
                <li><ShieldCheck size={14} className="gsm-feature-icon" /> Structured Ribbed Side Panels</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 4. Three Design Pillars */}
        <section className="pillars-section">
          <div className="section-header-centered">
            <span className="section-label">Core Values</span>
            <h2 className="story-section-title">Our Design Pillars</h2>
          </div>

          <div className="pillars-grid">
            <div className="pillar-item">
              <div className="pillar-icon-box">
                <Compass size={24} />
              </div>
              <h3>Timeless Neutrals</h3>
              <p>
                Our colors are deeply inspired by the region: warm Sand Beige, muted Desert Olive, architectural Black, and clean Chalk White. A palette meant to be mixed and matched effortlessly.
              </p>
            </div>

            <div className="pillar-item">
              <div className="pillar-icon-box">
                <Ruler size={24} />
              </div>
              <h3>Refined Silhouette</h3>
              <p>
                Every shoulder drop, cuff width, and body length is meticulously measured. We believe a millimeter adjustment in crop and width defines the difference between standard and premium.
              </p>
            </div>

            <div className="pillar-item">
              <div className="pillar-icon-box">
                <ShieldCheck size={24} />
              </div>
              <h3>Built to Last</h3>
              <p>
                We pre-shrink all fabric rolls and apply a soft-wash treatment. Your garment will maintain its fit, texture, color intensity, and collar structure from the first wear to the hundredth.
              </p>
            </div>
          </div>
        </section>

        {/* 5. Elegant CTA Banner */}
        <section className="story-cta-banner">
          <div className="story-cta-content">
            <h2>Experience the Weave</h2>
            <p>Explore our signature collections designed in Dubai and built to last.</p>
            <button 
              className="btn btn-primary" 
              onClick={() => setActivePage('collections')}
              style={{ width: 'auto', display: 'inline-flex', alignItems: 'center' }}
            >
              Browse Collections <ArrowRight size={16} style={{ marginLeft: '8px' }} />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default OurStory;
