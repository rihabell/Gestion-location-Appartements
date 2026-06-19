const IMAGES_BY_TYPE = {
  Studio: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
  T1: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
  T2: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
  T3: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
  Loft: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
};

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80';

export function getApartmentImage(appartement) {
  if (appartement?.image_url) {
    return appartement.image_url;
  }
  return IMAGES_BY_TYPE[appartement?.type] || DEFAULT_IMAGE;
}

export const HERO_IMAGE = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80';
