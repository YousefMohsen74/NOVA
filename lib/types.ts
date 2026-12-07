export type CategoryType = {
  _id: string;
  name: string;
  slug: string;
};

export type ProductColor = {
  name: string;
  hex: string;
  stock: number;
  images: string[];
};

export type Product = {
  _id: string;
  name: string;
  description: string;

  price: number;
  originalPrice?: number;
  stock: number;

  sizes: string[];

  colors: ProductColor[];

  featured: boolean;
  newArrival: boolean;

  category: CategoryType;

  subcategory?: CategoryType;

  type?: CategoryType;
};

export type CartItem = {
  _id: string;

  product: Product | string;

  color: string;
  size: string;

  quantity: number;

  price: number;
};

export type Cart = {
  _id: string;
  user: string;

  items: CartItem[];

  createdAt?: string;
  updatedAt?: string;
};

export type OrderItem = {
  _id: string;
  product: string | Product | null;
  name: string;
  color: string;
  size: string;
  quantity: number;
  priceAtOrder: number;
};

export type ShippingAddress = {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  postalCode: string;
};


export type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";
export type PaymentStatus = "pending" | "paid" | "failed";

export type OrderUser = {
  _id: string;
  displayName?: string;
  email?: string;
};



export type Order = {
  _id: string;
  user: string | OrderUser;
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  walletPhone?: string;
  currency: "USD" | "EGP";
  subtotal: number;
  shippingCost: number;
  tax: number;
  totalAmount: number;
  status: OrderStatus;
  statusHistory: {
    status: OrderStatus;
    changedAt: string;
  }[];
  paymentStatus: PaymentStatus;
  paidAt?: string;
  createdAt: string;
  updatedAt: string;
  paypalOrderId?: string;
  paypalCaptureId?: string;
  fawryReference?: string;
};

export type OrderPagination = {
  page: number;
  limit: number;
  totalOrders: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
};

export type OrderStats = {
  totalOrders: number;
  pending: number;
  processing: number;
  shipped: number;
  delivered: number;
  cancelled: number;
};