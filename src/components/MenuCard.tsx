import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface MenuCardProps {
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
  isVegetarian?: boolean;
  isSpicy?: boolean;
}

const MenuCard = ({ name, description, price, image, category, isVegetarian, isSpicy }: MenuCardProps) => {
  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-[var(--card-shadow-hover)] shadow-[var(--card-shadow)] border-border/50">
      <div className="relative overflow-hidden aspect-square">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 right-3 flex gap-2">
          {isVegetarian && (
            <Badge variant="secondary" className="bg-green-500/90 text-white hover:bg-green-600">
              Vegetarian
            </Badge>
          )}
          {isSpicy && (
            <Badge variant="secondary" className="bg-red-500/90 text-white hover:bg-red-600">
              Spicy
            </Badge>
          )}
        </div>
      </div>
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
            {name}
          </h3>
          <span className="text-xl font-bold text-primary whitespace-nowrap ml-4">
            ₹{price}
          </span>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {description}
        </p>
      </CardContent>
    </Card>
  );
};

export default MenuCard;
