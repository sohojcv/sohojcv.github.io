import { useEffect, useRef, useState } from 'react';
import { ThumbnailContext } from './CvName.jsx';
import Preview from './Preview.jsx';

// Non-interactive miniature of the first page of a CV.
// A full CV is costly to draw, so it is built only when it comes near the screen.
export default function Thumbnail({ template, data }) {
  const node = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNear(true);
      observer.disconnect();
    }, { rootMargin: '300px' });
    observer.observe(node.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="thumb" ref={node} aria-hidden="true" inert>
      {near && (
        <ThumbnailContext.Provider value>
          <Preview template={template} data={data} />
        </ThumbnailContext.Provider>
      )}
    </div>
  );
}
