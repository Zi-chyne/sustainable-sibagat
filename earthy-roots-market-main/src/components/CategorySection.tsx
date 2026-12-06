import { Link } from "react-router-dom";
import { Sprout, Leaf, Beaker, Wrench } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const categories = [
  {
    name: "Seeds",
    icon: Sprout,
    description: "Organic, non-GMO seeds for your garden",
    link: "/products?category=seeds",
  },
  {
    name: "Plants",
    icon: Leaf,
    description: "Healthy potted plants ready to grow",
    link: "/products?category=plants",
  },
  {
    name: "Organic Products",
    icon: Beaker,
    description: "Natural fertilizers and soil amendments",
    link: "/products?category=organic",
  },
  {
    name: "Tools",
    icon: Wrench,
    description: "Quality gardening tools and equipment",
    link: "/products?category=tools",
  },
];

export const CategorySection = () => {
  return (
    <section className="py-16 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Shop by Category</h2>
          <p className="text-muted-foreground text-lg">
            Everything you need for a thriving garden
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link key={category.name} to={category.link}>
              <Card className="group hover:shadow-medium transition-all duration-300 hover:-translate-y-1 bg-card border-border">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                    <category.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-muted-foreground text-sm">{category.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
