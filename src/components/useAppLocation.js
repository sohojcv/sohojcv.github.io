import { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { toolAtAddress } from '../core/tools.js';

// The router's location, except that a tool's own address shows that tool.
export default function useAppLocation() {
  const location = useLocation();
  return useMemo(() => {
    const tool = location.pathname === '/' && toolAtAddress(window.location);
    return tool ? { ...location, pathname: tool.path } : location;
  }, [location]);
}
