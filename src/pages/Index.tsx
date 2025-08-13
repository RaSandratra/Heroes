import { useState, useMemo } from "react";
import { Badge } from "@/components/ui/badge";
import SearchBar from "@/components/SearchBar";
import HeroGrid from "@/components/HeroGrid";
import heroesData from "@/data/heroes.json";

const Index = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const heroes = heroesData.characters;

  const filteredHeroes = useMemo(() => {
    return heroes.filter(
      (hero) =>
        hero.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hero.realName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hero.power.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [heroes, searchTerm]);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Header */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20" />
        <div className="relative z-10 container mx-auto px-6 py-16">
          <div className="text-center space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold text-gradient">
              Hero Vault
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Découvrez l'univers des super-héros Marvel et leurs pouvoirs extraordinaires
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Badge variant="outline" className="text-sm">
                {heroes.length} Héros
              </Badge>
              <Badge variant="outline" className="text-sm">
                Earth-616
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        <div className="space-y-8">
          {/* Search */}
          <div className="max-w-md mx-auto">
            <SearchBar
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Rechercher par nom, identité ou pouvoir..."
            />
          </div>

          {/* Results Count */}
          <div className="text-center">
            <p className="text-muted-foreground">
              {filteredHeroes.length} héros{filteredHeroes.length > 1 ? "s" : ""} trouvé{filteredHeroes.length > 1 ? "s" : ""}
            </p>
          </div>

          {/* Heroes Grid */}
          <HeroGrid heroes={filteredHeroes} />
        </div>
      </main>
    </div>
  );
};

export default Index;
