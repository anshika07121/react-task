import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchSingleProduct, updateProduct } from "../api/productsApi";
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import "../css/editProduct.css";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: product, isLoading } = useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchSingleProduct(id)
  });

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    if (product) {
      setTitle(product.title);
      setPrice(product.price);
    }
  }, [product]);

  const updateMutation = useMutation({
  mutationFn: updateProduct,
  onSuccess: (updatedProduct) => {

    queryClient.setQueryData(["product", id], updatedProduct);

    queryClient.setQueryData(["products"], (old) => {
      if (!old) return [];
      return old.map((p) =>
        p.id === Number(id) ? updatedProduct : p
      );
    });

    navigate("/products");
  }
});

  if (isLoading) return <Loader />;

  return (
    <>
      <Navbar />

      <div className="edit-container">
        <h2>Edit Product</h2>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Product Title"
        />

        <input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Product Price"
        />

        <button
          onClick={() =>
            updateMutation.mutate({
              id,
              updatedData: {
                title,
                price
              }
            })
          }
        >
          Save Changes
        </button>
      </div>
    </>
  );
};

export default EditProduct;
