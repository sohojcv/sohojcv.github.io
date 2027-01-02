import { createContext, useContext } from 'react';

// The name on a CV. It is the page heading in the editor and in print, but a plain
// element inside thumbnails, so search engines do not read sample names as headings.
export const ThumbnailContext = createContext(false);

export default function CvName({ children }) {
  const Tag = useContext(ThumbnailContext) ? 'cv-name' : 'h1';
  return <Tag>{children}</Tag>;
}
