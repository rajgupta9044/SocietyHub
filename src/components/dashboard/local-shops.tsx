import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Star, Bike } from 'lucide-react';

const shops = [
  { name: "Vijay General Store", block: "A-Block", rating: 4.5, delivery: "15 min", avatar: "VGS" },
  { name: "Fresh Veggies", block: "C-Block", rating: 4.8, delivery: "10 min", avatar: "FV" },
  { name: "Daily Needs", block: "B-Block", rating: 4.2, delivery: "20 min", avatar: "DN" },
];

export default function LocalShops() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Local Shop Ordering</CardTitle>
        <CardDescription>
          Order from registered local vendors within the society.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {shops.map((shop) => (
          <div key={shop.name} className="flex items-center space-x-4 p-2 rounded-lg hover:bg-secondary">
            <Avatar>
              <AvatarImage />
              <AvatarFallback className="bg-primary/80 text-primary-foreground">{shop.avatar}</AvatarFallback>
            </Avatar>
            <div className="flex-grow">
              <p className="font-semibold">{shop.name}</p>
              <p className="text-sm text-muted-foreground">{shop.block}</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Star className="w-4 h-4 text-accent fill-current" />
              <span>{shop.rating}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Bike className="w-4 h-4" />
              <span>{shop.delivery}</span>
            </div>
            <Button variant="outline" size="sm">Browse</Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
