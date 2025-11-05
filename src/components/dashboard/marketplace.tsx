'use client';
import { useState } from 'react';
import {
  Building,
  ChevronRight,
  ShoppingCart,
  Star,
  Phone,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';

const shops = [
  {
    name: 'FreshMart',
    building: 'A-Block',
    rating: 4.5,
    deliveryTime: '20-30 min',
    phone: '+91 9876543210',
    icon: Building,
  },
  {
    name: 'Daily Needs',
    building: 'C-Block',
    rating: 4.2,
    deliveryTime: '15-25 min',
    phone: '+91 9123456780',
    icon: ShoppingCart,
  },
];

const groceryItems = [
  { item: 'Milk (1L)', price: '₹55.00' },
  { item: 'Bread (Loaf)', price: '₹40.00' },
  { item: 'Eggs (Dozen)', price: '₹70.00' },
  { item: 'Butter (100g)', price: '₹50.00' },
  { item: 'Sugar (1kg)', price: '₹45.00' },
];

export default function Marketplace() {
  const [isBrowserOpen, setIsBrowserOpen] = useState(false);
  const [selectedShop, setSelectedShop] = useState<(typeof shops)[0] | null>(
    null
  );
  const { toast } = useToast();

  const handleBrowse = (shop: (typeof shops)[0]) => {
    setSelectedShop(shop);
    setIsBrowserOpen(true);
  };

  const handlePlaceOrder = () => {
    toast({
      title: 'Order Placed!',
      description: `Your order from ${selectedShop?.name} has been successfully placed.`,
    });
    setIsBrowserOpen(false);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Local Marketplace</CardTitle>
          <CardDescription>
            Order from local vendors within the society.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {shops.map((shop) => (
            <Card key={shop.name}>
              <CardHeader className="flex flex-row items-center gap-4">
                <shop.icon className="h-8 w-8 text-muted-foreground" />
                <div className="flex-1">
                  <CardTitle className="text-lg font-headline">
                    {shop.name}
                  </CardTitle>
                  <CardDescription>{shop.building}</CardDescription>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                    <a
                      href={`tel:${shop.phone}`}
                      className="flex items-center gap-1 hover:text-primary"
                    >
                      <Phone className="h-3 w-3" />
                      {shop.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                    <span>{shop.rating}</span>
                  </div>
                  <Badge variant="secondary">{shop.deliveryTime}</Badge>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleBrowse(shop)}
                  >
                    Browse
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
            </Card>
          ))}
        </CardContent>
      </Card>
      <Dialog open={isBrowserOpen} onOpenChange={setIsBrowserOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Browse {selectedShop?.name}</DialogTitle>
            <DialogDescription>
              Select items to add to your cart.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead className="text-right">Price</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {groceryItems.map((item) => (
                  <TableRow key={item.item}>
                    <TableCell className="font-medium">{item.item}</TableCell>
                    <TableCell className="text-right">{item.price}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <Button onClick={handlePlaceOrder} className="w-full">
            Place Order
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
