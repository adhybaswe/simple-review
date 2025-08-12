export type Review = {
  id: number;
  name: string;
  rating: number;
  status: "published" | "deleted";
  tags: string[];
};

export const reviews: Review[] = [
  { id: 1, name: "Alice Johnson", rating: 5, status: "published", tags: ["UI", "UX"] },
  { id: 2, name: "Bob Smith", rating: 4, status: "published", tags: ["Performance"] },
  { id: 3, name: "Charlie Doe", rating: 3, status: "deleted", tags: ["UI"] },
  { id: 4, name: "David Lee", rating: 2, status: "published", tags: ["Bug", "Backend"] },
  { id: 5, name: "Eva Green", rating: 5, status: "published", tags: ["Frontend", "UX"] },
  { id: 6, name: "Frank Ocean", rating: 1, status: "deleted", tags: ["Performance", "UI"] },
];
