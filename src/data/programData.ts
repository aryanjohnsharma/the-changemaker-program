import heroSpeaker from '../assets/hero-speaker.jpg';
import ideaPodium from '../assets/idea-podium.jpg';
import phase1Mic from '../assets/phase-1-mic.jpg';
import almasGuide from '../assets/almas-guide.jpg';
import almasInvitation from '../assets/almas-invitation.jpg';
import championSpeakerLogo from '../assets/champion-speaker-logo.png';
import deepakPoster from '../assets/deepak-wadhwani-poster.jpg';

import mirrorNowLogo from '../assets/logos/mirror-now.jpg';
import indiaTvLogo from '../assets/logos/india-tv.jpg';
import midDayLogo from '../assets/logos/mid-day.jpg';
import hindustanTimesLogo from '../assets/logos/hindustan-times.jpg';
import indianExpressLogo from '../assets/logos/the-indian-express.jpg';
import radioCityLogo from '../assets/logos/radio-city.jpg';
import bangaloreTimesLogo from '../assets/logos/bangalore-times.jpg';
import news18Logo from '../assets/logos/news18.jpg';
import aajTakLogo from '../assets/logos/aaj-tak.jpg';
import zeeNewsLogo from '../assets/logos/zee-news.jpg';
import newTimesLogo from '../assets/logos/the-new-times.jpg';

import abilashSekarAvatar from '../assets/testimonials/abilash-sekar.jpg';
import laxmanSinghParmarAvatar from '../assets/testimonials/laxman-singh-parmar.jpg';
import madhulikaSanghviAvatar from '../assets/testimonials/madhulika-sanghvi.jpg';
import amitKhuranaAvatar from '../assets/testimonials/amit-khurana.jpg';
import seewrajNandlallAvatar from '../assets/testimonials/seewraj-nandlall.jpg';

export const APPLY_URL = 'https://calendly.com/almasvirani11/discovery-call';

export const MEDIA = {
  heroSpeaker,
  ideaPodium,
  phase1Mic,
  almasGuide,
  almasInvitation,
  championSpeakerLogo,
  deepakPoster,
  deepakVideo: `${import.meta.env.BASE_URL}media/deepak-wadhwani-testimonial.mp4`,
};

export const MARQUEE_ITEMS = [
  'Identity Reset',
  'Keynote Message',
  'Stage Roadmap',
  'Your Book',
  'Your Podcast',
  'TED-style Talk',
  'Thought Leadership',
];

export const IDEA_STEPS = ['Heal', 'Free', 'Express', 'Impact'];

export interface PhaseItem {
  id: string;
  phaseName: string;
  months: string;
  title: string;
  overlayTitle: string;
  subtitle: string;
  image: string;
  objectPosition: string;
  imageScale: number;
  points: string[];
  callout: string;
}

export const PHASES: PhaseItem[] = [
  {
    id: 'ph1',
    phaseName: 'Phase 1',
    months: 'Months 1–4',
    title: 'Identity Reset',
    overlayTitle: 'Freedom within',
    subtitle: 'From impressing people to expressing yourself.',
    image: phase1Mic,
    objectPosition: '50% 40%',
    imageScale: 1,
    points: [
      'Uncover the patterns that shape your results',
      'Let go of the need to prove, perform, please and hide',
      'Rewrite your inner narrative',
      'Build real inner confidence',
      'Shift your identity at the root',
    ],
    callout: 'You stop leading from pressure and start leading from certainty.',
  },
  {
    id: 'ph2',
    phaseName: 'Phase 2',
    months: 'Months 5–8',
    title: 'Keynote Message',
    overlayTitle: 'Express who you are',
    subtitle: 'Find your voice. Build what is only yours.',
    image: heroSpeaker,
    objectPosition: '72% 35%',
    imageScale: 1.5,
    points: [
      'Identify your mission and purpose',
      'Discover your authentic voice and story',
      'Find the stories that reach your people',
      'Know your audience and your impact',
      'Build your own thought-leadership framework',
    ],
    callout: 'A signature message that becomes your own intellectual property.',
  },
  {
    id: 'ph3',
    phaseName: 'Phase 3',
    months: 'Months 9–12',
    title: 'Stage Roadmap',
    overlayTitle: 'Impact outside',
    subtitle: 'Take your voice out into the world.',
    image: ideaPodium,
    objectPosition: '50% 0%',
    imageScale: 1,
    points: [
      'Turn your framework into a TED-style talk',
      'Get ready for your book',
      'Blueprint your podcast',
      'Map the stages you could be invited to',
      'Deliver your keynote like a champion',
    ],
    callout: 'A signature talk, a roadmap to the stages, and the confidence to deliver it.',
  },
];

export interface StatItem {
  value: number;
  durationMs: number;
  title: string;
  description: string;
}

export const STATS: StatItem[] = [
  {
    value: 12,
    durationMs: 1200,
    title: 'months',
    description: 'A guided identity and voice journey.',
  },
  {
    value: 52,
    durationMs: 1500,
    title: 'live sessions',
    description: '2 hours every week. Recordings are yours for life.',
  },
  {
    value: 8,
    durationMs: 1100,
    title: 'one-to-one sessions with co-coaches',
    description:
      'A relationship, leadership communication or storytelling coach. You choose your track.',
  },
  {
    value: 4,
    durationMs: 900,
    title: 'strategy sessions with Almas',
    description: 'One to one, with Almas herself.',
  },
];

export interface IncludedTile {
  title: string;
  description: string;
}

export const INCLUDED_TILES: IncludedTile[] = [
  {
    title: 'Led by Almas Virani',
    description: 'Joined by multiple expert coaches.',
  },
  {
    title: 'A high-level cohort',
    description: '8 to 10 hand-picked leaders, each interviewed by Almas.',
  },
  {
    title: 'Personal feedback',
    description: 'Support to implement everything you learn.',
  },
  {
    title: 'Guided audio meditations',
    description: 'Neuroscience-based exercises.',
  },
  {
    title: 'Thought leadership network',
    description: 'A voice expansion network around you.',
  },
  {
    title: 'Your 45-minute signature talk',
    description: 'A structured talk, built step by step.',
  },
];

export interface OutcomeItem {
  number: string;
  title: string;
  description: string;
}

export const OUTCOMES: OutcomeItem[] = [
  {
    number: '01',
    title: 'A signature talk',
    description:
      'A structured 45-minute talk of your own, built around your story and expertise, ready for any stage.',
  },
  {
    number: '02',
    title: 'A message people remember',
    description:
      'Your ideas shaped into a clear framework, so people know exactly what you stand for.',
  },
  {
    number: '03',
    title: 'Presence in any room',
    description:
      'Boardrooms, negotiations, stages. You command attention without forcing authority.',
  },
  {
    number: '04',
    title: 'Influence that grows your business',
    description:
      'Stronger positioning, higher trust and faster decisions, because the right people know who you are.',
  },
  {
    number: '05',
    title: 'Relationships built on truth',
    description: 'Your communication shifts from transactional to transformational.',
  },
  {
    number: '06',
    title: 'An identity you own',
    description: 'Steady under pressure, clear on your purpose, and free to express yourself fully.',
  },
];

export const THOUGHT_LEADERSHIP_PILLARS: IncludedTile[] = [
  {
    title: 'Write your book',
    description: 'Get ready to turn your ideas and experience into a book that carries your name.',
  },
  {
    title: 'TED-style stages',
    description: 'Step onto the big stages with a talk that is ready.',
  },
  {
    title: 'Large platforms',
    description: 'Podcasts, media and platforms that reach thousands.',
  },
];

export interface CredentialItem {
  label: string;
  title: string;
  description: string;
}

export const GUIDE_CREDENTIALS: CredentialItem[] = [
  {
    label: 'Author',
    title: 'Changemakers',
    description: 'Her published book',
  },
  {
    label: 'Podcast host',
    title: 'Beyond Cliche',
    description: 'Her podcast',
  },
  {
    label: 'Global stage',
    title: 'United Nations',
    description: 'Represented India and spoke at the UN',
  },
  {
    label: 'Speaker',
    title: 'Several stages',
    description: 'Featured in several media houses',
  },
  {
    label: 'Works with',
    title: 'Accomplished leaders',
    description: 'And some of the most accomplished public figures',
  },
  {
    label: 'Her journey',
    title: 'Inner healing',
    description: 'Self-exploration and healing, woven into every program',
  },
];

export interface PressLogo {
  src: string;
  alt: string;
  width: number;
}

export const PRESS_LOGOS: PressLogo[] = [
  { src: mirrorNowLogo, alt: 'Mirror Now', width: 92 },
  { src: indiaTvLogo, alt: 'India TV', width: 100 },
  { src: midDayLogo, alt: 'Mid-day', width: 104 },
  { src: hindustanTimesLogo, alt: 'Hindustan Times', width: 150 },
  { src: indianExpressLogo, alt: 'The Indian Express', width: 170 },
  { src: radioCityLogo, alt: 'Radio City', width: 92 },
  { src: bangaloreTimesLogo, alt: 'Bangalore Times', width: 130 },
  { src: news18Logo, alt: 'News18', width: 70 },
  { src: aajTakLogo, alt: 'Aaj Tak', width: 40 },
  { src: zeeNewsLogo, alt: 'Zee News', width: 84 },
  { src: newTimesLogo, alt: 'The New Times', width: 100 },
];

export const EXPERT_CARDS: OutcomeItem[] = [
  {
    number: '01',
    title: 'Masterclasses',
    description: 'Learn from people working in the field.',
  },
  {
    number: '02',
    title: 'Your book',
    description: 'Work with an expert to turn your ideas into a book.',
  },
  {
    number: '03',
    title: 'Your podcast',
    description: 'Record and publish with an expert.',
  },
  {
    number: '04',
    title: 'Your stages',
    description: 'We introduce you to agencies that place speakers.',
  },
];

export interface TestimonialItem {
  id: string;
  highlight?: string;
  quote: string;
  secondaryQuote?: string;
  moreParagraphs: string[];
  moreMaxHeight?: number;
  name: string;
  roleLines: string[];
  avatar: string;
  avatarPosition?: string;
}

/* Real client testimonials — kept verbatim */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'abilash',
    highlight: 'Swami Vivekananda said, “Each soul is potentially divine.” Almas makes that happen in us.',
    quote: ' Feeling grateful, Almas. Thank you so much for the inner engineering you have given me. I still have a long way to go.',
    secondaryQuote:
      'This Changemaker Program helped me identify that I was wearing a perfectionist mask, and it is helping me come out of it. This is giving me more confidence, so that I can deliver each speech better than the last.',
    moreParagraphs: [
      'Anyone can have easy organisational goals. When I was stuck trying to find my personal goal of giving back to society, this session helped me find clarity and work on that purpose, which is helping me achieve my organisational goal. It is a wonderful feeling to experience the change and fulfilment happening within me. All the activities we do during the session are truly worthwhile and make me think and feel from different angles. I can see that I am moving towards contentment.',
    ],
    name: 'Abilash Sekar',
    roleLines: ['Managing Director', 'The Dhamu Jewel Palace Pvt Ltd'],
    avatar: abilashSekarAvatar,
  },
  {
    id: 'laxman',
    highlight:
      'If you are serious about creating real impact through your voice, Almas Virani is not just a coach — she is a force multiplier.',
    quote:
      ' Sitting in Saudi Arabia, miles away from India, the way Almas Virani has coached, shaped, and grown me is nothing short of phenomenal.',
    moreParagraphs: [
      'At times, it genuinely makes me wonder — if this is the impact from across borders, what magic would face-to-face create?',
      'I still remember the very first conversation where I openly shared my fear of speaking — whether it was one-to-one, one-to-five, one-to-hundred, or one-to-thousand. Almas didn’t just listen; she diagnosed the problem with surgical precision and then laid out a clear, structured, and deeply practical solution that remains etched in my mind.',
      'What sets Almas apart is her ability to normalize fear, dismantle it logically, and then rebuild you with confidence, clarity, and purpose. She explains why fear exists, why it is common, and then shows — step by step — how trained speakers evolve through process, discipline, and inner work, and how that evolution can literally change lives.',
      'In 2025 alone, my public speaking exposure has increased over 100 times. I have spoken across platforms, represented communities, participated in podcasts, and been interviewed by media houses — something I would not have imagined earlier. This transformation is purely because I am now more confident, more structured, and more intentional in how I communicate.',
      'Being a natural speaker, Almas didn’t try to change my style. Instead, she designed exclusive, customized tools to sharpen what was already innate and elevate it to a professional, repeatable, and impactful level. Her diagnostic coaching style is world-class — she sees what others miss.',
      'Beyond her own brilliance, Almas brings an extraordinary ecosystem — connecting you with experts in storytelling, podcasting, leadership communication, personal branding, and inner work, ensuring holistic growth. Her global exposure, UN representation, media presence, and the depth of Champion Speakers Co. reflect not just experience, but credibility earned over decades.',
      'I often call Almas my life coach — not for a season or a session, but for defining phases of transformation. I wholeheartedly recommend her for Public Speaking Mastery, Storytelling, Leadership Communication, Stage Presence, and Personal Brand Building.',
    ],
    moreMaxHeight: 220,
    name: 'Laxman Singh Parmar',
    roleLines: [
      'Food R&D leader',
      'Vice President, Rajasthan Foundation, Riyadh, Saudi Arabia',
    ],
    avatar: laxmanSinghParmarAvatar,
  },
  {
    id: 'madhulika',
    quote:
      'You helped me enhance my story, create authentic content & superior delivery technique & I am indeed very grateful to you.',
    moreParagraphs: [
      'Evolving from a girl who had massive stage fear to a woman who has made up her mind to ace the art of public speaking - this has been a scary yet beautiful journey for me.',
      '…',
      'Almas Virani you are a truly outstanding coach. Thank You for helping me dig deep, think differently, push my limits & persevere on this journey to inspire & impact.',
    ],
    name: 'Madhulika Sanghvi',
    roleLines: [
      'Sales Leader',
      'Transformational Leader Awardee, LinkedIn Top Voice 2024–25',
    ],
    avatar: madhulikaSanghviAvatar,
    avatarPosition: '50% 25%',
  },
  {
    id: 'amit',
    highlight: 'Almas’s guidance has been life-changing,',
    quote:
      ' greatly improving my public speaking and overall confidence. Her structured approach and techniques transformed my ability to engage audiences and deliver impactful talks. I gave a talk at a large conference and the moment I got off the stage people said it was magical!',
    moreParagraphs: [
      'I struggled with public speaking and lacked confidence until I started working with Almas.',
      'I highly recommend her to anyone looking to enhance their communication skills.',
    ],
    name: 'Amit Khurana',
    roleLines: ['COO, Newspaper Group', 'TechNova Imaging Systems (P) Ltd.'],
    avatar: amitKhuranaAvatar,
  },
  {
    id: 'seewraj',
    quote:
      'I was able to influence a premium business delegation to Mauritius using the skills I learnt.',
    moreParagraphs: [
      'In terms of public speaking, the course has helped me a lot in getting more confidence, speaking to an audience, and moving from telling to selling.',
      '… Almas is just amazing!',
    ],
    name: 'Seewraj Nandlall',
    roleLines: ['Head of Department', 'Economic Development Board Mauritius'],
    avatar: seewrajNandlallAvatar,
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_LEFT: FaqItem[] = [
  {
    question: 'Who is the program for?',
    answer:
      'Accomplished leaders and business owners who have built something real and are ready to build a voice, a name and an identity to match.',
  },
  {
    question: 'How is this different from other programs?',
    answer:
      'We are not only teaching you to speak. First we help you do the inner work, so you are fully ready to express who you are. We give you freedom within, then help you create impact outside. And we give you a roadmap to take that voice out into the world.',
  },
  {
    question: 'What do I leave with?',
    answer:
      'A signature talk, a message people remember, a framework that belongs to you, and the confidence to deliver it in any room.',
  },
  {
    question: 'Is the program live or recorded?',
    answer: 'It is 100% live. Recordings of every session are also available to you for a lifetime.',
  },
  {
    question: 'How much work do I need to put in?',
    answer:
      'Each session is about 2 hours. Beyond that, expect to spend around 2 to 3 hours during the week, so about 4 to 5 hours a week in total.',
  },
];

export const FAQ_RIGHT: FaqItem[] = [
  {
    question: 'Do you write my book, produce my podcast or book my stages?',
    answer:
      'No. The program helps you curate your message and teaches you to deliver it. For a book or a podcast you work with an expert. The stages you find yourself, or we can introduce you to agencies.',
  },
  {
    question: 'Are there costs over and above the program?',
    answer:
      'Yes. Book writing, editing and publishing, PR, travel, and podcast recording and publishing are all separate. Their fees depend on the expert or agency and are paid to them directly.',
  },
  {
    question: 'How many masterclasses and experts are involved?',
    answer:
      'As many as we can bring in, across different niches: self-healing, leadership, storytelling, mindfulness, and self-expression and voice.',
  },
  {
    question: 'How many people are in the program?',
    answer: 'A small group of 8 to 10, hand-picked and curated. Almas personally interviews each person.',
  },
  {
    question: 'When is the next cohort, and how do I apply?',
    answer:
      'The cohort starts on 1 February 2027. It is probably the last fully live cohort with Almas, as future cohorts will be a hybrid of recorded and live sessions.',
  },
];

export const INVITATION_PARAGRAPHS = [
  'I have had the privilege of working with some of the most accomplished people. Over the years I noticed that they were looking for something more, beyond business and beyond their identity as a business owner. They wanted something that truly belonged to them.',
  'A lot of public speaking and personal branding programs focus only on marketing and what will sell. Very few do the soul work. With the healing and soul work we do, we free you up, heal and free your voice, and then take that purposeful voice out into the world to create a large impact, an authentic identity and real thought leadership. When you start doing this, the energy reaches every area of your life. Your relationships improve, your business improves, you feel good on the inside, you are happier, and you live a more fulfilled life.',
  'This program has created so much joy in people’s lives, and it is helping them take their mission and purpose out into the world. I want to reach more people like you.',
];

export const CONTACT = {
  phone: '+91 98206 26965',
  email: 'coachalmas@gmail.com',
};
