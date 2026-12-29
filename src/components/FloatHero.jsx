import { Link } from 'react-router-dom';
import { useT } from './i18n.jsx';

// Centred hero of a career tool, with small drawings floating around the words.
// Each item: { key, art | pill, side, x, y, size, turn, far, phone: [x, y] }.
export default function FloatHero({ items, icon, badge, title, text, action, to, second, note }) {
  const tr = useT();
  // The second button scrolls to what comes after the hero.
  const scroll = (event) => event.currentTarget.closest('.tool-hero').nextElementSibling.scrollIntoView({ behavior: 'smooth' });
  return (
    <div className="tool-hero screen-only">
      <section className="hero float-hero">
        <div className="float-items" aria-hidden="true">
          {items.map((item) => (
            <span key={item.key} className={`float-item${item.far ? ' far' : ''}${item.inner ? ' inner' : ''}${item.phone ? '' : ' wide-only'}${item.phone?.[1] < 0 ? ' low' : ''}`}
              style={{
                '--x': `${item.x}%`, '--y': `${item.y}%`, '--w': item.size ? `${item.size}px` : 'auto', '--turn': `${item.turn}deg`,
                '--px': item.phone && `${item.phone[0]}%`, '--py': item.phone && `${item.phone[1] < 0 ? -item.phone[1] - 40 : item.phone[1]}px`,
              }}
              data-side={item.side}>
              <span>{item.pill ? <span className="float-pill"><i style={{ background: item.dot }} />{tr(item.pill)}</span> : item.art}</span>
            </span>
          ))}
        </div>
        <div className="hero-copy">
          <div className="float-ring" aria-hidden="true"><div>{icon}</div></div>
          <span className="pill">{tr(badge)}</span>
          <h1>{tr(title)}</h1>
          <p>{tr(text)}</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to={to}>{tr(action)}</Link>
            <button type="button" className="btn" onClick={scroll}>{tr(second)}</button>
          </div>
          <small>{tr(note)}</small>
        </div>
      </section>
    </div>
  );
}
