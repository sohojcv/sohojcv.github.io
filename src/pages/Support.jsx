import { useT } from '../components/i18n.jsx';
import { SUPPORT_URL } from '../core/support.js';

export default function Support() {
  const tr = useT();
  return (
    <div className="wrap prose">
      <h1>{tr('Support SohojCV')}</h1>
      <p>{tr('SohojCV is free to use. If it helped you, you can support it.')}</p>
      <p>{tr('Your support helps pay for a domain and new templates.')}</p>
      <p>{tr('Support is optional. All features stay free.')}</p>
      <p><a className="btn btn-primary" href={SUPPORT_URL} target="_blank" rel="noopener noreferrer">{tr('Support on SupportKori')}</a></p>
      <p className="muted">{tr('The payment is handled by SupportKori on its own website.')}</p>
    </div>
  );
}
