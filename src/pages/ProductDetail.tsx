import { useParams, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Minus, Plus, ShoppingBag, Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getProductById, categories } from "@/data/products";
import { useCart } from "@/context/CartContext";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const product = getProductById(id || "");

  if (!product) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container py-16 text-center">
          <span className="mb-4 block text-5xl">😕</span>
          <h1 className="mb-4 text-2xl font-bold text-foreground">
            ഉൽപ്പന്നം കണ്ടെത്തിയില്ല
          </h1>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            ഉൽപ്പന്നങ്ങളിലേക്ക് മടങ്ങുക
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const category = categories.find((c) => c.id === product.category);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setQuantity(1);
  };

  return (
    <div className="min-h-screen">
      <Header />

      <main className="section-padding">
        <div className="container">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <nav className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-primary">
                ഹോം
              </Link>
              <span>/</span>
              <Link to="/products" className="hover:text-primary">
                ഉൽപ്പന്നങ്ങൾ
              </Link>
              <span>/</span>
              <span className="text-foreground">{product.name}</span>
            </nav>
          </motion.div>

          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="card-nature overflow-hidden"
            >
              <div className="relative aspect-square bg-muted">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
                {product.originalPrice && (
                  <span className="absolute left-4 top-4 rounded-full bg-secondary px-4 py-2 text-sm font-bold text-secondary-foreground">
                    {Math.round(
                      ((product.originalPrice - product.price) /
                        product.originalPrice) *
                        100
                    )}
                    % ഓഫ്
                  </span>
                )}
              </div>
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col"
            >
              {/* Category */}
              {category && (
                <Link
                  to={`/products?category=${category.id}`}
                  className="mb-2 inline-flex w-fit items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                >
                  {category.icon} {category.name}
                </Link>
              )}

              {/* Name & Price */}
              <h1 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
                {product.name}
              </h1>

              <div className="mb-4 flex items-baseline gap-3">
                <span className="text-3xl font-bold text-primary">
                  ₹{product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-muted-foreground line-through">
                    ₹{product.originalPrice}
                  </span>
                )}
                <span className="rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground">
                  {product.weight}
                </span>
              </div>

              {/* Stock Status */}
              <div className="mb-6">
                {product.stock > 10 ? (
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                    <Check className="h-4 w-4" />
                    സ്റ്റോക്കിൽ ലഭ്യം
                  </span>
                ) : product.stock > 0 ? (
                  <span className="text-sm font-medium text-accent">
                    {product.stock} എണ്ണം മാത്രം ബാക്കി
                  </span>
                ) : (
                  <span className="text-sm font-medium text-destructive">
                    സ്റ്റോക്കില്ല
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="mb-6 text-muted-foreground">{product.description}</p>

              {/* Quantity & Add to Cart */}
              <div className="mb-8 flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2 rounded-xl border border-border p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted transition-colors hover:bg-primary/10"
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center font-semibold">
                    {quantity}
                  </span>
                  <button
                    onClick={() =>
                      setQuantity(Math.min(product.stock, quantity + 1))
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted transition-colors hover:bg-primary/10"
                    disabled={quantity >= product.stock}
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className="btn-primary flex flex-1 items-center justify-center gap-2 px-8 py-3 font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <ShoppingBag className="h-5 w-5" />
                  കാർട്ടിലേക്ക് ചേർക്കുക
                </button>
              </div>

              {/* Ingredients */}
              <div className="mb-6">
                <h3 className="mb-3 font-semibold text-foreground">
                  ഘടകങ്ങൾ
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.ingredients.map((ingredient, index) => (
                    <span
                      key={index}
                      className="rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div>
                <h3 className="mb-3 font-semibold text-foreground">ഗുണങ്ങൾ</h3>
                <ul className="space-y-2">
                  {product.benefits.map((benefit, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <Check className="h-4 w-4 text-primary" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetail;
