import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { products } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star, ShoppingCart, Leaf, ArrowLeft } from "lucide-react";
import { formatCurrencyPHP } from "@/lib/utils";
import { useCart } from "@/contexts/CartContext";

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">Product Not Found</h1>
            <Link to="/products">
              <Button variant="hero">Back to Products</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <Link to="/products" className="inline-flex items-center text-primary hover:text-primary-hover mb-8">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="space-y-4">
              <Card className="overflow-hidden shadow-medium">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-auto object-cover"
                />
              </Card>
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              <div>
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4 capitalize">
                  {product.category}
                </span>
                <h1 className="text-4xl font-bold text-foreground mb-4">{product.name}</h1>
                
                {/* Rating */}
                {product.rating && (
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-5 w-5 ${
                            i < Math.floor(product.rating!)
                              ? "fill-accent text-accent"
                              : "text-muted"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-muted-foreground">
                      {product.rating} ({product.reviews} reviews)
                    </span>
                  </div>
                )}

                <p className="text-3xl font-bold text-primary mb-4">{formatCurrencyPHP(product.price)}</p>
                
                {product.inStock ? (
                  <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-sm font-medium rounded">
                    ✓ In Stock
                  </span>
                ) : (
                  <span className="inline-block px-3 py-1 bg-destructive/10 text-destructive text-sm font-medium rounded">
                    Out of Stock
                  </span>
                )}
              </div>

              <div className="border-t border-border pt-6">
                <h2 className="text-xl font-semibold text-foreground mb-3">Description</h2>
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
              </div>

              <Card className="bg-gradient-card border-border">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <Leaf className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">Organic & Sustainable</h3>
                      <p className="text-sm text-muted-foreground">
                        All our products are certified organic, non-GMO, and grown using sustainable farming practices.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex gap-4">
                <Button
                  variant="hero"
                  size="lg"
                  className="flex-1"
                  disabled={!product.inStock}
                  onClick={() => addToCart({
                    productId: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                  })}
                >
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Add to Cart
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProductDetail;
