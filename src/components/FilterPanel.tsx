import { useState } from "react";

type Props = {
  rating: number | null;
  setRating: (r: number | null) => void;
  sort: string;
  setSort: (s: string) => void;
  tags: string[];
  setTags: (tags: string[]) => void;
};

const availableTags = ["UI", "UX", "Performance", "Backend", "Frontend", "Bug"];

export default function FilterPanel({ rating, setRating, sort, setSort, tags, setTags }: Props) {
  const [open, setOpen] = useState(false);

  const toggleTag = (tag: string) => {
    setTags(
      tags.includes(tag) ? tags.filter((t) => t !== tag) : [...tags, tag]
    );
  };

  return (
    <div className="mb-4">
      <button
        className="bg-gray-300 px-3 py-1 rounded"
        onClick={() => setOpen(!open)}
      >
        {open ? "Hide Filters" : "Show Filters"}
      </button>

      {open && (
        <div className="mt-3 p-4 border rounded bg-gray-50">
          <div className="mb-3">
            <label className="block font-semibold">Filter by Rating:</label>
            <select
              value={rating ?? ""}
              onChange={(e) => setRating(e.target.value ? Number(e.target.value) : null)}
              className="border rounded px-2 py-1"
            >
              <option value="">All</option>
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>{r} Stars</option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            <label className="block font-semibold">Sort:</label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="border rounded px-2 py-1"
            >
              <option value="az">Name A–Z</option>
              <option value="za">Name Z–A</option>
              <option value="id-asc">ID Ascending</option>
              <option value="id-desc">ID Descending</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-1">Filter by Tags:</label>
            <div className="flex flex-wrap gap-2">
              {availableTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-2 py-1 rounded border ${
                    tags.includes(tag) ? "bg-blue-500 text-white" : "bg-white"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
