import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { fetchSingleProduct } from "../api/productsApi";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import Error from "../components/Error";
import "../css/product-detail.css";


const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: product, isLoading, error } = useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchSingleProduct(id)
  });

  const deleteMutation = useMutation({
  mutationFn: () =>
    fetch(`https://fakestoreapi.com/products/${id}`, {
      method: "DELETE"
    }).then((res) => res.json()),

  onSuccess: () => {
    queryClient.setQueryData(["products"], (old) => {
      if (!old) return [];
      return old.filter((p) => p.id !== Number(id));
    });

    queryClient.removeQueries(["product", id]);

    navigate("/products");
  }
});

  if (isLoading) return <Loader />;
  if (error) return <Error message="Failed to load product details" />;

  return (
    <>
  <Navbar />

  <div className="product-detail-container">
    
    <div className="product-detail-image">
      <img src={product.image} alt={product.title} />
    </div>

    <div className="product-detail-info">
      <h2>{product.title}</h2>
      <h3>₹ {product.price}</h3>
      <p>{product.description}</p>
      <p>⭐ {product.rating?.rate ?? "N/A"} ({product.rating?.count ?? 0})</p>

      <div className="product-actions">
        <button className="edit-btn" onClick={() => navigate(`/products/edit/${id}`)}>Edit</button>

        <button
          onClick={() => deleteMutation.mutate()}
          style={{ marginLeft: "10px", background: "red", color: "white" }}
        >
          Delete
        </button>
      </div>
    </div>
  </div>
</>
  );
};

export default ProductDetail;
