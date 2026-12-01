import { siteConfig } from '../../data/siteConfig';

type V = 'hero' | 'residential' | 'commercial' | 'industrial' | 'repairs' | 'panel' | 'wiring' | 'lighting' | 'outlets' | 'safety' | 'testing' | 'surge' | 'generator' | 'ev' | 'solar' | 'battery' | 'smart' | 'data' | 'outdoor' | 'emergency';

const variants: Record<V, string> = {
  hero: 'ph-hero', residential: 'ph-residential', commercial: 'ph-commercial', industrial: 'ph-industrial',
  repairs: 'ph-repairs', panel: 'ph-panel', wiring: 'ph-wiring', lighting: 'ph-lighting', outlets: 'ph-outlets',
  safety: 'ph-safety', testing: 'ph-testing', surge: 'ph-surge', generator: 'ph-generator', ev: 'ph-ev',
  solar: 'ph-solar', battery: 'ph-battery', smart: 'ph-smart', data: 'ph-data', outdoor: 'ph-outdoor', emergency: 'ph-emergency',
};


const images: Record<string, string> = {
  hero: siteConfig.companyImage,
  residential: '/images/residential.jpg',
  'residential-electrical': '/images/residential-electrical.webp',
  'commercial-electrical': '/images/commercial-electrical.jpg',
  'industrial-electrical': '/images/industrial-electrical.jpg',
  'electrical-repairs-troubleshooting': '/images/repairs.jpg',
  'electrical-panel-upgrades': '/images/panel.jpg',
  'wiring-rewiring': '/images/wiring-rewiring.png',
  'lighting-installation': '/images/lighting-installation.jpg',
  'led-lighting': '/images/led-lighting.jpg',
  'outlets-switches': '/images/outlets-switches.jpg',
  'electrical-safety-inspections': '/images/safety-inspections.jpg',
  'electrical-testing': '/images/testing.jpg',
  'surge-protection': '/images/surge-protection.webp',
  'standby-generators': '/images/generator.png',
  'ev-charger-installation': '/images/ev-charger.jpg',
  'solar-electrical': '/images/solar.webp',
  'battery-energy-storage': '/images/battery-storage.webp',
  'smart-home-electrical': '/images/smart-home.png',
  'low-voltage-data': '/images/data-low-voltage.webp',
  'outdoor-landscape-lighting': '/images/outdoor-lighting.jpg',
  'emergency-electrical': '/images/emergency.webp',
  'electrical-maintenance': '/images/maintenance.jpg',
  'outdoor-lighting': '/images/outdoor-lighting.jpg',
};

const fallback: Record<V, string> = {
  hero: '/images/providus-electrical.jpg', residential: '/images/residential.jpg',
  commercial: '/images/commercial-electrical.jpg', industrial: '/images/industrial-electrical.jpg',
  repairs: '/images/repairs.jpg', panel: '/images/panel.jpg', wiring: '/images/wiring-rewiring.png',
  lighting: '/images/lighting-installation.jpg', outlets: '/images/outlets-switches.jpg',
  safety: '/images/safety-inspections.jpg', testing: '/images/testing.jpg', surge: '/images/surge-protection.webp',
  generator: '/images/generator.png', ev: '/images/ev-charger.jpg', solar: '/images/solar.webp',
  battery: '/images/battery-storage.webp', smart: '/images/smart-home.png', data: '/images/data-low-voltage.webp',
  outdoor: '/images/outdoor-lighting.jpg', emergency: '/images/emergency.webp',
};

export function PlaceholderImage({
  variant = 'hero',
  label = 'Electrical services',
  ratio = 'default',
  className = '',
  imageKey,
}: {
  variant?: V;
  label?: string;
  ratio?: 'default' | 'portrait' | 'wide';
  className?: string;
  imageKey?: string;
}) {
  const src = images[imageKey || variant] || fallback[variant] || images.hero;
  return (
    <div
      className={`placeholder-image ${variants[variant]} ${ratio === 'portrait' ? 'ratio-portrait' : ratio === 'wide' ? 'ratio-wide' : ''} ${className}`}
      role="img"
      aria-label={label}
    >
      <img className="placeholder-photo" src={src} alt="" loading={variant === 'hero' ? 'eager' : 'lazy'} />
    </div>
  );
}
