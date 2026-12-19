import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import api from '../services/api';

// Load, add, edit and delete items of one backend collection (e.g. /hosts).
// A changing number added to a request so the browser cache is skipped.
export const freshStamp = () => Date.now();

const useCollection = (path, label) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const { data } = await api.get(path);
      setItems(Array.isArray(data) ? data : []);
    } catch {
      toast.error(`Could not load ${label}s`);
    } finally {
      setLoading(false);
    }
  }, [path, label]);

  useEffect(() => { load(); }, [load]);

  const save = async (id, body) => {
    try {
      if (id) await api.put(`${path}/${id}`, body);
      else await api.post(path, body);
      toast.success(id ? `${label} updated` : `${label} added`);
      load();
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || `Could not save the ${label}`);
      return false;
    }
  };

  const remove = async (id, name) => {
    if (!window.confirm(`Delete ${name || `this ${label}`}? This cannot be undone.`)) return;
    try {
      await api.delete(`${path}/${id}`);
      toast.success(`${label} deleted`);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed');
    }
  };

  return { items, loading, save, remove, reload: load };
};

export default useCollection;
