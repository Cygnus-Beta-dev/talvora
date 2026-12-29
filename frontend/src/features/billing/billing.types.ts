export type Invoice = {
  id: string;
  amount: number;
  status: "PAID" | "OPEN";
  issuedAt: string;
};
