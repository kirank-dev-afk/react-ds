import axios from "axios";

const API_URL = "http://localhost:5000";

export function getMediaId(item) {
  return item?._id || item?.id || item?.name;
}

export async function fetchAllMedia() {
  const [movies, series] = await Promise.all([
    axios.get(`${API_URL}/movies`).then((res) => res.data).catch(() => []),
    axios
      .get(`${API_URL}/series`)
      .then((res) => res.data.map((item) => ({ type: "series", ...item })))
      .catch(() => []),
  ]);

  const seen = new Set();
  return [...movies, ...series].filter((item) => {
    const id = getMediaId(item);
    if (!id || seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}

export function loadMyList() {
  try {
    const saved = localStorage.getItem("myList");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function toggleMyList(prevList, item) {
  const id = getMediaId(item);
  if (!id) return prevList;
  const updated = prevList.includes(id)
    ? prevList.filter((savedId) => savedId !== id)
    : [...prevList, id];
  localStorage.setItem("myList", JSON.stringify(updated));
  return updated;
}

export function getMediaRoute(item, autoPlay = false) {
  return {
    pathname: item?._id ? `/movies/${item._id}` : "/movies",
    state: { movie: item, autoPlay },
  };
}
