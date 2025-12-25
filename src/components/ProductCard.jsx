const ProductCard = ({ product, onClick }) => {
  return (
    <div className="card" onClick={onClick}>
      <div className="image-box">
        <img src={product.image} alt={product.title} />
      </div>
      <h4>{product.title}</h4>
      <p className="price">$ {product.price}</p>
      <span className="category">{product.category}</span>
    </div>
  );
};

export default ProductCard;
