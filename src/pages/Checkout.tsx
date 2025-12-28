import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, CreditCard, Banknote, MessageCircle, Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { toast } from "@/hooks/use-toast";

const Checkout = () => {
  const navigate = useNavigate();
  const { items, getTotal, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    paymentMethod: "upi" as "upi" | "cod",
  });

  if (items.length === 0) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container py-16 text-center">
          <h1 className="mb-4 text-2xl font-bold text-foreground">
            കാർട്ട് ശൂന്യമാണ്
          </h1>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            ഉൽപ്പന്നങ്ങൾ കാണുക
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate order submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Generate WhatsApp message
    const orderDetails = items
      .map((item) => `${item.product.name} x${item.quantity} - ₹${item.product.price * item.quantity}`)
      .join("\n");

    const message = `🛒 പുതിയ ഓർഡർ!

👤 പേര്: ${formData.name}
📱 ഫോൺ: ${formData.phone}
📍 വിലാസം: ${formData.address}, ${formData.city} - ${formData.pincode}

📦 ഉൽപ്പന്നങ്ങൾ:
${orderDetails}

💰 മൊത്തം: ₹${getTotal()}
💳 പേയ്‌മെന്റ്: ${formData.paymentMethod === "upi" ? "UPI" : "കാഷ് ഓൺ ഡെലിവറി"}`;

    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;

    clearCart();
    setIsSubmitting(false);

    toast({
      title: "ഓർഡർ സ്ഥിരീകരിച്ചു! ✅",
      description: "WhatsApp വഴി ഓർഡർ വിശദാംശങ്ങൾ അയച്ചു",
    });

    // Open WhatsApp
    window.open(whatsappUrl, "_blank");
    navigate("/");
  };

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
              to="/cart"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" />
              കാർട്ടിലേക്ക് മടങ്ങുക
            </Link>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 text-3xl font-bold text-foreground"
          >
            ചെക്ക്ഔട്ട്
          </motion.h1>

          <form onSubmit={handleSubmit}>
            <div className="grid gap-8 lg:grid-cols-3">
              {/* Form Section */}
              <div className="space-y-6 lg:col-span-2">
                {/* Contact Details */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="card-nature p-6"
                >
                  <h2 className="mb-4 text-lg font-semibold text-foreground">
                    ബന്ധപ്പെടാനുള്ള വിവരങ്ങൾ
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-sm font-medium text-foreground">
                        പേര് *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                        placeholder="നിങ്ങളുടെ പേര്"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-medium text-foreground">
                        ഫോൺ നമ്പർ *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>
                </motion.div>

                {/* Delivery Address */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="card-nature p-6"
                >
                  <h2 className="mb-4 text-lg font-semibold text-foreground">
                    ഡെലിവറി വിലാസം
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="mb-1 block text-sm font-medium text-foreground">
                        വിലാസം *
                      </label>
                      <textarea
                        required
                        value={formData.address}
                        onChange={(e) =>
                          setFormData({ ...formData, address: e.target.value })
                        }
                        rows={3}
                        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                        placeholder="വീട്ടുപേര്, തെരുവ്, ലാൻഡ്‌മാർക്ക്"
                      />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-sm font-medium text-foreground">
                          നഗരം *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.city}
                          onChange={(e) =>
                            setFormData({ ...formData, city: e.target.value })
                          }
                          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                          placeholder="നഗരം"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-sm font-medium text-foreground">
                          പിൻ കോഡ് *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.pincode}
                          onChange={(e) =>
                            setFormData({ ...formData, pincode: e.target.value })
                          }
                          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                          placeholder="682001"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Payment Method */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="card-nature p-6"
                >
                  <h2 className="mb-4 text-lg font-semibold text-foreground">
                    പേയ്‌മെന്റ് രീതി
                  </h2>
                  <div className="space-y-3">
                    <label
                      className={`flex cursor-pointer items-center gap-4 rounded-xl border-2 p-4 transition-all ${
                        formData.paymentMethod === "upi"
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value="upi"
                        checked={formData.paymentMethod === "upi"}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            paymentMethod: e.target.value as "upi" | "cod",
                          })
                        }
                        className="hidden"
                      />
                      <div
                        className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                          formData.paymentMethod === "upi"
                            ? "border-primary bg-primary"
                            : "border-border"
                        }`}
                      >
                        {formData.paymentMethod === "upi" && (
                          <Check className="h-3 w-3 text-primary-foreground" />
                        )}
                      </div>
                      <CreditCard className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium text-foreground">UPI പേയ്‌മെന്റ്</p>
                        <p className="text-sm text-muted-foreground">
                          GPay, PhonePe, Paytm
                        </p>
                      </div>
                    </label>

                    <label
                      className={`flex cursor-pointer items-center gap-4 rounded-xl border-2 p-4 transition-all ${
                        formData.paymentMethod === "cod"
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value="cod"
                        checked={formData.paymentMethod === "cod"}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            paymentMethod: e.target.value as "upi" | "cod",
                          })
                        }
                        className="hidden"
                      />
                      <div
                        className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                          formData.paymentMethod === "cod"
                            ? "border-primary bg-primary"
                            : "border-border"
                        }`}
                      >
                        {formData.paymentMethod === "cod" && (
                          <Check className="h-3 w-3 text-primary-foreground" />
                        )}
                      </div>
                      <Banknote className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium text-foreground">
                          കാഷ് ഓൺ ഡെലിവറി
                        </p>
                        <p className="text-sm text-muted-foreground">
                          ഡെലിവറി സമയത്ത് പണം നൽകുക
                        </p>
                      </div>
                    </label>
                  </div>
                </motion.div>
              </div>

              {/* Order Summary */}
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="card-nature sticky top-24 p-6"
                >
                  <h2 className="mb-4 text-lg font-semibold text-foreground">
                    ഓർഡർ സംഗ്രഹം
                  </h2>

                  {/* Items List */}
                  <div className="mb-4 max-h-60 space-y-3 overflow-y-auto">
                    {items.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex items-center gap-3"
                      >
                        <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex-1 overflow-hidden">
                          <p className="truncate text-sm font-medium text-foreground">
                            {item.product.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {item.quantity} x ₹{item.product.price}
                          </p>
                        </div>
                        <span className="text-sm font-medium text-foreground">
                          ₹{item.product.price * item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-border pt-4">
                    <div className="mb-2 flex justify-between text-sm text-muted-foreground">
                      <span>ഉൽപ്പന്നങ്ങൾ</span>
                      <span>₹{getTotal()}</span>
                    </div>
                    <div className="mb-4 flex justify-between text-sm text-muted-foreground">
                      <span>ഡെലിവറി</span>
                      <span className="text-primary">സൗജന്യം</span>
                    </div>
                    <div className="mb-6 flex justify-between text-xl font-bold text-foreground">
                      <span>മൊത്തം</span>
                      <span>₹{getTotal()}</span>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary flex w-full items-center justify-center gap-2 py-4 font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span className="animate-pulse">പ്രോസസ്സ് ചെയ്യുന്നു...</span>
                      ) : (
                        <>
                          <MessageCircle className="h-5 w-5" />
                          ഓർഡർ സ്ഥിരീകരിക്കുക
                        </>
                      )}
                    </button>

                    <p className="mt-4 text-center text-xs text-muted-foreground">
                      WhatsApp വഴി ഓർഡർ സ്ഥിരീകരണം ലഭിക്കും
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Checkout;
