import type { Review } from "../data/reviews";
import ReviewCard from "./ReviewCard";

export default function ReviewList({ data }: { data: Review[] }) {
  if (!data.length) {
    return <div className="text-gray-500">No results found.</div>;
  }

  return (
    <div className="space-y-2">
      {data.map((review) => (
        <ReviewCard key={review.id} review={review} />
      ))}
    </div>
  );
}
