import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Heart, Shield, Truck } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Leaf,
      title: "100% Organic",
      description: "All our products are certified organic, non-GMO, and grown using sustainable farming practices.",
    },
    {
      icon: Heart,
      title: "Community Focused",
      description: "We support local farmers and promote healthy living through education and quality products.",
    },
    {
      icon: Shield,
      title: "Quality Guaranteed",
      description: "Every seed and plant is carefully selected and tested to ensure the best results for your garden.",
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "We deliver fresh products quickly to ensure they arrive in perfect condition.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-hero text-primary-foreground py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-5xl font-bold mb-6">About Sustainable Sibagat Green Harvest</h1>
              <p className="text-xl text-primary-foreground/90">
                Your trusted partner for fresh seeds and sustainable farming. We believe in growing with nature and harvesting with care.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-bold text-foreground mb-6 text-center">Our Story</h2>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Sustainable Sibagat Green Harvest was founded with a simple mission: to make organic, sustainable farming accessible to everyone. Whether you're a home gardener growing herbs on your balcony or a farmer cultivating acres of land, we're here to support your journey.
                </p>
                <p>
                  We partner with local organic farmers and seed producers who share our commitment to environmental stewardship. Every product in our catalog has been carefully selected for quality, sustainability, and performance.
                </p>
                <p>
                  Our team is passionate about education and community building. We don't just sell products—we share knowledge about sustainable practices, organic gardening techniques, and the importance of healthy soil for a healthy planet.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value) => (
                <Card key={value.title} className="text-center hover:shadow-medium transition-all duration-300 bg-card border-border">
                  <CardContent className="p-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                      <value.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-bold text-foreground mb-6">Our Mission</h2>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                To empower individuals and communities to grow their own food sustainably, reduce their environmental impact, and reconnect with the natural world through organic gardening and farming.
              </p>
              <Card className="bg-gradient-card border-border p-8">
                <p className="text-lg text-foreground italic">
                  "When we grow with nature, we harvest not just food, but health, community, and a sustainable future for generations to come."
                </p>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
