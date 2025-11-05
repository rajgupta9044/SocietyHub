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

const products = [
  {
    id: '1',
    name: 'Vintage Bicycle',
    price: '₹2,500',
    image: PlaceHolderImages.find(p => p.id === 'marketplace-1'),
  },
  {
    id: '2',
    name: 'Book Collection',
    price: 'Exchange',
    image: PlaceHolderImages.find(p => p.id === 'marketplace-2'),
  },
  {
    id: '3',
    name: 'Comfy Armchair',
    price: '₹4,000',
    image: PlaceHolderImages.find(p => p.id === 'marketplace-3'),
  },
  {
    id: '4',
    name: 'Electric Kettle',
    price: '₹800',
    image: PlaceHolderImages.find(p => p.id === 'marketplace-4'),
  },
];

export default function Marketplace() {
  const { toast } = useToast();
  const handleView = (productName: string) => {
    toast({
      title: 'View Product',
      description: `Viewing details for ${productName}.`,
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Product Exchange &amp; Marketplace</CardTitle>
        <CardDescription>
          Buy, sell, or exchange items with your neighbors.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {products.map((product) => (
          <Card key={product.id} className="overflow-hidden flex flex-col group">
            {product.image && (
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
            )}
            <CardHeader className="p-4 flex-grow">
              <CardTitle className="text-base font-semibold">{product.name}</CardTitle>
            </CardHeader>
            <CardFooter className="p-4 flex justify-between items-center">
              <span className="font-bold text-primary font-headline">{product.price}</span>
              <Button size="sm" variant="outline" onClick={() => handleView(product.name)}>View</Button>
            </CardFooter>
          </Card>
        ))}
      </CardContent>
    </Card>
  );
}
