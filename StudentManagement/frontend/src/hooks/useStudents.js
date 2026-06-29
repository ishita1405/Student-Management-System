
import { useCallback, useEffect, useState } from "react";
import { getStudents, deleteStudent as deleteStudentRequest } from "../services/studentApi";

/**
 * Fetches a page of students from the API based on the given filters,
 * and exposes loading / error state plus a refetch helper.
 */
export default function useStudents(filters) {
  const [students, setStudents] = useState([]);
  const [meta, setMeta] = useState({ total: 0, totalPages: 1, page: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await getStudents(filters);
      setStudents(res.data);
      setMeta({ total: res.total, totalPages: res.totalPages, page: res.page });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(filters)]);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  async function removeStudent(id) {
    await deleteStudentRequest(id);
    await fetchStudents();
  }

  return { students, meta, loading, error, refetch: fetchStudents, removeStudent };
}
