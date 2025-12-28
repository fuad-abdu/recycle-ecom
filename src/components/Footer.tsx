import { Link } from "react-router-dom";
import { Leaf, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border/40 bg-card/50">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Leaf className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold">ഫലഹരിതം</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              നശിക്കുന്ന പഴങ്ങളിൽ നിന്നും മൂല്യമുള്ള ഭക്ഷണവും ആരോഗ്യ ഉൽപ്പന്നങ്ങളും
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">ലിങ്കുകൾ</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/products" className="text-sm text-muted-foreground hover:text-primary">
                  ഉൽപ്പന്നങ്ങൾ
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-muted-foreground hover:text-primary">
                  ഞങ്ങളെക്കുറിച്ച്
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-sm text-muted-foreground hover:text-primary">
                  കാർട്ട്
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">ബന്ധപ്പെടുക</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                +91 98765 43210
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                info@phalaharitham.in
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 text-primary" />
                കേരളം, ഇന്ത്യ
              </li>
            </ul>
          </div>

          {/* Sustainability */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">നമ്മുടെ പ്രതിബദ്ധത</h4>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                🌱 സുസ്ഥിരം
              </span>
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                ♻️ സീറോ വേസ്റ്റ്
              </span>
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                🏠 ഹോംമെയ്ഡ്
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border/40 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 ഫലഹരിതം. എല്ലാ അവകാശങ്ങളും സംരക്ഷിതം.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
