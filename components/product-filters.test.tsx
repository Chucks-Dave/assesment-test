import { act, fireEvent, render, screen } from "@testing-library/react";
import { ProductFilters } from "@/components/product-filters";

const { replaceMock } = vi.hoisted(() => ({
  replaceMock: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useRouter: () => ({
    replace: replaceMock,
  }),
}));

const categories = [
  {
    slug: "smartphones",
    name: "Smartphones",
    url: "https://dummyjson.com/products/category/smartphones",
  },
  {
    slug: "furniture",
    name: "Furniture",
    url: "https://dummyjson.com/products/category/furniture",
  },
];

describe("ProductFilters", () => {
  beforeEach(() => {
    replaceMock.mockReset();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it(
    "debounces search updates before replacing the URL",
    async () => {
    render(
      <ProductFilters
        categories={categories}
        query=""
        category=""
        resultCount={24}
        totalCount={194}
      />,
    );

    fireEvent.change(screen.getByRole("searchbox", { name: "Search catalog" }), {
      target: { value: "phone" },
    });

    await act(async () => {
      vi.advanceTimersByTime(399);
    });
    expect(replaceMock).not.toHaveBeenCalled();

    await act(async () => {
      vi.advanceTimersByTime(1);
    });
    expect(replaceMock).toHaveBeenCalledWith("/?q=phone", {
      scroll: false,
    });
    },
    10000,
  );

  it("applies category changes immediately and keeps search state intact", () => {
    render(
      <ProductFilters
        categories={categories}
        query="apple"
        category=""
        resultCount={24}
        totalCount={194}
      />,
    );

    fireEvent.change(screen.getByRole("combobox", { name: "Category" }), {
      target: { value: "smartphones" },
    });

    expect(replaceMock).toHaveBeenCalledWith(
      "/?q=apple&category=smartphones",
      {
        scroll: false,
      },
    );
  });
});
