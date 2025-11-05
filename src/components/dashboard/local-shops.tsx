'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
  DialogFooter,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { Star, Bike, Store, Carrot, ShoppingBasket, Phone } from 'lucide-react';

const shops = [
  {
    name: 'Vijay General Store',
    block: 'A-Block',
    rating: 4.5,
    delivery: '15 min',
    avatar: 'VGS',
    icon: Store,
    phone: '9876543210',
    items: [
      { name: 'Milk (1L)', price: '₹55' },
      { name: 'Bread', price: '₹40' },
      { name: 'Eggs (Dozen)', price: '₹70' },
      { name: 'Rice (1kg)', price: '₹60' },
    ],
  },
  {
    name: 'Fresh Veggies',
    block: 'C-Block',
    rating: 4.8,
    delivery: '10 min',
    avatar: 'FV',
    icon: Carrot,
    phone: '9876543211',
    items: [
      { name: 'Tomatoes (1kg)', price: '₹40' },
      { name: 'Potatoes (1kg)', price: '₹30' },
      { name: 'Onions (1kg)', price: '₹35' },
      { name: 'Spinach (Bunch)', price: '₹20' },
    ],
  },
  {
    name: 'Daily Needs',
    block: 'B-Block',
    rating: 4.2,
    delivery: '20 min',
    avatar: 'DN',
    icon: ShoppingBasket,
    phone: '9876543212',
    items: [
      { name: 'Detergent (1kg)', price: '₹150' },
      { name: 'Soap', price: '₹35' },
      { name: 'Shampoo', price: '₹180' },
      { name: 'Toothpaste', price: '₹90' },
    ],
  },
];

type Shop = (typeof shops)[0];

export default function LocalShops() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedShop, setSelectedShop] = useState<Shop | null>(null);

  const handleBrowse = (shop: Shop) => {
    setSelectedShop(shop);
    setIsDialogOpen(true);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Local Shop Ordering</CardTitle>
          <CardDescription>Order from registered local vendors within the society.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {shops.map((shop) => (
            <div key={shop.name} className="flex items-center space-x-4 p-2 rounded-lg hover:bg-secondary">
              <Avatar className="h-12 w-12">
                <AvatarImage />
                <AvatarFallback className="bg-primary/80 text-primary-foreground">
                  <shop.icon className="w-6 h-6" />
                </AvatarFallback>
              </Avatar>
              <div className="flex-grow">
                <p className="font-semibold">{shop.name}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Phone className="w-3 h-3" />
                    <span>{shop.phone}</span>
                </div>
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
              <Button variant="outline" size="sm" onClick={() => handleBrowse(shop)}>
                Browse
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
      {selectedShop && (
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="font-headline flex items-center gap-2">
                <selectedShop.icon className="w-5 h-5" />
                {selectedShop.name}
              </DialogTitle>
              <DialogDescription>Browse items and place your order.</DialogDescription>
            </DialogHeader>
            <div className="py-4 space-y-3 max-h-[60vh] overflow-y-auto px-1">
              <h4 className="font-semibold text-lg">Menu</h4>
              {selectedShop.items.map((item, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center">
                    <p>{item.name}</p>
                    <div className="flex items-center gap-4">
                      <p className="font-semibold">{item.price}</p>
                      <Button size="sm" variant="outline">
                        Add
                      </Button>
                    </div>
                  </div>
                  {index < selectedShop.items.length - 1 && <Separator className="mt-3" />}
                </div>
              ))}
            </div>
            <DialogFooter>
              <Button className="w-full bg-primary hover:bg-primary/90">Place Order</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
