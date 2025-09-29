export type HMOrderItem = {
  productId: string;
  title: string;
  price: number;
  qty: number;
  imageUrl?: string;
};

export type HMOrder = {
  id: string;
  userId: string;          // uid з Auth
  userEmail: string;
  items: HMOrderItem[];
  total: number;
  status: "pending" | "paid" | "shipped" | "delivered" | "canceled";
  createdAt: number;       // Date.now()
};
