// Plant API configuration
export const PLANT_API_URL = 'https://api.plant.id/v2/identify';

// Plant types with their specific requirements
export const plantTypes = [
  {
    id: 'snake_plant',
    name: 'Snake Plant',
    scientificName: 'Sansevieria trifasciata',
    requirements: {
      moisture: { min: 30, max: 60 },
      temperature: { min: 18, max: 27 },
      light: { min: 500, max: 2000 },
    },
    careTips: [
      'Water only when soil is completely dry',
      'Tolerates low light conditions',
      'Prefers well-draining soil',
    ],
  },
  {
    id: 'peace_lily',
    name: 'Peace Lily',
    scientificName: 'Spathiphyllum wallisii',
    requirements: {
      moisture: { min: 60, max: 80 },
      temperature: { min: 20, max: 25 },
      light: { min: 800, max: 2000 },
    },
    careTips: [
      'Keep soil consistently moist',
      'Prefers bright, indirect light',
      'Mist leaves regularly',
    ],
  },
  {
    id: 'spider_plant',
    name: 'Spider Plant',
    scientificName: 'Chlorophytum comosum',
    requirements: {
      moisture: { min: 50, max: 70 },
      temperature: { min: 19, max: 24 },
      light: { min: 600, max: 1800 },
    },
    careTips: [
      'Water when top inch of soil is dry',
      'Prefers bright, indirect light',
      'Produces plantlets that can be propagated',
    ],
  },
  {
    id: 'succulent',
    name: 'Succulent',
    scientificName: 'Various species',
    requirements: {
      moisture: { min: 20, max: 40 },
      temperature: { min: 22, max: 30 },
      light: { min: 1000, max: 3000 },
    },
    careTips: [
      'Water sparingly, only when soil is completely dry',
      'Requires bright, direct sunlight',
      'Use well-draining soil mix',
    ],
  },
];

// Function to get plant details by ID
export const getPlantById = (id: string) => {
  return plantTypes.find(plant => plant.id === id);
};

// Function to get all plants
export const getAllPlants = () => {
  return plantTypes;
}; 