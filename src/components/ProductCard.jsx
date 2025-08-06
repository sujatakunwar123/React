// import React from "react";
// import './ProductCard.css'; // Optional if you want styling

// const ProductCard = ({ product }) => {
//   return (
//     <div className="product-card">
//       <img src={product.image} alt={product.title} />
//       <h3>{product.title}</h3>
//       <p>Rs. {product.price}</p>
//       <p>Discount: {product.discount}%</p>
//       <p>Rating: {product.rating} ⭐ ({product.reviews} reviews)</p>
//     </div>

//   );
// };

// export default ProductCard;
// import './ProductCard.css';

// function ProductCard({ title, price, image }) {
//   return (
//     <div className="product-card">
//       <img src={image} alt={title} className="product-img" />
//       <h3>{title}</h3>
//       <p className="price">Rs. {price}</p>
//       <p className="description">{description}</p>
//       <button className="buy-btn">Buy Now</button>
//     </div>
//   );
// }

// export default ProductCard;
import React from "react";
import "./ProductCard.css";

const ProductCard = ({ title, price, image, description }) => {
  return (
    <div className="product-card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p className="desc">{description}</p>
      <p><strong>Rs.</strong> {price}</p>
    <p className="rating">Rating: 4.5 ⭐ (100 reviews)</p>
      <button>Guys Buy Now</button>
    </div>
  );
};

export default ProductCard;

