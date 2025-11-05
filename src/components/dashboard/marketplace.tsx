'use client';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';

const initialProductsRaw = [
  {
    id: '1',
    name: 'Vintage Bicycle',
    price: '₹2,500',
    imageId: 'marketplace-1',
    seller: 'A-201',
    type: 'sell' as const,
  },
  {
    id: '2',
    name: 'Book Collection',
    price: 'Exchange',
    imageId: 'marketplace-2',
    seller: 'C-503',
    type: 'exchange' as const,
  },
  {
    id: '3',
    name: 'Comfy Armchair',
    price: '₹4,000',
    imageId: 'marketplace-3',
    seller: 'B-102',
    type: 'sell' as const,
  },
  {
    id: '4',
    name: 'Electric Kettle',
    price: '₹800',
    imageId: 'marketplace-4',
    seller: 'D-801',
    type: 'sell' as const,
  },
];

// A helper function to safely map products to images
const mapProductsWithImages = (products: typeof initialProductsRaw) => {
  return products.map(p => {
    const image = PlaceHolderImages.find(img => img.id === p.imageId);
    return {...p, image };
  });
};

type Product = ReturnType<typeof mapProductsWithImages>[0];

export default function Marketplace() {
  const { toast } = useToast();
  const [products, setProducts] = useState<Product[]>(mapProductsWithImages(initialProductsRaw));
  const [activeTab, setActiveTab] = useState('buy');

  const handleView = (productName: string) => {
    toast({
      title: 'Contacting Seller',
      description: `Opening chat for ${productName}. You can negotiate and arrange payment (UPI/Cash).`,
    });
  };

  const handleSellSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      name: formData.get('itemName') as string,
      price: `₹${formData.get('price') as string}`,
      // Use a random placeholder for simplicity
      image: PlaceHolderImages[Math.floor(Math.random() * PlaceHolderImages.length)],
      seller: 'You',
      type: 'sell',
      imageId: '', // This would be the ID of the uploaded image
    };
    setProducts([newProduct, ...products]);
    toast({
      title: 'Item Listed!',
      description: `${newProduct.name} has been successfully listed for sale.`,
    });
    setActiveTab('buy');
    (event.target as HTMLFormElement).reset();
  };

  const handleExchangeSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      name: formData.get('itemName') as string,
      price: 'Exchange',
      // Use a random placeholder for simplicity
      image: PlaceHolderImages[Math.floor(Math.random() * PlaceHolderImages.length)],
      seller: 'You',
      type: 'exchange',
      imageId: '', // This would be the ID of the uploaded image
    };
    setProducts([newProduct, ...products]);
    toast({
      title: 'Item Listed for Exchange!',
      description: `${newProduct.name} has been listed for exchange.`,
    });
    setActiveTab('buy');
    (event.target as HTMLFormElement).reset();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Product Exchange &amp; Marketplace</CardTitle>
        <CardDescription>
          Buy, sell, or exchange items with your neighbors.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} defaultValue="buy">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="buy">Buy</TabsTrigger>
            <TabsTrigger value="sell">Sell</TabsTrigger>
            <TabsTrigger value="exchange">Exchange</TabsTrigger>
          </TabsList>
          <TabsContent value="buy" className="mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {products.map((product) => (
                <Card key={product.id} className="overflow-hidden flex flex-col group">
                  {product.image ? (
                    <div className="overflow-hidden">
                      <Image
                        src={product.image.imageUrl}
                        alt={product.image.description}
                        data-ai-hint={product.image.imageHint}
                        width={400}
                        height={300}
                        className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ) : (
                    <div className="w-full h-32 bg-muted flex items-center justify-center">
                        <p className="text-xs text-muted-foreground">No image</p>
                    </div>
                  )}
                  <CardHeader className="p-4 flex-grow">
                    <CardTitle className="text-base font-semibold">{product.name}</CardTitle>
                    <CardDescription>From: {product.seller}</CardDescription>
                  </CardHeader>
                  <CardFooter className="p-4 flex justify-between items-center">
                    <span className={`font-bold font-headline ${product.type === 'exchange' ? 'text-accent' : 'text-primary'}`}>{product.price}</span>
                    <Button size="sm" variant="outline" onClick={() => handleView(product.name)}>View</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="sell" className="mt-4">
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Sell Your Item</CardTitle>
                    <CardDescription>Fill in the details below to list your product for sale.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="space-y-4" onSubmit={handleSellSubmit}>
                        <div className="space-y-2">
                            <Label htmlFor="sellItemName">Item Name</Label>
                            <Input id="sellItemName" name="itemName" placeholder="e.g., Old bookshelf" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="price">Asking Price (₹)</Label>
                            <Input id="price" name="price" type="number" placeholder="e.g., 1500" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="sellDescription">Description</Label>
                            <Textarea id="sellDescription" name="description" placeholder="Provide a brief description of your item." />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="itemImageSell">Item Image</Label>
                          <Input id="itemImageSell" name="itemImageSell" type="file" className="flex h-12 w-full items-center justify-center rounded-md border-2 border-dashed border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" />
                        </div>
                        <Button type="submit" className="w-full bg-primary hover:bg-primary/90">List for Sale</Button>
                    </form>
                </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="exchange" className="mt-4">
             <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Exchange an Item</CardTitle>
                    <CardDescription>List an item you'd like to trade with other residents.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="space-y-4" onSubmit={handleExchangeSubmit}>
                        <div className="space-y-2">
                            <Label htmlFor="exchangeItemName">Item to Offer</Label>
                            <Input id="exchangeItemName" name="itemName" placeholder="e.g., Board game collection" required />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="desiredItem">What you'd like in return (Optional)</Label>
                            <Input id="desiredItem" name="desiredItem" placeholder="e.g., A study lamp or a houseplant" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="exchangeDescription">Description</Label>
                            <Textarea id="exchangeDescription" name="description" placeholder="Describe the item you are offering." />
                        </div>
                         <div className="space-y-2">
                          <Label htmlFor="itemImageExchange">Item Image</Label>
                          <Input id="itemImageExchange" name="itemImageExchange" type="file" className="flex h-12 w-full items-center justify-center rounded-md border-2 border-dashed border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" />
                        </div>
                        <Button type="submit" className="w-full bg-primary hover:bg-primary/90">List for Exchange</Button>
                    </form>
                </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
