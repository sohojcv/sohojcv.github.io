import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useT } from './i18n.jsx';

// A small thank-you card, shown after the print dialog closes.
export default function SupportCard() {
  const tr = useT();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener('afterprint', show);
    return () => window.removeEventListener('afterprint', show);
  }, []);
  if (!open) return null;
  return (
    <aside className="support-card screen-only">
      <p>{tr('SohojCV is free to use. If it helped you, you can support it.')}</p>
      <div className="actions">
        <Link className="btn btn-primary" to="/support">{tr('Support SohojCV')}</Link>
        <button type="button" className="btn" onClick={() => setOpen(false)}>{tr('Close')}</button>
      </div>
    </aside>
  );
}
