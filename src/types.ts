export type Renter = {
  name: string;
  email: string;
}

export type Car = {
  id: number;
  name: string;
  rented: boolean;
  renter?: Renter | null;
  startDate?: string;
  endDate?: string;
}