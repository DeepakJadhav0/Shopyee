import { useEffect } from "react";
import ProductCard from "./ProductCard";
import { useDispatch, useSelector } from "react-redux";
import { FetchApi } from "../../store/ProductSlice/productSlice";
import SkeletonCard from "./SkeletonCard";

export default function ProductsPage() {
  const Products = useSelector((state) => state.products);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(FetchApi());
  }, [dispatch]);

  return (
    <div className="flex w-screen justify-center px-4 my-10 sm:px-6 md:px-10 lg:px-16">
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 justify-items-center">

        {Products.status === "Loading"
        ? Array.from({length : 6},(_ , i)=>{
          return < SkeletonCard key={i}/>
        })
        : Products.items?.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </section>
    </div>
  );
}
