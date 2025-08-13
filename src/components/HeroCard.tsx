import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Hero {
  id: number;
  name: string;
  realName: string;
  universe: string;
  power: string;
  description: string;
}

interface HeroCardProps {
  hero: Hero;
}

const HeroCard = ({ hero }: HeroCardProps) => {
  return (
    <Card className="hero-card hover-lift cursor-pointer group overflow-hidden">
      <CardHeader className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-all duration-500" />
        <div className="relative z-10">
          <CardTitle className="text-xl font-bold text-gradient group-hover:scale-105 transition-transform">
            {hero.name}
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            {hero.realName}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-foreground/80 leading-relaxed">
          {hero.description}
        </p>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground">Pouvoirs:</span>
            <span className="text-xs text-foreground/70">{hero.power}</span>
          </div>
          <div className="flex items-center justify-between">
            <Badge variant="secondary" className="text-xs">
              {hero.universe}
            </Badge>
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-secondary opacity-60 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default HeroCard;