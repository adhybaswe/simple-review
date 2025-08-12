import { useState } from "react";
import SelectorBar from "./components/SelectorBar";
import FilterPanel from "./components/FilterPanel";
import ReviewList from "./components/ReviewList";
import Pagination from "./components/Pagination";
import { reviews } from "./data/reviews";

export default function App() {
  const [status, setStatus] = useState("all");
  const [rating, setRating] = useState<number | null>(null);
  const [sort, setSort] = useState("az");
  const [tags, setTags] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const perPage = 3;

  let filtered = reviews;

  if (status !== "all") {
    filtered = filtered.filter((r) => r.status === status);
  }

  if (rating) {
    filtered = filtered.filter((r) => r.rating === rating);
  }

  if (tags.length > 0) {
    filtered = filtered.filter((r) => tags.every((t) => r.tags.includes(t)));
  }

  if (sort === "az") filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "za") filtered = [...filtered].sort((a, b) => b.name.localeCompare(a.name));
  if (sort === "id-asc") filtered = [...filtered].sort((a, b) => a.id - b.id);
  if (sort === "id-desc") filtered = [...filtered].sort((a, b) => b.id - a.id);

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Reviews</h1>

      <SelectorBar selected={status} onChange={(val) => { setStatus(val); setPage(1); }} />
      <FilterPanel
        rating={rating}
        setRating={(val) => { setRating(val); setPage(1); }}
        sort={sort}
        setSort={(val) => { setSort(val); setPage(1); }}
        tags={tags}
        setTags={(val) => { setTags(val); setPage(1); }}
      />

      {tags.length > 0 && (
        <div className="mb-3 flex gap-2 flex-wrap">
          {tags.map((t) => (
            <span key={t} className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-sm">
              {t}
            </span>
          ))}
        </div>
      )}

      <ReviewList data={paginated} />
      <Pagination page={page} totalPages={totalPages} onChange={(p) => setPage(p)} />
    </div>
  );
}
