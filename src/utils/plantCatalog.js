const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=80';

const CATEGORY_IMAGES = {
  Climbers:
    'https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=1200&q=80',
  Flowers:
    'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=80',
  'Fruit-bearing Trees':
    'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=1200&q=80',
  'Green Landscapes':
    'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=1200&q=80',
  'Local Environmental Species':
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
  'Palm Trees':
    'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80',
  'Semi-Palm Trees':
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
  'Soil Covers':
    'https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=1200&q=80',
  'Trees and Bushes':
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80',
};

const CATEGORY_PROFILES = {
  Climbers: {
    sun: 'Full sun to filtered light',
    water: 'Moderate irrigation',
    soil: 'Well-drained support beds',
    use: 'Pergolas, screens, boundary softening',
    maintenance: 'Train and prune seasonally',
    resilience: 'Good vertical coverage',
    tags: ['screening', 'vertical-garden', 'shade-structure'],
    description:
      'A useful climber for adding shade, vertical texture, and softer edges to built landscape elements.',
  },
  Flowers: {
    sun: 'Morning sun',
    water: 'Regular irrigation',
    soil: 'Prepared seasonal beds',
    use: 'Seasonal color, entrances, focal beds',
    maintenance: 'Refresh by season',
    resilience: 'High visual impact',
    tags: ['seasonal-color', 'arrival-zone', 'ornamental'],
    description:
      'A strong ornamental choice for high-visibility beds, hospitality entrances, and residential garden accents.',
  },
  'Fruit-bearing Trees': {
    sun: 'Full sun',
    water: 'Deep scheduled irrigation',
    soil: 'Fertile, well-drained soil',
    use: 'Edible gardens, family landscapes, courtyards',
    maintenance: 'Prune and feed annually',
    resilience: 'Productive landscape value',
    tags: ['edible-garden', 'shade', 'courtyard'],
    description:
      'A productive tree option that brings shade, seasonal interest, and edible value to private and community gardens.',
  },
  'Green Landscapes': {
    sun: 'Full sun to part shade',
    water: 'Managed irrigation',
    soil: 'Prepared landscape soil',
    use: 'Lawns, green corridors, visual cooling',
    maintenance: 'Routine care program',
    resilience: 'Comfort and cooling',
    tags: ['cooling', 'ground-plane', 'softscape'],
    description:
      'A landscape layer suited to softening hardscape, improving visual comfort, and creating usable green areas.',
  },
  'Local Environmental Species': {
    sun: 'Full sun',
    water: 'Low water once established',
    soil: 'Sandy or native soils',
    use: 'Native planting, restoration, resilient streetscapes',
    maintenance: 'Low ongoing maintenance',
    resilience: 'Heat and drought ready',
    tags: ['native', 'low-water', 'resilient'],
    description:
      'A regional species suited to climate-aware planting palettes, native landscape character, and durable public realm work.',
  },
  'Palm Trees': {
    sun: 'Full sun',
    water: 'Moderate deep watering',
    soil: 'Well-drained sandy loam',
    use: 'Avenues, pool edges, resort landscapes',
    maintenance: 'Frond cleaning as required',
    resilience: 'Architectural canopy',
    tags: ['avenue', 'resort', 'architectural'],
    description:
      'A strong architectural planting choice for formal avenues, resort settings, and premium garden compositions.',
  },
  'Semi-Palm Trees': {
    sun: 'Full sun to part shade',
    water: 'Moderate irrigation',
    soil: 'Well-drained planting beds',
    use: 'Feature planting, courtyards, pool surrounds',
    maintenance: 'Light grooming',
    resilience: 'Tropical structure',
    tags: ['feature-plant', 'courtyard', 'tropical'],
    description:
      'A structural accent for gardens that need tropical texture without the scale of a full palm avenue.',
  },
  'Soil Covers': {
    sun: 'Full sun to part shade',
    water: 'Low to moderate irrigation',
    soil: 'Free-draining topsoil',
    use: 'Slope binding, bed edges, weed suppression',
    maintenance: 'Trim edges periodically',
    resilience: 'Fast surface coverage',
    tags: ['groundcover', 'erosion-control', 'bed-edge'],
    description:
      'A ground layer for finished planting beds, slope coverage, and tidy transitions between hardscape and shrubs.',
  },
  'Trees and Bushes': {
    sun: 'Full sun',
    water: 'Moderate to low irrigation',
    soil: 'Well-drained landscape soil',
    use: 'Shade structure, privacy, mass planting',
    maintenance: 'Shape as design requires',
    resilience: 'Durable framework planting',
    tags: ['shade', 'privacy', 'framework'],
    description:
      'A dependable framework plant for shade, privacy, massing, and long-term structure in professional landscapes.',
  },
};

const DEFAULT_PROFILE = {
  sun: 'Site dependent',
  water: 'Confirm by specification',
  soil: 'Prepared landscape soil',
  use: 'General landscape planting',
  maintenance: 'Standard care program',
  resilience: 'Project dependent',
  tags: ['landscape', 'planting'],
  description:
    'A catalog species ready to be evaluated against the project brief, climate exposure, and maintenance program.',
};

function slugify(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function buildPlantKey(plant) {
  const parts = [
    slugify(plant.category || 'plant'),
    slugify(plant.sectionRef || 'section'),
    slugify(plant.scientificName || plant.commonName || 'species'),
    String(plant.id ?? '0'),
  ].filter(Boolean);

  return parts.join('__');
}

export function normalizePlant(plant, index) {
  const category = plant.category || 'General Planting';
  const profile = CATEGORY_PROFILES[category] || DEFAULT_PROFILE;
  const uid = buildPlantKey(plant);
  const tags = Array.isArray(plant.tags) && plant.tags.length > 0 ? plant.tags : profile.tags;

  return {
    ...plant,
    category,
    uid,
    sourceIndex: index,
    originalId: plant.id,
    commonName: plant.commonName || 'Unnamed species',
    scientificName: plant.scientificName || 'Scientific name pending',
    arabicName: plant.arabicName || '',
    family: plant.family || 'Family pending',
    sectionRef: plant.sectionRef || '',
    image: plant.image || CATEGORY_IMAGES[category] || DEFAULT_IMAGE,
    sun: plant.sun || profile.sun,
    water: plant.water || profile.water,
    soil: plant.soil || profile.soil,
    description: plant.description || profile.description,
    tags,
    landscapeUse: profile.use,
    maintenance: profile.maintenance,
    resilience: profile.resilience,
  };
}

export function sanitizeFavoriteKeys(value, plants = []) {
  const stored = Array.isArray(value) ? value : [];
  const validKeys = new Set(plants.map((plant) => plant.uid));

  return stored
    .filter((key) => typeof key === 'string' && key.includes('__'))
    .filter((key, index, all) => all.indexOf(key) === index)
    .filter((key) => validKeys.size === 0 || validKeys.has(key));
}

export function getPlantCode(plant) {
  const id = String(plant.originalId ?? plant.sourceIndex + 1).padStart(2, '0');
  return `${plant.sectionRef || 'SPEC'}-${id}`;
}

export function getCategoryImage(category) {
  return CATEGORY_IMAGES[category] || DEFAULT_IMAGE;
}
