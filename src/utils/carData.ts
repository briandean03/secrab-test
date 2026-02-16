export const carData = {
  Toyota: {
    Camry: ['2.5L 4-cylinder', '3.5L V6'],
    Corolla: ['1.8L 4-cylinder', '2.0L 4-cylinder'],
    RAV4: ['2.5L 4-cylinder', '2.5L Hybrid']
  },
  Honda: {
    Civic: ['1.5L Turbo', '2.0L 4-cylinder'],
    Accord: ['1.5L Turbo', '2.0L Turbo', 'Hybrid'],
    'CR-V': ['1.5L Turbo', '2.0L Hybrid']
  },
  Ford: {
    'F-150': ['2.7L EcoBoost', '3.5L EcoBoost', '5.0L V8'],
    Mustang: ['2.3L EcoBoost', '5.0L V8'],
    Explorer: ['2.3L EcoBoost', '3.0L EcoBoost', '3.3L Hybrid']
  }
} as const;