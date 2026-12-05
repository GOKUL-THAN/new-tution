const LANGUAGE_REGIONS = {
  japanese: 'Japan',
  french: 'France, Belgium, Switzerland, Canada, and many African countries',
  german: 'Germany, Austria, Switzerland, Liechtenstein, Luxembourg, and parts of Belgium',
} as const;

function isLanguageSlug(slug: string): slug is keyof typeof LANGUAGE_REGIONS {
  return Object.prototype.hasOwnProperty.call(LANGUAGE_REGIONS, slug);
}

export function getLanguageRegion(slug: string): string | undefined {
  return isLanguageSlug(slug) ? LANGUAGE_REGIONS[slug] : undefined;
}
