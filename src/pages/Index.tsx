import { useState } from "react";
import Hero from "@/components/Hero";
import MenuCard from "@/components/MenuCard";
import { Button } from "@/components/ui/button";
import { menuItems, menuCategories } from "@/data/menuData";

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredItems = selectedCategory === "All" 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <Hero />
      
      <main className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Our Menu
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore authentic Indian cuisine crafted with traditional recipes and aromatic spices
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {menuCategories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className="transition-all duration-300"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredItems.map((item) => (
            <MenuCard
              key={item.id}
              name={item.name}
              description={item.description}
              price={item.price}
              image={item.image}
              category={item.category}
              isVegetarian={item.isVegetarian}
              isSpicy={item.isSpicy}
            />
          ))}
        </div>

        {/* Footer */}
        <footer className="text-center py-12 border-t border-border/50">
          <h3 className="text-2xl font-bold mb-4 text-foreground">Visit Us</h3>
          <p className="text-muted-foreground mb-2">123 Culinary Street, Food District</p>
          <p className="text-muted-foreground mb-2">Open Daily: 11:00 AM - 10:00 PM</p>
          <p className="text-muted-foreground">Reservations: (555) 123-4567</p>
        </footer>
      </main>
    </div>
  );
};

export default Index;
