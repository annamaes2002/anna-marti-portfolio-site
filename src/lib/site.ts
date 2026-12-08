// Prefixes files in public/ with the Vite base path, so links work when the site is served from a subpath.
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const CV_URL = asset('anna-marti-estape-cv.pdf');
export const EMAIL = 'annamaes2002@gmail.com';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/anna-marti-estape';
