import { CartProvider } from "@/app/context/cart-context";

export default function Providers({ children }) {
  return <CartProvider>{children}</CartProvider>;
}
