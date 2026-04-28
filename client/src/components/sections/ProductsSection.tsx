import { Button } from "@/components/ui/button";
import { PRODUCTS, type Product } from "@/lib/constants";
import { ExternalLink, Smartphone } from "lucide-react";

function StatusBadge({ status }: { status: Product["status"] }) {
  const styles = {
    live: "bg-green-100 text-green-700 border-green-200",
    pilot: "bg-blue-100 text-blue-700 border-blue-200",
    idea: "bg-amber-100 text-amber-700 border-amber-200",
  };
  const labels = { live: "Live", pilot: "Pilot", idea: "Coming Soon" };
  return (
    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group bg-white rounded-2xl border border-border p-6 hover:shadow-lg hover:border-[#0072BC]/20 transition-all duration-300 flex flex-col">
      {/* Icon + status */}
      <div className="flex items-start justify-between mb-4">
        <div className="text-4xl">{product.icon}</div>
        <StatusBadge status={product.status} />
      </div>

      {/* Content */}
      <h3 className="font-heading font-bold text-lg text-foreground mb-1">{product.name}</h3>
      <p className="text-xs font-semibold uppercase tracking-wider text-[#0072BC] mb-3">{product.tagline}</p>
      <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">{product.description}</p>

      {/* Action buttons */}
      <div className="flex gap-2 mt-auto">
        {product.webLink && (
          <Button size="sm" variant="outline" className="flex-1 text-xs" asChild>
            <a href={product.webLink}>
              <ExternalLink className="h-3 w-3 mr-1.5" />
              Web App
            </a>
          </Button>
        )}
        {product.playStoreLink && (
          <Button size="sm" variant="outline" className="flex-1 text-xs" asChild>
            <a href={product.playStoreLink}>
              <Smartphone className="h-3 w-3 mr-1.5" />
              Android
            </a>
          </Button>
        )}
        {product.appStoreLink && (
          <Button size="sm" variant="outline" className="flex-1 text-xs" asChild>
            <a href={product.appStoreLink}>
              <Smartphone className="h-3 w-3 mr-1.5" />
              iOS
            </a>
          </Button>
        )}
        {product.status === "idea" && (
          <Button
            size="sm"
            className="flex-1 text-xs guru-gradient text-white border-0"
            onClick={() => document.querySelector("#waitlist")?.scrollIntoView({ behavior: "smooth" })}
          >
            Join Waitlist
          </Button>
        )}
      </div>
    </div>
  );
}

export default function ProductsSection() {
  return (
    <section id="products" className="py-20 lg:py-28 bg-[#f8fafb]">
      <div className="container">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#0072BC] mb-3">Our Products</p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-5">
            Built for Every Stage of Learning
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            From school management to exam prep to personalized tutoring — our products work together to create a seamless learning journey.
          </p>
        </div>

        {/* Product grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
