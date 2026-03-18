import { useState, useEffect, useCallback } from 'react';
import { projectService, serviceService, contactService } from '../services';

export function useProjects(category = 'all') {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    setLoading(true);
    projectService.getAll(category)
      .then(r => setProjects(r.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [category]);

  return { projects, loading };
}

export function useServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    serviceService.getAll()
      .then(r => setServices(r.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return { services, loading };
}

// ─── Admin hooks ──────────────────────────────────────────────────────────────

export function useAdminProjects(filters = {}) {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const r = await projectService.adminGetAll(filters);
      setData(r.data);
    } finally { setLoading(false); }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(filters)]);

  useEffect(() => { fetchData(); }, [fetchData]);
  return { data, loading, refetch: fetchData };
}

export function useAdminContacts(filters = {}) {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const r = await contactService.adminGetAll(filters);
      setData(r.data);
    } finally { setLoading(false); }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(filters)]);

  useEffect(() => { fetchData(); }, [fetchData]);
  return { data, loading, refetch: fetchData };
}

export function useAdminStats() {
  const [stats, setStats]     = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    contactService.adminStats()
      .then(r => setStats(r.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return { stats, loading };
}
