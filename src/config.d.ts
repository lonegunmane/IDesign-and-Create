export interface GraphicDesignSubService {
  id: string;
  title: string;
  summary: string;
}

export interface SecondaryService {
  id: string;
  title: string;
  summary: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  heroIntro: string;
  contact: {
    whatsappDisplay: string;
    whatsappNumber: string;
    whatsappDefaultMessage: string;
    email: string;
  };
  socials: {
    instagram: string;
    facebook: string;
    tiktok: string;
  };
  graphicDesignSubServices: GraphicDesignSubService[];
  services: {
    sectionIntro: string;
    featured: {
      id: string;
      title: string;
      summary: string;
      description: string;
      highlights: string[];
    };
    secondary: SecondaryService[];
  };
  about: {
    headline: string;
    lead: string;
    storyParagraphs: string[];
    values: Array<{
      title: string;
      description: string;
    }>;
  };
  workflow: WorkflowStep[];
}

export declare const siteConfig: SiteConfig;
