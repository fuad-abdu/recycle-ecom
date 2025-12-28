import { Link } from "react-router-dom";
import { ArrowRight, Leaf, Recycle, Heart } from "lucide-react";
import { motion } from "framer-motion";
import ProductCard from "@/components/ProductCard";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getFeaturedProducts, categories } from "@/data/products";

const Index = () => {
  const featuredProducts = getFeaturedProducts();

  const features = [
    {
      icon: Leaf,
      title: "പ്രകൃതിദത്തം",
      description: "രാസവസ്തുക്കളില്ലാതെ, പ്രകൃതിദത്ത ചേരുവകൾ മാത്രം",
    },
    {
      icon: Recycle,
      title: "സീറോ വേസ്റ്റ്",
      description: "ഭക്ഷ്യ മാലിന്യം കുറയ്ക്കൽ നമ്മുടെ ലക്ഷ്യം",
    },
    {
      icon: Heart,
      title: "ഹോംമെയ്ഡ്",
      description: "സ്നേഹത്തോടെ വീട്ടിൽ തയ്യാറാക്കുന്നു",
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="leaf-pattern absolute inset-0 opacity-30" />
        <div className="container relative py-16 md:py-24 lg:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                🌿 സുസ്ഥിരവും ആരോഗ്യകരവും
              </span>
              <h1 className="mb-6 text-4xl font-bold leading-tight text-foreground md:text-5xl lg:text-6xl">
                നശിക്കുന്ന പഴങ്ങൾക്ക്{" "}
                <span className="text-gradient">പുതുജീവൻ</span>
              </h1>
              <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground md:text-xl">
                മൂല്യമുള്ള ഭക്ഷണവും ആരോഗ്യ ഉൽപ്പന്നങ്ങളും — sustainable, homemade, zero-waste.
                ഓരോ ഉൽപ്പന്നവും പ്രകൃതിയോടുള്ള സ്നേഹത്തിന്റെ പ്രതീകം.
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  to="/products"
                  className="btn-primary inline-flex items-center gap-2 px-8 py-4 text-lg font-semibold text-primary-foreground"
                >
                  ഉൽപ്പന്നങ്ങൾ വാങ്ങുക
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-border px-8 py-4 text-lg font-semibold text-foreground transition-all hover:border-primary hover:text-primary"
                >
                  കൂടുതൽ അറിയുക
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute -left-10 top-1/4 hidden text-7xl opacity-20 lg:block"
        >
          🥭
        </motion.div>
        <motion.div
          animate={{ y: [10, -10, 10] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute -right-10 bottom-1/4 hidden text-7xl opacity-20 lg:block"
        >
          🍌
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-card/30">
        <div className="container">
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-nature p-6 text-center"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                  <feature.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section-padding">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10 text-center"
          >
            <h2 className="mb-3 text-3xl font-bold text-foreground md:text-4xl">
              ഉൽപ്പന്ന വിഭാഗങ്ങൾ
            </h2>
            <p className="text-muted-foreground">
              വൈവിധ്യമാർന്ന പ്രകൃതിദത്ത ഉൽപ്പന്നങ്ങൾ
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-7">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  to={`/products?category=${category.id}`}
                  className="card-nature flex flex-col items-center gap-2 p-4 text-center transition-all hover:shadow-elevated"
                >
                  <span className="text-3xl">{category.icon}</span>
                  <span className="text-xs font-medium text-foreground">
                    {category.name}
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding bg-card/30">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10 flex items-end justify-between"
          >
            <div>
              <h2 className="mb-3 text-3xl font-bold text-foreground md:text-4xl">
                പ്രമുഖ ഉൽപ്പന്നങ്ങൾ
              </h2>
              <p className="text-muted-foreground">
                ഞങ്ങളുടെ ഏറ്റവും ജനപ്രിയമായ ഉൽപ്പന്നങ്ങൾ
              </p>
            </div>
            <Link
              to="/products"
              className="hidden items-center gap-2 text-sm font-medium text-primary hover:underline md:flex"
            >
              എല്ലാം കാണുക
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.slice(0, 4).map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              എല്ലാം കാണുക
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className="container">
          <div className="card-nature overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="bg-primary/5 p-8 md:p-12">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <span className="mb-4 inline-block text-4xl">🌱</span>
                  <h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
                    ഞങ്ങളുടെ കഥ
                  </h2>
                  <p className="mb-4 text-muted-foreground">
                    എല്ലാ വർഷവും ടൺ കണക്കിന് പഴങ്ങൾ നശിച്ചുപോകുന്നു — വളരെയധികം
                    പാകമായതിനാലോ, രൂപത്തിൽ വ്യത്യാസമുള്ളതിനാലോ.
                  </p>
                  <p className="mb-6 text-muted-foreground">
                    ഫലഹരിതം ഈ പഴങ്ങൾക്ക് പുതുജീവൻ നൽകുന്നു — ജാം, അച്ചാറുകൾ, ചിപ്സ്,
                    പൊടികൾ എന്നിവയാക്കി മാറ്റുന്നു. ഓരോ ഉൽപ്പന്നവും സുസ്ഥിരതയുടെയും
                    ആരോഗ്യത്തിന്റെയും പ്രതീകമാണ്.
                  </p>
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 font-medium text-primary hover:underline"
                  >
                    കൂടുതൽ വായിക്കുക
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>
              </div>
              <div className="flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10 p-8">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="mb-4 text-6xl">🍎🥭🍌🍊</div>
                  <p className="text-lg font-medium text-foreground">
                    "ഭക്ഷ്യ മാലിന്യം കുറയ്ക്കാം, പ്രകൃതിയെ സ്നേഹിക്കാം"
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              ഇന്നുതന്നെ ഓർഡർ ചെയ്യൂ
            </h2>
            <p className="mx-auto mb-8 max-w-xl opacity-90">
              പ്രകൃതിദത്തവും ആരോഗ്യകരവുമായ ഉൽപ്പന്നങ്ങൾ നിങ്ങളുടെ വീട്ടുപടിക്കൽ
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-xl bg-background px-8 py-4 text-lg font-semibold text-foreground shadow-elevated transition-all hover:scale-105"
            >
              ഉൽപ്പന്നങ്ങൾ കാണുക
              <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
