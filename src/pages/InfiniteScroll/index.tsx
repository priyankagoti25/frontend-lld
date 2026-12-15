import { useCallback, useEffect, useRef, useState } from "react";
import { type ProductItem } from "./components/ProductCard";
import Products from "./components/Products";

const InfiniteScroll = () => {
  const limit = 10;
  const [page, setPage] = useState(1);
  const [products, setProducts] = useState<ProductItem[] | []>([]);
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const observerRef = useRef<HTMLDivElement | null>(null);

  const getProductData = useCallback(async () => {
    if (loading) return;
    setIsError(false);
    try {
      setLoading(true);
      const skip = (page - 1) * limit;

      const res = await fetch(
        `https://dummyjson.com/products?limit=${limit}&skip=${skip}`,
      );
      const data = await res.json();
      setProducts((prevProducts) => [...prevProducts, ...data.products]);

      setHasMore(data.products.length > 0);
    } catch (error) {
      if (error) {
        setIsError(true);
      }
    } finally {
      setLoading(false);
    }
  }, [page]);

  const srollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    getProductData();
  }, [getProductData]);

  useEffect(() => {
    const observe = new IntersectionObserver((entries) => {
      const [entry] = entries;
      if (entry.isIntersecting && !loading && hasMore) {
        setPage((page) => page + 1);
      }
    });
    if (observerRef.current) {
      observe.observe(observerRef.current);
    }

    return () => {
      observe.disconnect();
    };
  }, [loading, hasMore]);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  return (
    <>
      <Products products={products} />
      {loading && <div className="text-center font-bold">Loading...</div>}
      {isError && (
        <div className="text-center text-red-600">
          Error while fetching products
        </div>
      )}
      {hasMore && <div ref={observerRef} className="h-10" />}
      {products.length > 0 && !hasMore && (
        <div className="text-center font-bold mt-10">No more products</div>
      )}
      {isVisible && (
        <button
          onClick={srollToTop}
          className="cursor-pointer fixed right-6 bottom-6 2-50 text-xl px-4 py-2 felx items-center justify-center rounded-full bg-indigo-400"
        >
          ^
        </button>
      )}
    </>
  );
};

export default InfiniteScroll;
