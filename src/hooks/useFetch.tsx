import { useEffect, useState } from "react";
import { api } from "../api";

interface IParams {
  limit?: number;
  skip?: number;
}

export const useFetch = <T extends { id: string | number }>(
  endpoint: string,
  params?: IParams
) => {
  const [data, setData] = useState<T[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setLoading(true);
    api
      .get<T[]>(endpoint, { params })
      .then((res) => setData(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [endpoint, JSON.stringify(params)]);

  const create = async (item: Omit<T, "id">) => {
    try {
      const res = await api.post<T>(endpoint, item);
      setData((prev) => [...prev, res.data]);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const update = async (id: string | number, updates: Partial<T>) => {
    try {
      const res = await api.put<T>(`${endpoint}/${id}`, updates);
      setData((prev) =>
        prev.map((item) => (item.id === id ? res.data : item))
      );
    } catch (err: any) {
      setError(err.message);
    }
  };

  const remove = async (id: string | number) => {
    try {
      await api.delete(`${endpoint}/${id}`);
      setData((prev) => prev.filter((item) => item.id !== id));
    } catch (err: any) {
      setError(err.message);
    }
  };

  return { data, loading, error, create, update, remove };
};
