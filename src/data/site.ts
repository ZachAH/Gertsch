import {
  Axe,
  Building2,
  Pickaxe,
  Trees,
  Truck,
  Waypoints,
  type LucideIcon,
} from 'lucide-react';

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export type Project = {
  id: number;
  title: string;
  location: string;
  acreage: string;
  type: string;
  image: string;
};

export type EquipmentItem = {
  title: string;
  summary: string;
  icon: LucideIcon;
};

export const stats = [
  { label: 'Acres Cleared', value: '18,500+' },
  { label: 'States Worked', value: '14' },
  { label: 'Years Experience', value: '22' },
];

export const services: Service[] = [
  {
    id: 'logging',
    title: 'Commercial Logging',
    description:
      'Production-focused timber harvesting for commercial tracts, industrial ownership groups, and long-horizon land management programs. We mobilize crews and equipment to keep volume moving without compromising access, schedule, or site control.',
    icon: Trees,
  },
  {
    id: 'clearing',
    title: 'Large Scale Land Clearing',
    description:
      'Clearing operations built for utility corridors, development sites, right-of-way expansion, and major acreage transitions. Our crews are equipped to work fast across rough terrain while coordinating with broader project schedules on active jobsites.',
    icon: Pickaxe,
  },
  {
    id: 'timber-sales',
    title: 'Timber Sales',
    description:
      'Strategic timber sale support for owners and partners who need dependable execution, clean communication, and real operational capacity. We understand how to align harvesting objectives with market conditions, haul logistics, and downstream delivery.',
    icon: Axe,
  },
  {
    id: 'onsite',
    title: 'On-Site Project Work',
    description:
      'For remote or multi-week jobs, we stay where the work is and keep production on site. That means reliable field coordination, continuous progress, and a contractor who is prepared for the realities of complex, large-footprint operations.',
    icon: Waypoints,
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: 'Timber Harvest & Haul Coordination',
    location: 'Hattiesburg, Mississippi',
    acreage: '2,400 Acres',
    type: 'Commercial Logging',
    image:
      'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    title: 'Development Tract Clearing',
    location: 'Knoxville, Tennessee',
    acreage: '1,150 Acres',
    type: 'Large Scale Land Clearing',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    title: 'Right-of-Way Expansion Package',
    location: 'Cedar Rapids, Iowa',
    acreage: '780 Acres',
    type: 'On-Site Project Work',
    image:
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 4,
    title: 'Municipal Watershed Clearing',
    location: 'Bozeman, Montana',
    acreage: '1,960 Acres',
    type: 'Large Scale Land Clearing',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 5,
    title: 'Managed Timber Yield Program',
    location: 'Eugene, Oregon',
    acreage: '3,100 Acres',
    type: 'Timber Sales',
    image:
      'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 6,
    title: 'Utility Corridor Clearing',
    location: 'Abilene, Texas',
    acreage: '1,420 Acres',
    type: 'On-Site Project Work',
    image:
      'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&w=900&q=80',
  },
];

export const equipment: EquipmentItem[] = [
  {
    title: 'Tracked Harvesting Fleet',
    summary: 'Production equipment configured for high-volume timber removal across demanding terrain.',
    icon: Truck,
  },
  {
    title: 'Clearing Support Units',
    summary: 'Support machines and transport capacity built to maintain pace across broad, active sites.',
    icon: Building2,
  },
  {
    title: 'Mobilization Logistics',
    summary: 'Crew, fuel, service, and staging systems ready for multi-state deployment and extended stays.',
    icon: Waypoints,
  },
];

export const contactDetails = {
  phone: '(555) 280-1842',
  email: 'projects@gertschallseasons.com',
};
