import { 
  Monitor, 
  Megaphone, 
  Video, 
  Film, 
  Briefcase,
  Smartphone,
  Globe,
  TrendingUp
} from 'lucide-react';
import { ContactInfo, Service, ServiceType } from './types';

export const CONTACT_DETAILS: ContactInfo = {
  phone: "7217898929",
  phoneDisplay: "+91 7217898929",
  email: "abhishekrathore192111@gmail.com",
  address: "Om Sai Enclave, Chipiyana, Ghaziabad, UP – 201009",
  whatsapp: "917217898929"
};

export const SERVICES: Service[] = [
  {
    id: "web-dev",
    title: ServiceType.WEB_DEV,
    description: "Modern, fast, and responsive business websites designed to convert visitors into customers.",
    icon: Monitor,
    image: "https://picsum.photos/800/600?random=1"
  },
  {
    id: "social-media",
    title: ServiceType.SOCIAL_MEDIA,
    description: "Strategic lead generation and brand growth through targeted ads and engaging content.",
    icon: Megaphone,
    image: "https://picsum.photos/800/600?random=2"
  },
  {
    id: "video-creation",
    title: ServiceType.VIDEO_CREATION,
    description: "High-impact promotional and brand-focused videos that tell your story effectively.",
    icon: Video,
    image: "https://picsum.photos/800/600?random=3"
  },
  {
    id: "video-editing",
    title: ServiceType.VIDEO_EDITING,
    description: "Professional editing for reels, ads, and campaigns to maintain a premium visual standard.",
    icon: Film,
    image: "https://picsum.photos/800/600?random=4"
  },
  {
    id: "brand-building",
    title: ServiceType.BRAND_BUILDING,
    description: "Complete digital identity creation to establish a strong, memorable market presence.",
    icon: Briefcase,
    image: "https://picsum.photos/800/600?random=5"
  }
];

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Contact', path: '/contact' },
];

export const WHY_CHOOSE_US = [
  {
    title: "Tailored for Growth",
    description: "We focus specifically on startups and growing businesses.",
    icon: TrendingUp
  },
  {
    title: "Modern Technology",
    description: "Using the latest tech stacks for fast, secure websites.",
    icon: Globe
  },
  {
    title: "Mobile First",
    description: "Optimized experiences for all devices, from phones to desktops.",
    icon: Smartphone
  }
];