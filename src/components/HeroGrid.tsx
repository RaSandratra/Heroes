import HeroCard from "./HeroCard";

interface Hero {
  id: number;
  name: string;
  realName: string;
  universe: string;
  power: string;
  description: string;
}

interface HeroGridProps {
  heroes: Hero[];
}

const HeroGrid = ({ heroes }: HeroGridProps) => {
  if (heroes.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-lg">Aucun héros trouvé</p>
        <p className="text-sm text-muted-foreground mt-2">Essayez de modifier votre recherche</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {heroes.map((hero) => (
        <HeroCard key={hero.id} hero={hero} />
      ))}
    </div>
  );
};

export default HeroGrid;