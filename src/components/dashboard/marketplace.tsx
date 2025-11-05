'use client';
import { useState } from 'react';
import { Star, Clock, Tags, ShoppingCart, Plus, Minus } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';

const shops = [
  {
    id: 1,
    name: 'FreshMart',
    block: 'A-Block',
    rating: 4.8,
    deliveryTime: 20,
    priceRanking: 1,
    logo: '/shops/freshmart.png',
    products: [
      { id: 101, name: 'Milk', price: 25, image: '/products/milk.png', description: '1L Pouch' },
      { id: 102, name: 'Bread', price: 40, image: '/products/bread.png', description: 'White Bread' },
      { id: 103, name: 'Eggs', price: 70, image: '/products/eggs.png', description: 'Dozen' },
      { id: 104, name: 'Apples', price: 150, image: '/products/apples.png', description: '1kg' },
    ]
  },
  {
    id: 2,
    name: 'Daily Needs',
    block: 'C-Block',
    rating: 4.5,
    deliveryTime: 30,
    priceRanking: 3,
    logo: '/shops/dailyneeds.png',
    products: [
      { id: 201, name: 'Milk', price: 26, image: '/products/milk.png', description: '1L Pouch' },
      { id: 202, name: 'Bread', price: 42, image: '/products/bread.png', description: 'White Bread' },
      { id: 203, name: 'Onions', price: 40, image: '/products/onions.png', description: '1kg' },
      { id: 204, name: 'Potatoes', price: 30, image: '/products/potatoes.png', description: '1kg' },
    ]
  },
  {
    id: 3,
    name: 'Apna Store',
    block: 'B-Block',
    rating: 4.6,
    deliveryTime: 25,
    priceRanking: 2,
    logo: '/shops/apnastore.png',
     products: [
      { id: 301, name: 'Milk', price: 25, image: '/products/milk.png', description: '1L Pouch' },
      { id: 302, name: 'Rice', price: 60, image: '/products/rice.png', description: 'Basmati, 1kg' },
      { id:303, name: 'Lentils', price: 120, image: '/products/lentils.png', description: 'Toor Dal, 1kg' },
    ]
  },
];

type Product = {
    id: number;
    name: string;
    price: number;
    image: string;
    description: string;
};
  
type CartItem = Product & { quantity: number };

export default function Marketplace() {
  const { toast } = useToast();
  const [selectedShop, setSelectedShop] = useState<(typeof shops)[0] | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);

  const handleBrowse = (shop: (typeof shops)[0]) => {
    setSelectedShop(shop);
    setIsDialogOpen(true);
  };
  
  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === productId);
      if (existingItem && existingItem.quantity > 1) {
        return prevCart.map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        );
      }
      return prevCart.filter((item) => item.id !== productId);
    });
  };

  const placeOrder = () => {
    setIsDialogOpen(false);
    toast({
        title: "Order Placed!",
        description: `Your order from ${selectedShop?.name} has been placed successfully.`
    })
    setCart([]);
  }

  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Local Marketplace</CardTitle>
          <CardDescription>
            Support local vendors and get items delivered to your doorstep.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {shops.map((shop) => (
            <Card key={shop.id} className="flex flex-col">
              <CardHeader className='pb-2'>
                <div className='flex items-start justify-between'>
                    <div>
                        <CardTitle className="text-xl font-headline">{shop.name}</CardTitle>
                        <CardDescription>{shop.block}</CardDescription>
                    </div>
                     <Image
                        data-ai-hint="logo"
                        src={`https://picsum.photos/seed/${shop.id}/40/40`}
                        alt={`${shop.name} logo`}
                        width={40}
                        height={40}
                        className="rounded-md"
                    />
                </div>
              </CardHeader>
              <CardContent className="flex-grow space-y-2">
                <div className="flex justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-1"><Star className="w-4 h-4 text-accent" /> {shop.rating} Reviews</div>
                    <div className="flex items-center gap-1"><Clock className="w-4 h-4" /> {shop.deliveryTime} min</div>
                    <div className="flex items-center gap-1"><Tags className="w-4 h-4" /> #{shop.priceRanking} Price Rank</div>
                </div>
              </CardContent>
              <CardFooter>
                 <Button className="w-full" onClick={() => handleBrowse(shop)}>Browse Products</Button>
              </CardFooter>
            </Card>
          ))}
        </CardContent>
      </Card>

      {selectedShop && (
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="sm:max-w-4xl">
            <DialogHeader>
                <div className='flex items-center gap-4'>
                    <Image
                        data-ai-hint="logo"
                        src={`https://picsum.photos/seed/${selectedShop.id}/60/60`}
                        alt={`${selectedShop.name} logo`}
                        width={60}
                        height={60}
                        className="rounded-lg"
                    />
                    <div>
                        <DialogTitle className="text-2xl font-headline">{selectedShop.name}</DialogTitle>
                        <DialogDescription>Browse and order products.</DialogDescription>
                    </div>
                </div>
            </DialogHeader>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[60vh] overflow-y-auto p-1">
              {/* Products List */}
              <div className='space-y-4 pr-4'>
                <h3 className='font-semibold font-headline'>Available Products</h3>
                {selectedShop.products.map(product => (
                    <Card key={product.id} className='flex items-center p-2'>
                         <Image
                            data-ai-hint={`${product.name}`}
                            src={`https://picsum.photos/seed/${product.id}/80/80`}
                            alt={product.name}
                            width={80}
                            height={80}
                            className="rounded-md mr-4"
                        />
                        <div className='flex-grow'>
                            <h4 className='font-semibold'>{product.name}</h4>
                            <p className='text-sm text-muted-foreground'>{product.description}</p>
                            <p className='font-semibold font-headline mt-1'>₹{product.price}</p>
                        </div>
                        <Button size="sm" onClick={() => addToCart(product)}>Add</Button>
                    </Card>
                ))}
              </div>
              {/* Cart View */}
              <div className='bg-muted/50 rounded-lg p-4 flex flex-col'>
                <h3 className='font-semibold font-headline mb-4 flex items-center'><ShoppingCart className='w-5 h-5 mr-2'/> Your Cart</h3>
                {cart.length > 0 ? (
                    <div className='flex-grow space-y-2 overflow-y-auto'>
                        {cart.map(item => (
                            <div key={item.id} className='flex items-center justify-between bg-background p-2 rounded-md'>
                                <div>
                                    <p className='font-medium'>{item.name}</p>
                                    <p className='text-sm text-muted-foreground'>₹{item.price}</p>
                                </div>
                                <div className='flex items-center gap-2'>
                                    <Button variant="outline" size="icon" className='h-6 w-6' onClick={() => removeFromCart(item.id)}><Minus className='h-4 w-4'/></Button>
                                    <span className='font-bold w-4 text-center'>{item.quantity}</span>
                                    <Button variant="outline" size="icon" className='h-6 w-6' onClick={() => addToCart(item)}><Plus className='h-4 w-4'/></Button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className='flex-grow flex items-center justify-center text-muted-foreground'>
                        <p>Your cart is empty</p>
                    </div>
                )}
                {cart.length > 0 && (
                    <div className='mt-4 pt-4 border-t'>
                        <div className='flex justify-between font-bold text-lg'>
                            <span>Total</span>
                            <span>₹{cartTotal}</span>
                        </div>
                        <p className='text-xs text-muted-foreground mt-1'>Payment via UPI or Cash on Delivery</p>
                    </div>
                )}
              </div>
            </div>
            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="outline">Close</Button>
                </DialogClose>
                <Button onClick={placeOrder} disabled={cart.length === 0}>Place Order</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
