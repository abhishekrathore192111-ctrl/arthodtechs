import { LucideIcon } from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface ContactInfo {
  phone: string;
  phoneDisplay: string;
  email: string;
  address: string;
  whatsapp: string;
}

export enum ServiceType {
  WEB_DEV = "Website Development",
  SOCIAL_MEDIA = "Social Media Marketing",
  VIDEO_CREATION = "Video Creation",
  VIDEO_EDITING = "Video Editing",
  BRAND_BUILDING = "Brand Building",
}