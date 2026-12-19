import heroStageImg from '../assets/images/hero/hero-stage-performer.webp';
import aboutEnsembleImg from '../assets/images/about/about-ensemble-stage.webp';
import aboutPortraitImg from '../assets/images/about/about-performer-study.webp';
import ctaStageImg from '../assets/images/admissions/admissions-tamil-stage.webp';

export interface NavItem {
  label: string;
  to: string;
}

// Original Stitch logo URL (returns HTTP 403 outside Stitch; replace with local logo file once provided)
export const BRAND_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrARLNamkyJRKnf54YkJj9F8iEDaKXsNUlTbAZTtncZkpCKhRraL5U0tsbJiv3D1kNAz36f6g2l4ba82xV0-KTbal6O4mSBjQak3QAMM1taJ4fgmczfUgiiq7ayW9nUs9F2hu-UtF05rej8sFKxckPsHsnzy8wGvN3g8MxYZqZZhTJJ3tHZIh4IvTak_iitQP7jJAcCDQteYv8BP8ILTHHhVVs3_TTwyOraspLSwbmsLFZ3pIBF5l9emxjs';

// Local real photography assets (Wikimedia Commons CC BY / CC BY-SA)
export const STUDIO_PHOTO_ASSETS = {
  heroStage: heroStageImg,
  aboutRehearsal: aboutEnsembleImg,
  aboutPortrait: aboutPortraitImg,
  ctaStage: ctaStageImg,
} as const;

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Programs', to: '/programs' },
  { label: 'Mentors', to: '/mentors' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export const FOOTER_QUICK_LINKS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Programs', to: '/programs' },
  { label: 'Mentors', to: '/mentors' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
  { label: 'Admissions', to: '/admissions' },
];
