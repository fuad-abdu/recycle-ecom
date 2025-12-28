import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";

const Cart = () => {
  const { items, updateQuantity, removeFromCart, getTotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <ShoppingBag className="mx-auto mb-4 h-16 w-16 text-muted-foreground" />
            <h1 className="mb-4 text-2xl font-bold text-foreground">
              നിങ്ങളുടെ കാർട്ട് ശൂന്യമാണ്
            </h1>
            <p className="mb-6 text-muted-foreground">
              ഉൽപ്പന്നങ്ങൾ ബ്രൗസ് ചെയ്ത് കാർട്ടിലേക്ക് ചേർക്കുക
            </p>
            <Link
              to="/products"
              className="btn-primary inline-flex items-center gap-2 px-6 py-3 font-semibold text-primary-foreground"
            >
              <ShoppingBag className="h-5 w-5" />
              ഷോപ്പിംഗ് തുടരുക
            </Link>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />

      <main className="section-padding">
        <div className="container">
          {/* Back Link */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" />
              ഷോപ്പിംഗ് തുടരുക
            </Link>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 text-3xl font-bold text-foreground"
          >
            നിങ്ങളുടെ കാർട്ട്
          </motion.h1>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="space-y-4">
                {items.map((item, index) => (
                  <motion.div
                    key={item.product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="card-nature flex gap-4 p-4"
                  >
                    {/* Product Image */}
                    <Link
                      to={`/product/${item.product.id}`}
                      className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl bg-muted"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-full w-full object-cover"
                      />
                    </Link>

                    {/* Product Details */}
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <Link
                          to={`/product/${item.product.id}`}
                          className="font-semibold text-foreground hover:text-primary"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-sm text-muted-foreground">
                          {item.product.weight}
                        </p>
                      </div>

                      <div className="flex items-center justify-between">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-1 rounded-lg border border-border p-1">
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity - 1)
                            }
                            className="flex h-7 w-7 items-center justify-center rounded-md hover:bg-muted"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity + 1)
                            }
                            className="flex h-7 w-7 items-center justify-center rounded-md hover:bg-muted"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        {/* Price & Remove */}
                        <div className="flex items-center gap-4">
                          <span className="font-semibold text-foreground">
                            ₹{item.product.price * item.quantity}
                          </span>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="card-nature sticky top-24 p-6"
              >
                <h2 className="mb-4 text-xl font-bold text-foreground">
                  ഓർഡർ സംഗ്രഹം
                </h2>

                <div className="mb-4 space-y-3">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>
                      ഉൽപ്പന്നങ്ങൾ ({items.length})
                    </span>
                    <span>₹{getTotal()}</span>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>ഡെലിവറി ചാർജ്</span>
                    <span className="text-primary">സൗജന്യം</span>
                  </div>
                </div>

                <div className="mb-6 border-t border-border pt-4">
                  <div className="flex justify-between text-lg font-bold text-foreground">
                    <span>മൊത്തം</span>
                    <span>₹{getTotal()}</span>
                  </div>
                </div>

                <Link
                  to="/checkout"
                  className="btn-primary flex w-full items-center justify-center gap-2 py-4 font-semibold text-primary-foreground"
                >
                  ചെക്ക്ഔട്ട് ചെയ്യുക
                </Link>

                <p className="mt-4 text-center text-xs text-muted-foreground">
                  🔒 സുരക്ഷിത പേയ്‌മെന്റ്
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Cart;
