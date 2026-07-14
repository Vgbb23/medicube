import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  buildTrackingSearch,
  captureAndPersistTrackingParams,
  getStoredTrackingParams,
} from '../utils/utm';

/**
 * Em todas as rotas: captura UTMs da URL, persiste e recoloca na query
 * quando a navegação interna limparía os parâmetros.
 */
export default function UtmTracker() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    captureAndPersistTrackingParams();

    const stored = getStoredTrackingParams();
    if (!Object.keys(stored).length) return;

    const nextSearch = buildTrackingSearch(location.search);
    const currentSearch = location.search || '';
    if (nextSearch && nextSearch !== currentSearch) {
      navigate(
        { pathname: location.pathname, search: nextSearch, hash: location.hash },
        { replace: true }
      );
    }
  }, [location.pathname, location.search, location.hash, navigate]);

  return null;
}
