import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../api/productsApi";
import { useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import Error from "../components/Error";
import Navbar from "../components/Navbar";
import "../css/product.css";


const Products = () => {
  const navigate = useNavigate();

  const { data, isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
    staleTime: Infinity,
    refetchOnWindowFocus: false
  });

  if (isLoading) return <Loader />;
  if (error) return <Error message="Error fetching products" />;

  return (
    <>
      <Navbar />

      <div className="grid">
        {data.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            onClick={() => navigate(`/products/${p.id}`)}
          />
        ))}
      </div>
    </>
  );
};

export default Products;
