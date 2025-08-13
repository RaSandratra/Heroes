import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Import hero images
import spiderManImg from "@/assets/spider-man.webp";
import ironManImg from "@/assets/iron-man.webp";
import captainAmericaImg from "@/assets/captain-america.webp";
import blackWidowImg from "@/assets/black-widow.webp";
import blackPantherImg from "@/assets/black-panther.webp";
import doctorStrangeImg from "@/assets/doctor-strange.webp";
import scarletWitchImg from "@/assets/scarlet-witch.webp";
import hulkImg from "@/assets/hulk.webp";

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
  // Map hero IDs to their respective images
  const getHeroImage = (heroId: number) => {
    const imageMap: { [key: number]: string } = {
      1: spiderManImg,
      2: ironManImg,
      3: captainAmericaImg,
      4: blackWidowImg,
      5: blackPantherImg,
      6: doctorStrangeImg,
      7: scarletWitchImg,
      8: hulkImg,
    };
    return imageMap[heroId];
  };

  return (
    <Card className="hero-card hover-lift cursor-pointer group overflow-hidden">
      {/* Hero Image */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={getHeroImage(hero.id)} 
          alt={`${hero.name} - ${hero.realName}`}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
      </div>
      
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