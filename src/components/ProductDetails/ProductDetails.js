import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./ProductDetails.css";
import { getProductId } from "../../ApiService/api";

function ProductDetails() {
  const { id } = useParams();
  const [productDetails, setProductDetails] = useState({});
  useEffect(() => {
    const fetchProductDetails = async () => {
      const data = await getProductId(id);
      setProductDetails(data);
    };
    fetchProductDetails();
  }, [id]);
  const handleBuyNow = () => {
    window.confirm("The product is Out of stock");
  };
  return (
    <div className="product-details-container">
      <img src={productDetails.image} alt="image" className="product-image" />
      <div className="product-info">
        <h2 className="project-title">{productDetails.title}</h2>
        <p className="product-description">{productDetails.description}</p>
        <p className="product-price">$ {productDetails.price}</p>
        <button className="buy-now-button" onClick={handleBuyNow}>
          Buy Now
        </button>
        <Link to="/">
          <button className="go-back-home-button">Go back </button>
        </Link>
      </div>
    </div>
  );
}

export default ProductDetails;
