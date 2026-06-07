export interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface ProcessStep {
  number: number;
  title: string;
  description: string;
}

export interface WhyChooseUsItem {
  id: number;
  title: string;
  description: string;
  icon: string;
}
