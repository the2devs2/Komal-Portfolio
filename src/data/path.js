// Prefix for internal links, needed when the site lives in a sub-folder such as /Komal-Portfolio/.
export const path = (p) => import.meta.env.BASE_URL.replace(/\/$/, '') + p;
