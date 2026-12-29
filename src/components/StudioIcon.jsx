// Line icons of the banner pages.
const paths = {
  arrow: 'M5 12h14M13 6l6 6-6 6',
  close: 'M6 6l12 12M18 6L6 18',
  open: 'M7 17L17 7M8 7h9v9',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4.5 20c.8-3.6 3.8-5.5 7.5-5.5s6.7 1.9 7.5 5.5',
  download: 'M12 4v11M7.5 11l4.5 4.5 4.5-4.5M4 16v3.5h16V16',
  lock: 'M6 10.5h12V20H6zM8.5 10.5V8a3.5 3.5 0 017 0v2.5',
  eye: 'M2.5 12S6 5.5 12 5.5 21.500 12 21.500 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 15a3 3 0 100-6 3 3 0 000 6z',
  search: 'M11 18a7 7 0 100-14 7 7 0 000 14zM16.5 16.5L21 21',
  down: 'M6 9l6 6 6-6',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  spark: 'M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z',
  gift: 'M4 9h16v4H4zM5.5 13v7h13v-7M12 9v11M12 9C9 9 7.5 7.8 7.5 6.3S10 3.5 12 9c2-5.500 4.500-4.200 4.500-2.700S15 9 12 9z',
  grid: 'M4 4h6.5v6.500H4zM13.5 4H20v6.500h-6.500zM4 13.5h6.500V20H4zM13.500 13.500H20V20h-6.500z',
  sliders: 'M4 7h16M4 12h16M4 17h16M9 5v4M15 10v4M8 15v4',
  monitor: 'M3 5h18v11H3zM8 20h8M12 16v4',
  phone: 'M7 3h10v18H7zM11 18h2',
  undo: 'M9 7L4 12l5 5M4 12h10a6 6 0 016 6',
  redo: 'M15 7l5 5-5 5M20 12H10a6 6 0 00-6 6',
  save: 'M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6',
  layout: 'M4 4h16v16H4zM4 9h16M10 9v11',
  text: 'M5 6V4h14v2M12 4v16M9 20h6',
  image: 'M4 5h16v14H4zM4 16l5-5 4 4 2-2 5 5M15.500 9.500h.01',
  shapes: 'M5 5h5v5H5zM17 4.500a3 3 0 100 6 3 3 0 000-6zM7.500 14L11 20H4zM17 14l3 3-3 3-3-3z',
  upload: 'M12 16V5M7.500 9L12 4.500 16.500 9M4 16v3.500h16V16',
  folder: 'M3 6h6l2 2.500h10V19H3z',
  fit: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
  file: 'M6 3h8l4 4v14H6zM9 14l2 2 4-4',
};

export default function StudioIcon({ name, size = 18 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
