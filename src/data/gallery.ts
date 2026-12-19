import classicalStageImg from '../assets/images/gallery/gallery-classical-stage.webp';
import monologueLightImg from '../assets/images/gallery/gallery-monologue-light.webp';
import backstageBellsImg from '../assets/images/gallery/gallery-backstage-bells.webp';
import cinemaRigImg from '../assets/images/gallery/gallery-cinema-rig.webp';
import ensembleGroupImg from '../assets/images/gallery/gallery-ensemble-group.webp';
import characterMakeupImg from '../assets/images/gallery/gallery-character-makeup.webp';
import rehearsalHallImg from '../assets/images/gallery/gallery-rehearsal-hall.webp';
import voiceMicPrepImg from '../assets/images/gallery/gallery-voice-mic-prep.webp';

export type GalleryCategory =
  | 'all'
  | 'acting-workshops'
  | 'theatre-performances'
  | 'rehearsals'
  | 'behind-the-scenes';

export interface GalleryFrame {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  note: string;
  image: string;
  imageAlt: string;
  colSpan: string;
  heightClass: string;
  imageTop?: boolean;
  extraPaddingTop?: boolean;
}

export const GALLERY_FILTER_OPTIONS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'acting-workshops', label: 'Acting Workshops' },
  { id: 'theatre-performances', label: 'Theatre Performances' },
  { id: 'rehearsals', label: 'Rehearsals' },
  { id: 'behind-the-scenes', label: 'Behind The Scenes' },
];

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: 'annual-stage-showcase',
    title: 'Classical Stage Expression',
    category: 'theatre-performances',
    categoryLabel: 'Theatre Performances',
    note: 'Illustrative reference photograph depicting expressive South Indian classical staging under focused theatrical light.',
    image: classicalStageImg,
    imageAlt: 'South Indian classical performer seated in expressive pose against a black stage backdrop',
    colSpan: 'md:col-span-5',
    heightClass: 'h-80 md:h-[420px]',
    imageTop: true,
  },
  {
    id: 'stage-monologue-lighting',
    title: 'Stage Monologue Study',
    category: 'theatre-performances',
    categoryLabel: 'Theatre Performances',
    note: 'Illustrative reference photograph capturing dynamic stage movement and dramatic crimson theatrical lighting.',
    image: monologueLightImg,
    imageAlt: 'Indian stage performer captured mid-movement under dramatic red theatrical lighting',
    colSpan: 'md:col-span-4',
    heightClass: 'h-80 md:h-[420px]',
    imageTop: true,
  },
  {
    id: 'backstage-focus',
    title: 'Backstage Preparation',
    category: 'behind-the-scenes',
    categoryLabel: 'Behind The Scenes',
    note: 'Illustrative reference photograph of salangai ankle bells resting on the wooden stage floor under warm side light.',
    image: backstageBellsImg,
    imageAlt: 'Close-up of Bharatanatyam salangai ankle bells on a warmly lit wooden stage floor',
    colSpan: 'md:col-span-3',
    heightClass: 'h-80 md:h-[420px]',
    imageTop: true,
  },
  {
    id: 'cinema-screen-test',
    title: 'Camera Scene Lab',
    category: 'acting-workshops',
    categoryLabel: 'Acting Workshops',
    note: 'Illustrative reference photograph of a digital cinema camera rigged with matte box, follow focus, and monitor.',
    image: cinemaRigImg,
    imageAlt: 'Professional cinema camera rig with matte box and follow focus mounted on a tripod',
    colSpan: 'md:col-span-7',
    heightClass: 'h-72 md:h-80',
    extraPaddingTop: true,
  },
  {
    id: 'expression-workshop',
    title: 'Expression Workshop',
    category: 'acting-workshops',
    categoryLabel: 'Acting Workshops',
    note: 'Illustrative reference photograph of a South Indian classical ensemble gathered during a Thanjavur performance.',
    image: ensembleGroupImg,
    imageAlt: 'Group of South Indian classical performers together in traditional stage attire at Thanjavur',
    colSpan: 'md:col-span-5',
    heightClass: 'h-72 md:h-80',
    extraPaddingTop: true,
  },
  {
    id: 'character-subtext-study',
    title: 'Character Subtext Study',
    category: 'behind-the-scenes',
    categoryLabel: 'Behind The Scenes',
    note: 'Illustrative reference photograph highlighting expressive theatrical makeup and intense gaze in Tamil Kattaikoothu.',
    image: characterMakeupImg,
    imageAlt: 'Close-up portrait of a Tamil Kattaikoothu performer wearing traditional painted stage makeup',
    colSpan: 'md:col-span-4',
    heightClass: 'h-64',
    imageTop: true,
    extraPaddingTop: true,
  },
  {
    id: 'physical-movement',
    title: 'Ensemble Floor Rehearsal',
    category: 'rehearsals',
    categoryLabel: 'Rehearsals',
    note: 'Illustrative reference photograph of Tamil Kattaikoothu artists rehearsing blocking with live musicians in a studio hall.',
    image: rehearsalHallImg,
    imageAlt: 'Tamil Kattaikoothu performers rehearsing on a hall floor with live musicians seated behind them',
    colSpan: 'md:col-span-4',
    heightClass: 'h-64',
    imageTop: true,
    extraPaddingTop: true,
  },
  {
    id: 'camera-production-take',
    title: 'Voice Studio Mic Prep',
    category: 'rehearsals',
    categoryLabel: 'Rehearsals',
    note: 'Illustrative reference photograph of a studio condenser microphone and pop filter ready for diction and voice sessions.',
    image: voiceMicPrepImg,
    imageAlt: 'Studio condenser microphone with shock mount and pop filter prepared for voice recording',
    colSpan: 'md:col-span-4',
    heightClass: 'h-64',
    extraPaddingTop: true,
  },
];
