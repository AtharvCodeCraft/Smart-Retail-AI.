import { createContext, useContext, useState } from "react";
import useImageUpload from "../hooks/useImageUpload";

const ProductContext = createContext();

export function ProductProvider({ children }) {
  const {
    image,
    preview,
    handleImage,
  } = useImageUpload();

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  // ADD THESE
  const [history, setHistory] = useState([]);

  return (
    <ProductContext.Provider
      value={{
        image,
        preview,
        handleImage,
        prediction,
        setPrediction,
        loading,
        setLoading,
        history,
        setHistory,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProduct() {
  return useContext(ProductContext);
}