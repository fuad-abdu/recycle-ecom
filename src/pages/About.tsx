import { motion } from "framer-motion";
import { ArrowRight, Leaf, Recycle, Heart, Users, Award } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const About = () => {
  const values = [
    {
      icon: Recycle,
      title: "സീറോ വേസ്റ്റ്",
      description:
        "ഭക്ഷ്യ മാലിന്യം കുറയ്ക്കുക എന്നത് ഞങ്ങളുടെ പ്രധാന ലക്ഷ്യമാണ്. നശിക്കുന്ന പഴങ്ങളെ മൂല്യമുള്ള ഉൽപ്പന്നങ്ങളാക്കി മാറ്റുന്നു.",
    },
    {
      icon: Leaf,
      title: "പ്രകൃതിദത്തം",
      description:
        "രാസവസ്തുക്കളോ പ്രിസർവേറ്റീവ്സോ ഇല്ലാതെ, പ്രകൃതിദത്ത ചേരുവകൾ മാത്രം ഉപയോഗിച്ച് തയ്യാറാക്കുന്നു.",
    },
    {
      icon: Heart,
      title: "ഹോംമെയ്ഡ്",
      description:
        "ഓരോ ഉൽപ്പന്നവും സ്നേഹത്തോടെ വീട്ടിൽ തയ്യാറാക്കുന്നു. പരമ്പരാഗത രീതികൾ പിന്തുടരുന്നു.",
    },
    {
      icon: Users,
      title: "കമ്മ്യൂണിറ്റി",
      description:
        "പ്രാദേശിക കർഷകരെ പിന്തുണയ്ക്കുന്നു. അവരുടെ അധിക വിളവെടുപ്പ് ഞങ്ങൾ സ്വീകരിക്കുന്നു.",
    },
  ];

  const stats = [
    { value: "500+", label: "കിലോ പഴങ്ങൾ രക്ഷിച്ചു" },
    { value: "1000+", label: "സന്തുഷ്ട ഉപഭോക്താക്കൾ" },
    { value: "50+", label: "പ്രാദേശിക കർഷകർ" },
    { value: "0%", label: "പ്രിസർവേറ്റീവ്സ്" },
  ];

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="section-padding bg-primary/5">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="mb-4 inline-block text-5xl">🌿</span>
            <h1 className="mb-4 text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
              ഞങ്ങളെക്കുറിച്ച്
            </h1>
            <p className="text-lg text-muted-foreground">
              നശിക്കുന്ന പഴങ്ങളിൽ നിന്നും മൂല്യമുള്ള ഭക്ഷണവും ആരോഗ്യ ഉൽപ്പന്നങ്ങളും
              — sustainable, homemade, zero-waste.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className="container">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-6 text-2xl font-bold text-foreground md:text-3xl">
                ഞങ്ങളുടെ കഥ
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  കേരളത്തിലെ കർഷകർ ഓരോ സീസണിലും ടൺ കണക്കിന് പഴങ്ങൾ കൊയ്തെടുക്കുന്നു.
                  എന്നാൽ ഇവയിൽ ഒരു വലിയ ഭാഗം നശിച്ചുപോകുന്നു — വളരെയധികം പാകമായതിനാലോ,
                  രൂപത്തിൽ വ്യത്യാസമുള്ളതിനാലോ, വിപണിയിൽ എത്തിക്കാൻ കഴിയാത്തതിനാലോ.
                </p>
                <p>
                  ഫലഹരിതം ഈ പ്രശ്നത്തിന് ഒരു പരിഹാരമായി 2024-ൽ ആരംഭിച്ചു. ഞങ്ങൾ
                  പ്രാദേശിക കർഷകരിൽ നിന്നും അധിക പഴങ്ങൾ ശേഖരിക്കുകയും അവയെ ജാം, അച്ചാറുകൾ,
                  ചിപ്സ്, പൊടികൾ തുടങ്ങിയ മൂല്യവർധിത ഉൽപ്പന്നങ്ങളാക്കി മാറ്റുകയും ചെയ്യുന്നു.
                </p>
                <p>
                  ഓരോ ഉൽപ്പന്നവും പരമ്പരാഗത രീതികൾ പിന്തുടർന്ന്, സ്നേഹത്തോടെ വീട്ടിൽ
                  തയ്യാറാക്കുന്നു. രാസവസ്തുക്കളോ പ്രിസർവേറ്റീവ്സോ ഇല്ലാതെ, പ്രകൃതിദത്ത
                  ചേരുവകൾ മാത്രം.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="card-nature flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10 p-12"
            >
              <div className="text-center">
                <div className="mb-6 text-7xl">🍎🥭🍌🍊🍋</div>
                <Award className="mx-auto mb-4 h-12 w-12 text-primary" />
                <p className="text-lg font-semibold text-foreground">
                  "ഭക്ഷ്യ മാലിന്യം കുറയ്ക്കാം, പ്രകൃതിയെ സ്നേഹിക്കാം"
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <p className="mb-2 text-3xl font-bold md:text-4xl">{stat.value}</p>
                <p className="text-sm opacity-80">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="mb-3 text-2xl font-bold text-foreground md:text-3xl">
              ഞങ്ങളുടെ മൂല്യങ്ങൾ
            </h2>
            <p className="text-muted-foreground">
              സുസ്ഥിരതയിലും ആരോഗ്യത്തിലും വിശ്വസിക്കുന്നു
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-nature p-6 text-center"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                  <value.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mb-2 font-semibold text-foreground">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-card/50">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
              ഞങ്ങളോടൊപ്പം ചേരൂ
            </h2>
            <p className="mx-auto mb-6 max-w-xl text-muted-foreground">
              പ്രകൃതിദത്തവും ആരോഗ്യകരവുമായ ഉൽപ്പന്നങ്ങൾ വാങ്ങി ഭക്ഷ്യ മാലിന്യം കുറയ്ക്കാൻ
              സഹായിക്കുക
            </p>
            <Link
              to="/products"
              className="btn-primary inline-flex items-center gap-2 px-8 py-4 font-semibold text-primary-foreground"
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

export default About;
