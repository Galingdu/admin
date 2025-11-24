export interface DocsModel {
 productName: string;
  price: number;
  qty: number;
  amount?: number; // auto-calculated, optional
  discription?: string; // optional
  inStock?: boolean; // defaults to true
  created_date?: Date;
  _id:string // defaults to Date.now

}
