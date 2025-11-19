export interface FeaturedModel {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  price: number;
  chips: string[];
  slug: string;
}

export const featuredModels: FeaturedModel[] = [
  {
    id: 'single-bay',
    title: 'Single-bay carport',
    subtitle: 'For 1 car · Metal roof',
    image: '/single_bay_carport.webp',
    price: 1000,
    chips: ['1 car', 'Metal roof', 'Install 1 day'],
    slug: 'single-bay',
  },
  {
    id: 'double-bay',
    title: 'Double-bay carport',
    subtitle: 'For 2 cars · Metal roof',
    image: '/double_bay_carport.webp',
    price: 2000,
    chips: ['2 cars', 'Metal roof', 'Install 1–2 days'],
    slug: 'double-bay',
  },
  {
    id: 'single-bay-pv',
    title: 'Single-bay carport with PV modules',
    subtitle: 'PV roof · EV-ready',
    image: '/single_bay_pv.webp',
    price: 3000,
    chips: ['1 car', 'PV roof', 'Optional EV charging'],
    slug: 'single-bay-pv',
  },
  {
    id: 'bin-shelter',
    title: 'Bin shelter',
    subtitle: '3–4 bins · Cladded',
    image: '/bin_shelter.webp',
    price: 1500,
    chips: ['3–4 bins', 'Cladded', 'Lockable door'],
    slug: 'bin-shelters',
  },
];

