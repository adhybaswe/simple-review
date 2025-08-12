import type { Review } from "../data/reviews";

export default function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="border rounded p-3 bg-white shadow">
      <div className="font-semibold">{review.name}</div>
      <div className="text-sm">Rating: {review.rating} ⭐</div>
      <div className="text-xs text-gray-600 capitalize">Status: {review.status}</div>
      <div className="flex gap-2 mt-1 flex-wrap">
        {review.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 text-xs bg-gray-200 rounded"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
