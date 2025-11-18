import { useEffect, useState } from "react";
import ProductList from "../components/Products/ProductList";
import axios from "axios";

const Products = () => {
   const [products, setProducts] = useState([]);
   // Fetch products
   const fetchProducts = async () => {
      try {
         const res = await axios.get("http://localhost:5000/api/v1/products");
         setProducts(res.data.products || []);
      } catch (error) {
         console.log(error);
      }
   };

   useEffect(() => {
      fetchProducts();
   }, []);
   return <ProductList products={products} />;
};

export default Products;
