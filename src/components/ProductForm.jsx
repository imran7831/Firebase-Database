import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addProduct } from "../features/productSlice";
import { TextField } from "@mui/material";

function ProductForm() {
  const dispatch = useDispatch();

  const [product, setProduct] = useState({
    name: "",
    category: "",
    price: "",
    stock: ""
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addProduct(product));
    setProduct({ name: "", category: "", price: "", stock: "" });
  };

  return (
    <div className="container">
      <h2 className="heading">Add Product</h2>

      <form onSubmit={handleSubmit}>
        <TextField
          className="input"
          label="Product Name"
          name="name"
          value={product.name}
          onChange={handleChange}
        />

        <TextField
          className="input"
          label="Category"
          name="category"
          value={product.category}
          onChange={handleChange}
        />

        <TextField
          className="input"
          label="Price"
          name="price"
          value={product.price}
          onChange={handleChange}
        />

        <TextField
          className="input"
          label="Stock"
          name="stock"
          value={product.stock}
          onChange={handleChange}
        />

        <button className="btn" type="submit">
          Add Product
        </button>
      </form>
    </div>
  );
}

export default ProductForm;