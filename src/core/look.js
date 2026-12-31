// Pages with the floating header and green footer of the home page, the CV editor included.
export const newLook = (pathname) => ['/', '/about', '/contact', '/my-cvs', '/services', '/templates', '/tools/photo', '/tools/passport', '/tools/ats', '/tools/summary', '/tools/cover-letter'].includes(pathname) || pathname.startsWith('/tools/banner') || pathname.startsWith('/editor/');
