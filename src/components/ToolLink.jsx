import { Link } from 'react-router-dom';
import { tools } from '../core/tools.js';

// A link inside the app. Career tools open at their own address, which search engines can list.
export default function ToolLink({ to, ...props }) {
  const tool = tools.find((t) => t.path === to);
  if (!tool) return <Link to={to} {...props} />;
  return <a href={`${import.meta.env.BASE_URL}${tool.slug}/`} {...props} />;
}
