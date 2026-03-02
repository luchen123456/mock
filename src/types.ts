export interface SubmissionLog {
  id: string;
  timestamp: string;
  title: string;
  category: string;
  price: number;
  stock: number;
  result: 'SUCCESS' | 'FAILED';
  details: string; // Product ID or Error Message
}

export interface FormData {
  title: string;
  category: string;
  price: string; // Keep as string for input handling
  stock: string; // Keep as string for input handling
  bullets: string[];
  image: File | null;
  imagePreviewUrl: string | null;
}

export const CATEGORIES = [
  "Electronics > Audio",
  "Electronics > Cameras",
  "Electronics > Computers",
  "Home & Living > Kitchen",
  "Home & Living > Furniture",
  "Home & Living > Decor",
  "Beauty > Skincare",
  "Beauty > Makeup",
  "Beauty > Hair Care",
  "Sports > Outdoor",
  "Sports > Fitness",
  "Sports > Shoes",
  "Fashion > Men",
  "Fashion > Women",
  "Fashion > Kids"
];
