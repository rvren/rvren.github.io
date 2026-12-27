/** Every screen is kept at two sizes: name.webp and, at half the width, name-sm.webp. */
export const smallOf = (src: string) => src.replace(/\.webp$/, "-sm.webp");
