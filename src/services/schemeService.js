import schemesData from '../data/schemes.json';

export function getAllSchemes() {
  return schemesData;
}

export function getSchemeById(id) {
  return schemesData.find((s) => s.id === id) || null;
}

