export interface Carport {
  id: string;
  title: string;
  slug: string;
  price: number | null;
  image: string;
  description?: string;
  features?: string[];
  specifications?: CarportSpecifications;
  options?: CarportOption[];
}

export interface CarportSpecifications {
  width: string;
  depth: string;
  snowLoad: string;
  windLoad: string;
  roof: string;
  warranty: string;
}

export interface CarportOption {
  title: string;
  description: string;
}

export interface Benefit {
  title: string;
  description: string;
  image: string;
}

export interface Project {
  id: string;
  title: string;
  image: string;
  meta: string;
  location?: string;
  model?: string;
}

export interface ProcessStep {
  title: string;
  description: string;
  image: string;
  step: number;
}


