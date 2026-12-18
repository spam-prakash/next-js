// import { Children } from "react";
import Navbar from "./Navbar";

const ProductLayout=({children}: LayoutProps<"/">)=>{
    return (
    <>
      <Navbar />
      {children}
    </>
  );
}

export default ProductLayout