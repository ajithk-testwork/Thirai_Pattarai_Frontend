import mentorLeadImg from '../assets/images/mentors/mentor-lead-artist.webp';
import mentorVoiceImg from '../assets/images/mentors/mentor-voice-artist.webp';
import mentorStageImg from '../assets/images/mentors/mentor-stage-artist.webp';

export interface MentorProfile {
  id: string;
  role: string;
  name: string;
  bio: string;
  experience: string;
  expertise: string[];
  image: string;
  imageAlt: string;
  isLead?: boolean;
  reverseOrder?: boolean;
}

export const MENTORS_DATA: MentorProfile[] = [
  {
    id: 'mentor-1',
    role: '[Role Placeholder: Artistic Director & Theatre Mentor]',
    name: '[Mentor Name Placeholder]',
    bio: '[Short biography placeholder: Describe the mentor’s artistic philosophy, stage lineage, and mentorship approach.]',
    experience: '[Experience Placeholder: Stage & Film Direction]',
    expertise: ['Ensemble Direction', 'Dramatic Text Analysis', 'Stage Repertoire'],
    image: mentorLeadImg,
    imageAlt: 'Illustrative close-up portrait of an Indian folk theatre performer under directional light',
    isLead: true,
  },
  {
    id: 'mentor-2',
    role: '[Role Placeholder: Voice & Method Coach]',
    name: '[Mentor Name Placeholder]',
    bio: '[Short biography placeholder: Detail vocal resonance, diction, and emotional memory training.]',
    experience: '[Experience Placeholder: Vocal & Repertoire]',
    expertise: ['Vocal Resonance', 'Diction & Articulation', 'Method Character Work'],
    image: mentorVoiceImg,
    imageAlt: 'Illustrative portrait of a South Indian classical performer on a dark stage at Mamallapuram',
  },
  {
    id: 'mentor-3',
    role: '[Role Placeholder: Camera & Movement Trainer]',
    name: '[Mentor Name Placeholder]',
    bio: '[Short biography placeholder: Highlight screen presence, physical theatre, and film set preparation.]',
    experience: '[Experience Placeholder: Screen & Physical Theatre]',
    expertise: ['Camera Framing', 'Physical Movement', 'Scene Continuity'],
    image: mentorStageImg,
    imageAlt: 'Illustrative full-length portrait of a Tamil Kattaikoothu stage performer in costume',
    reverseOrder: true,
  },
];
