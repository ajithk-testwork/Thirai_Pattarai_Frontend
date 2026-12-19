import heroStageImg from '../assets/images/hero/hero-stage-performer.webp';
import actingFundamentalsImg from '../assets/images/programs/acting-fundamentals.webp';
import methodActingImg from '../assets/images/programs/method-acting.webp';
import cameraActingImg from '../assets/images/programs/camera-acting.webp';
import theatrePerformanceImg from '../assets/images/programs/theatre-performance.webp';
import voiceDictionImg from '../assets/images/programs/voice-and-diction.webp';
import bodyLanguageImg from '../assets/images/programs/body-language.webp';

export interface ProgramDetail {
  slug: string;
  number: string;
  kicker: string;
  title: string;
  shortDescription: string;
  introduction: string;
  overview: string;
  learningObjectives: string[];
  skillsCovered: string[];
  trainingApproach: string;
  courseInfoPlaceholders: {
    duration: string;
    schedule: string;
    eligibility: string;
    fee: string;
  };
  image: string;
  imageAlt: string;
  imageTop?: boolean;
  homeColSpan: string;
  homeAspect: string;
}

export const PROGRAMS_DATA: ProgramDetail[] = [
  {
    slug: 'acting-fundamentals',
    number: '01',
    kicker: '01 · Foundations',
    title: 'Acting Fundamentals',
    shortDescription:
      'Shed self-consciousness, build ensemble trust, and cultivate spontaneous presence on the rehearsal floor.',
    introduction:
      'An entry-level conservatory studio designed to awaken curiosity, physical openness, and genuine listening on stage.',
    overview:
      'Acting Fundamentals establishes the core habits of a truthful performer. Through guided ensemble exercises, breath awareness, and unscripted improvisation, participants learn to quiet self-judgment and respond honestly in the moment.',
    learningObjectives: [
      'Release physical and vocal tension through structured floor warm-ups.',
      'Develop active listening and authentic emotional response with scene partners.',
      'Understand basic dramatic objectives, obstacles, and action-based scene work.',
      'Build confidence presenting solo and ensemble studies before peers.',
    ],
    skillsCovered: [
      'Ensemble Listening',
      'Spontaneous Improvisation',
      'Breath & Grounding',
      'Stage Presence',
    ],
    trainingApproach:
      'Sessions balance guided physical play, sensory observation exercises, and practical partner scenes on the rehearsal floor with constructive mentor feedback.',
    courseInfoPlaceholders: {
      duration: '[Course Duration Placeholder — Contact Academy for Current Term]',
      schedule: '[Batch Schedule Placeholder — Weekday / Weekend Options]',
      eligibility: '[Eligibility Placeholder — Open to Beginners & Aspiring Performers]',
      fee: '[Course Fee Placeholder — Provided Upon Enquiry]',
    },
    image: actingFundamentalsImg,
    imageAlt: 'Tamil Kattaikoothu theatre performers engaged in stage blocking and ensemble interaction',
    homeColSpan: 'md:col-span-7',
    homeAspect: 'aspect-[16/10]',
  },
  {
    slug: 'method-acting',
    number: '02',
    kicker: '02 · Psychological Truth',
    title: 'Method Acting',
    shortDescription:
      'Inhabit complex characters from within through sense memory, emotional recall, and objective-driven subtext.',
    introduction:
      'Deep psychological character study focused on internal truth, sensory reality, and sustained emotional continuity.',
    overview:
      'Method Acting equips performers to move beyond surface imitation and build characters from the inside out. Students explore text breakdown, affective sensory memory, and personal connection to dramatic circumstances.',
    learningObjectives: [
      'Analyze scripts to uncover hidden subtext, relationships, and character beats.',
      'Apply sensory recall and personal substitution safely and sustainably.',
      'Maintain continuous inner life between spoken lines and quiet moments.',
      'Perform full dramatic two-person scenes grounded in psychological realism.',
    ],
    skillsCovered: [
      'Sense Memory',
      'Subtext Analysis',
      'Character Arc Construction',
      'Emotional Continuity',
    ],
    trainingApproach:
      'Intensive studio workshops combine text dissection, solo sensory etudes, and extended partner rehearsals under close directorial critique.',
    courseInfoPlaceholders: {
      duration: '[Course Duration Placeholder — Contact Academy for Current Term]',
      schedule: '[Batch Schedule Placeholder — Studio Conservatory Hours]',
      eligibility: '[Eligibility Placeholder — Recommended Foundational Exposure]',
      fee: '[Course Fee Placeholder — Provided Upon Enquiry]',
    },
    image: methodActingImg,
    imageAlt: 'Close-up profile of a South Indian classical performer in quiet emotional focus under warm stage light',
    imageTop: true,
    homeColSpan: 'md:col-span-5',
    homeAspect: 'aspect-[4/3]',
  },
  {
    slug: 'camera-acting',
    number: '03',
    kicker: '03 · Screen Craft',
    title: 'Camera Acting',
    shortDescription:
      'Command the cinema lens with micro-expressions, eyeline precision, and continuity on set.',
    introduction:
      'Practical screen performance training tailored to cinema framing, close-up stillness, and on-set discipline.',
    overview:
      'Performing for the camera demands calibrated scale and razor-sharp awareness of framing. This module bridges stage authenticity with the technical realities of cinema lenses, marks, eyelines, and multi-take continuity.',
    learningObjectives: [
      'Scale facial and vocal energy cleanly across wide, medium, and close-up frames.',
      'Hit physical marks naturally while sustaining emotional truth and eyelines.',
      'Deliver consistent performances across repeated takes and camera angles.',
      'Navigate audition self-tapes, cold readings, and rapid director adjustments.',
    ],
    skillsCovered: [
      'Close-Up Stillness',
      'Eyeline & Framing Awareness',
      'Take-to-Take Continuity',
      'Audition Technique',
    ],
    trainingApproach:
      'Every session pairs live camera setup exercises with immediate monitor playback review so actors learn to read the lens without losing spontaneity.',
    courseInfoPlaceholders: {
      duration: '[Course Duration Placeholder — Contact Academy for Current Term]',
      schedule: '[Batch Schedule Placeholder — Camera Lab Sessions]',
      eligibility: '[Eligibility Placeholder — Open to Screen & Stage Actors]',
      fee: '[Course Fee Placeholder — Provided Upon Enquiry]',
    },
    image: cameraActingImg,
    imageAlt: 'Digital cinema camera rig mounted on tripod inside a studio lighting environment',
    homeColSpan: 'md:col-span-4',
    homeAspect: 'aspect-[4/3]',
  },
  {
    slug: 'theatre-performance',
    number: '04',
    kicker: '04 · Live Repertoire',
    title: 'Theatre Performance',
    shortDescription:
      'Spatial blocking, dramatic timing, and commanding stage presence before a live audience.',
    introduction:
      'Ensemble repertoire training built around live theatrical storytelling, spatial geometry, and audience connection.',
    overview:
      'Live theatre tests an actor’s stamina, clarity, and collaborative timing in real time. Participants work through classic and contemporary stage texts to master blocking, vocal reach, and sustained theatrical rhythm.',
    learningObjectives: [
      'Command large stage spaces through purposeful movement and spatial blocking.',
      'Sustain dramatic momentum and comedic or tragic timing across full scenes.',
      'Collaborate seamlessly within a live ensemble under stage lighting and cues.',
      'Engage live audiences with clarity, energy, and disciplined focus.',
    ],
    skillsCovered: [
      'Spatial Blocking',
      'Dramatic Timing',
      'Ensemble Rhythm',
      'Live Stage Stamina',
    ],
    trainingApproach:
      'Rehearsal-driven ensemble practice moving from table reads and floor blocking to full run-throughs with lighting and stage discipline.',
    courseInfoPlaceholders: {
      duration: '[Course Duration Placeholder — Contact Academy for Current Term]',
      schedule: '[Batch Schedule Placeholder — Repertory Rehearsal Hours]',
      eligibility: '[Eligibility Placeholder — Open to Committed Performers]',
      fee: '[Course Fee Placeholder — Provided Upon Enquiry]',
    },
    image: theatrePerformanceImg,
    imageAlt: 'Live Therukoothu performers in expressive motion on a Tamil Nadu night stage',
    imageTop: true,
    homeColSpan: 'md:col-span-4',
    homeAspect: 'aspect-[4/3]',
  },
  {
    slug: 'voice-and-diction',
    number: '05',
    kicker: '05 · Vocal Arts',
    title: 'Voice & Diction',
    shortDescription:
      'Diaphragmatic breath control, vocal resonance, pitch modulation, and crisp articulation.',
    introduction:
      'Vocal conditioning and articulation training for effortless stage projection and expressive studio voice work.',
    overview:
      'An actor’s voice carries thought, rhythm, and emotional texture. This course builds diaphragmatic breath support, natural resonance, clear diction, and dynamic pitch control suitable for both unamplified theatre and cinema dubbing.',
    learningObjectives: [
      'Cultivate deep diaphragmatic breathing for healthy vocal projection without strain.',
      'Strengthen articulation, consonant clarity, and rhythmic phrasing.',
      'Explore pitch variation, pace, and pause to illuminate dramatic meaning.',
      'Adapt vocal scale cleanly between theatrical stage spaces and studio microphones.',
    ],
    skillsCovered: [
      'Diaphragmatic Breath',
      'Vocal Resonance',
      'Articulation & Clarity',
      'Pitch & Pace Control',
    ],
    trainingApproach:
      'Daily vocal warm-ups paired with dramatic text readings, rhythmic speaking drills, and microphone articulation practice.',
    courseInfoPlaceholders: {
      duration: '[Course Duration Placeholder — Contact Academy for Current Term]',
      schedule: '[Batch Schedule Placeholder — Vocal Studio Sessions]',
      eligibility: '[Eligibility Placeholder — Open to Actors & Voice Artists]',
      fee: '[Course Fee Placeholder — Provided Upon Enquiry]',
    },
    image: voiceDictionImg,
    imageAlt: 'Stage microphone framed against a dark studio curtain for voice and diction training',
    homeColSpan: 'md:col-span-4',
    homeAspect: 'aspect-[4/3]',
  },
  {
    slug: 'body-language',
    number: '06',
    kicker: '06 · Physical Theatre',
    title: 'Body Language & Expression',
    shortDescription:
      'Train physical stillness, spatial awareness, and expressive facial clarity so the entire body communicates before a single word is spoken.',
    introduction:
      'Movement and non-verbal expression training rooted in body awareness, physical character traits, and expressive stillness.',
    overview:
      'Long before dialogue begins, posture, breath, and gesture reveal a character’s inner world. This program trains physical precision, balance, expressive facial clarity, and silent storytelling on stage and screen.',
    learningObjectives: [
      'Develop physical alignment, centre of gravity awareness, and economy of movement.',
      'Transform posture, walk, and gesture to embody distinct character physicalities.',
      'Strengthen facial expressiveness and emotional clarity without exaggeration.',
      'Create compelling non-verbal narrative sequences using stillness and rhythm.',
    ],
    skillsCovered: [
      'Physical Stillness',
      'Character Posture & Gait',
      'Facial Expressiveness',
      'Silent Storytelling',
    ],
    trainingApproach:
      'Floor-based movement labs, observation studies, and silent dramatic etudes designed to connect inner impulse directly to physical form.',
    courseInfoPlaceholders: {
      duration: '[Course Duration Placeholder — Contact Academy for Current Term]',
      schedule: '[Batch Schedule Placeholder — Movement Floor Sessions]',
      eligibility: '[Eligibility Placeholder — Open to All Performance Levels]',
      fee: '[Course Fee Placeholder — Provided Upon Enquiry]',
    },
    image: bodyLanguageImg,
    imageAlt: 'Ensemble of South Indian classical performers moving in synchronized physical rhythm on stage',
    imageTop: true,
    homeColSpan: 'md:col-span-12',
    homeAspect: 'aspect-[16/10]',
  },
];

export interface JourneyStep {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageTop?: boolean;
  isFinal?: boolean;
}

export const TRAINING_JOURNEY_STEPS: JourneyStep[] = [
  {
    number: '01',
    title: 'Discover',
    description:
      'Strip away hesitation through breathwork, physical ensemble games, and raw observation.',
    image: actingFundamentalsImg,
    imageAlt: 'Tamil Kattaikoothu ensemble blocking study on stage',
  },
  {
    number: '02',
    title: 'Learn',
    description:
      'Master text analysis, vocal resonance, and the internal architecture of character subtext.',
    image: voiceDictionImg,
    imageAlt: 'Stage microphone for voice and script diction study',
  },
  {
    number: '03',
    title: 'Practice',
    description:
      'Rehearse on the stage floor and in front of cinema camera rigs with director critique.',
    image: cameraActingImg,
    imageAlt: 'Digital cinema camera setup for screen acting practice',
  },
  {
    number: '04',
    title: 'Perform',
    description:
      'Command live theatre showcases and filmed studio reels before audiences and peers.',
    image: heroStageImg,
    imageAlt: 'South Indian classical performer illuminated on a dark theatre stage',
    imageTop: true,
    isFinal: true,
  },
];
