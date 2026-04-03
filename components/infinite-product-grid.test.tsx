import { fireEvent, render, screen } from "@testing-library/react";
import { InfiniteProductGrid } from "@/components/infinite-product-grid";
import type { ProductListItem } from "@/types/product";

function createProduct(id: number): ProductListItem {
  return {
    id,
    title: `Product ${id}`,
    category: "smartphones",
    price: 100 + id,
    rating: 4.2,
    brand: "Atlas",
    stock: 30,
    thumbnail: `https://cdn.dummyjson.com/product-images/smartphones/product-${id}/thumbnail.webp`,
    discountPercentage: 10,
    availabilityStatus: "In Stock",
  };
}

describe("InfiniteProductGrid", () => {
  it(
    "reveals additional items when the manual load button is used",
    async () => {
    const products = Array.from({ length: 30 }, (_, index) =>
      createProduct(index + 1),
    );

    render(
      <InfiniteProductGrid products={products} initialVisibleCount={24} />,
    );

    expect(screen.getByText("Product 24")).toBeInTheDocument();
    expect(screen.queryByText("Product 25")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Load 6 more" }));

    expect(await screen.findByText("Product 25")).toBeInTheDocument();
    expect(
      await screen.findByText(
        "All 30 products in this result set are now visible.",
      ),
    ).toBeInTheDocument();
    },
    15000,
  );
});
