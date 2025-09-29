export type Product = {
  id: string;
  title: string;
  subtitle?: string;
  price: number;
  imageUrl: string;
  active: boolean;
  createdAt: number; // unix ms або Timestamp.toMillis()
};
