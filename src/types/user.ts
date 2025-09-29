export type HMUser = {
  uid: string;
  email: string;
  displayName?: string;
  phone?: string;
  createdAt: number;      // Date.now()
  role: "customer" | "admin";
};
