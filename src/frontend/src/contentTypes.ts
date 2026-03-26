// Content management types for editable church website sections

export interface HeroContent {
  churchName: string;
  subtitle: string;
  welcomeText: string;
  primaryButton: string;
  secondaryButton: string;
}

export interface ServiceTimeItem {
  id: bigint;
  day: string;
  time: string;
  serviceName: string;
  icon: string;
}

export interface EventItem {
  id: bigint;
  month: string;
  day: string;
  title: string;
  timeDesc: string;
}

export interface SermonItem {
  id: bigint;
  title: string;
  pastor: string;
  series: string;
  date: string;
}

export interface ChurchInfo {
  addressLine1: string;
  addressLine2: string;
  phone: string;
  email: string;
  aboutText: string;
}
