export type ProjectCategory = 'Feature Film' | 'Short Film' | 'Series' | 'TV & Broadcast' | 'Commercial' | 'Music Video';

export interface ProjectVideo {
  platform: 'youtube' | 'tiktok' | 'instagram' | 'vimeo' | 'direct';
  url: string;
  label: string;
  previewSrc?: string;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  client: string | null;
  role: string;
  year?: string;
  description: string;
  posterUrl?: string;
  previewVideoUrl?: string;
  externalUrl?: string;
  externalPlatform?: 'youtube' | 'tiktok' | 'instagram' | 'vimeo' | 'web';
  gallery?: string[];
  videos: ProjectVideo[];
  featured?: boolean;
  order?: number;
  tags?: string[];
}

export interface ProductionStill {
  id: string;
  imageUrl: string;
  title: string;
  project?: string;
  aspect?: 'landscape' | 'portrait' | 'square';
}

export interface BrandLogo {
  id: string;
  name: string;
  logoUrl: string;
  category: 'ph' | 'brand' | 'tv';
}

export type FilmographyType = 
  | 'Short Film' 
  | 'Feature Film'
  | 'Series' 
  | 'Infotainment'
  | 'TV Program'
  | 'Mini Series'
  | 'Music Video' 
  | 'Commercial' 
  | 'Campaign'
  | 'Company Profile'
  | 'Documentary';

export interface FilmographyEntry {
  id: string;
  title: string;
  role: string;
  productionHouse: string;
  type: FilmographyType;
}

export interface ProfileData {
  name: string;
  tagline: string;
  bio: string;
  avatarUrl: string;
  roles: string[];
  location: string;
  contact: {
    email: string;
    instagram: string;
  };
}

export interface PortfolioData {
  profile: ProfileData;
  projects: Project[];
  filmography: FilmographyEntry[];
  productionStills: ProductionStill[];
  logos: BrandLogo[];
}
