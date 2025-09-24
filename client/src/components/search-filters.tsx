import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface SearchFiltersProps {
  filters: {
    title: string;
    genre: string;
    year: number | undefined;
  };
  onFiltersChange: (filters: any) => void;
}

const genres = [
  "All Genres",
  "Action",
  "Comedy",
  "Drama",
  "Horror",
  "Sci-Fi",
  "Romance",
  "Thriller",
  "Animation",
  "Adventure",
];

const years = [
  "All Years",
  "2024",
  "2023",
  "2022",
  "2021",
  "2020",
  "2019",
  "2018",
  "2017",
  "2016",
  "2015",
];

export default function SearchFilters({ filters, onFiltersChange }: SearchFiltersProps) {
  const handleSearch = () => {
    // TODO: Implement search with current filters
    console.log("Searching with filters:", filters);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Search & Browse</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <Label htmlFor="title" className="block text-sm font-medium mb-2">
              Title
            </Label>
            <Input
              id="title"
              type="text"
              placeholder="Movie title..."
              value={filters.title}
              onChange={(e) => onFiltersChange({ ...filters, title: e.target.value })}
              data-testid="input-title-filter"
            />
          </div>
          
          <div>
            <Label className="block text-sm font-medium mb-2">Genre</Label>
            <Select
              value={filters.genre}
              onValueChange={(value) => onFiltersChange({ ...filters, genre: value === "All Genres" ? "" : value })}
            >
              <SelectTrigger data-testid="select-genre-filter">
                <SelectValue placeholder="All Genres" />
              </SelectTrigger>
              <SelectContent>
                {genres.map((genre) => (
                  <SelectItem key={genre} value={genre}>
                    {genre}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label className="block text-sm font-medium mb-2">Year</Label>
            <Select
              value={filters.year?.toString() || ""}
              onValueChange={(value) => onFiltersChange({ 
                ...filters, 
                year: value === "All Years" ? undefined : parseInt(value) 
              })}
            >
              <SelectTrigger data-testid="select-year-filter">
                <SelectValue placeholder="All Years" />
              </SelectTrigger>
              <SelectContent>
                {years.map((year) => (
                  <SelectItem key={year} value={year}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-end">
            <Button className="w-full" onClick={handleSearch} data-testid="button-search">
              Search
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
