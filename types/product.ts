export type ProductListItem = {
  id: number;
  title: string;
  category: string;
  price: number;
  rating: number;
  brand?: string;
  stock: number;
  thumbnail?: string;
  discountPercentage: number;
  availabilityStatus?: string;
};

export type ProductReview = {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
};

export type ProductDimensions = {
  width: number;
  height: number;
  depth: number;
};

export type ProductDetail = ProductListItem & {
  description: string;
  tags: string[];
  sku: string;
  weight: number;
  dimensions: ProductDimensions;
  warrantyInformation: string;
  shippingInformation: string;
  returnPolicy: string;
  minimumOrderQuantity: number;
  images: string[];
  reviews: ProductReview[];
};

export type ProductCategory = {
  slug: string;
  name: string;
  url: string;
};

export type ProductFilters = {
  query: string;
  category: string;
  page: number;
};

export type ProductSearchParams = Record<
  string,
  string | string[] | undefined
>;
