// Pages with the floating header and green footer of the home page.
export const newLook = (pathname) => ['/', '/about', '/contact', '/my-cvs'].includes(pathname) || pathname.startsWith('/tools/banner');
