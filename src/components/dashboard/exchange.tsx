'use client';

import { useState } from 'react';
import { Camera, DollarSign, MessageSquare, Repeat, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';

const sampleProducts = [
  {
    id: 1,
    name: 'Used Bicycle',
    type: 'sell',
    price: '₹2,500',
    description: 'A well-maintained mountain bike, 2 years old.',
    seller: 'Arun J.',
    image: '1',
    imageHint: 'bicycle',
  },
  {
    id: 2,
    name: 'Classic Novels Collection',
    type: 'exchange',
    exchangeFor: 'Comic books or graphic novels',
    description: 'Collection of 10 classic English novels.',
    seller: 'Priya S.',
    image: '2',
    imageHint: 'books',
  },
  {
    id: 3,
    name: 'Wireless Keyboard',
    type: 'sell',
    price: '₹1,200',
    description: 'Logitech MX Keys, barely used, with original box.',
    seller: 'Rohan M.',
    image: '3',
    imageHint: 'keyboard',
  },
  {
    id: 4,
    name: 'Indoor Plant',
    type: 'exchange',
    exchangeFor: 'A small bookshelf',
    description: 'Healthy snake plant in a ceramic pot.',
    seller: 'Sunita K.',
    image: '4',
    imageHint: 'plant pot',
  },
    {
    id: 5,
    name: 'Old guitar',
    type: 'sell',
    price: '₹3,000',
    description: 'Acoustic guitar, great for beginners. A few scratches.',
    seller: 'Amit V.',
    image: '5',
    imageHint: 'guitar',
  },
  {
    id: 6,
    name: 'Board Game: Catan',
    type: 'exchange',
    exchangeFor: 'Other board games',
    description: 'Settlers of Catan, complete set. Played twice.',
    seller: 'Neha G.',
    image: '6',
    imageHint: 'board game',
  },
];

export default function Exchange() {
  const { toast } = useToast();

  const handleListingSubmit = (type: 'sell' | 'exchange') => {
    toast({
      title: 'Listing Submitted!',
      description: `Your item has been listed for ${type}.`,
    });
    // Here you would clear the form state
  };
  
  const handleContact = (seller: string) => {
    toast({
        title: `Contacting ${seller}`,
        description: 'A chat window would open here for negotiation.',
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Product Exchange & Marketplace</CardTitle>
        <CardDescription>
          Encourage reuse, sustainability, and easy intra-society trade.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="buy">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="buy">
              <Tag className="mr-2 h-4 w-4" />
              Buy
            </TabsTrigger>
            <TabsTrigger value="sell">
              <DollarSign className="mr-2 h-4 w-4" />
              Sell
            </TabsTrigger>
            <TabsTrigger value="exchange">
              <Repeat className="mr-2 h-4 w-4" />
              Exchange
            </TabsTrigger>
          </TabsList>
          <TabsContent value="buy" className="mt-4">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {sampleProducts.map(product => (
                    <Card key={product.id}>
                        <CardHeader className='p-0'>
                             <Image
                                data-ai-hint={product.imageHint}
                                src={`https://picsum.photos/seed/${product.image}/600/400`}
                                alt={product.name}
                                width={600}
                                height={400}
                                className="rounded-t-lg object-cover aspect-[3/2]"
                            />
                        </CardHeader>
                        <CardContent className="pt-4">
                            <CardTitle className='text-lg font-headline'>{product.name}</CardTitle>
                             <CardDescription>Listed by {product.seller}</CardDescription>
                             <p className='text-sm mt-2'>{product.description}</p>
                             <div className='mt-2 font-semibold'>
                                {product.type === 'sell' ? (
                                    <p>{product.price}</p>
                                ) : (
                                    <p className='text-sm text-muted-foreground'>Exchange for: {product.exchangeFor}</p>
                                )}
                             </div>
                        </CardContent>
                        <CardFooter>
                            <Button className='w-full' onClick={() => handleContact(product.seller)}>
                                <MessageSquare className='mr-2 h-4 w-4' />
                                Contact Seller
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
             </div>
          </TabsContent>
          <TabsContent value="sell" className="mt-4">
            <Card>
                <CardHeader>
                    <CardTitle className='text-lg font-headline'>Sell Your Item</CardTitle>
                    <CardDescription>List an unused product for other members to buy.</CardDescription>
                </CardHeader>
                <CardContent className='space-y-4'>
                    <div className='space-y-1'>
                        <Label htmlFor='sell-item-name'>Item Name</Label>
                        <Input id='sell-item-name' placeholder='e.g., Old Bicycle' />
                    </div>
                     <div className='space-y-1'>
                        <Label htmlFor='sell-item-desc'>Description</Label>
                        <Textarea id='sell-item-desc' placeholder='e.g., Well-maintained, 2 years old...' />
                    </div>
                     <div className='space-y-1'>
                        <Label htmlFor='sell-item-price'>Expected Price</Label>
                        <Input id='sell-item-price' type='number' placeholder='e.g., 2500' />
                    </div>
                     <div className='space-y-1'>
                        <Label>Upload Photo</Label>
                        <div className='flex items-center justify-center w-full'>
                            <Label htmlFor='sell-file-upload' className='flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted/50 hover:bg-muted'>
                                <div className='flex flex-col items-center justify-center pt-5 pb-6'>
                                    <Camera className='w-8 h-8 mb-2 text-muted-foreground'/>
                                    <p className='mb-2 text-sm text-muted-foreground'>Click to upload</p>
                                </div>
                                <Input id='sell-file-upload' type='file' className='hidden'/>
                            </Label>
                        </div>
                    </div>
                     <p className='text-xs text-muted-foreground pt-2'>Payment can be handled via UPI or Cash-on-Delivery directly between buyer and seller.</p>
                </CardContent>
                <CardFooter>
                    <Button className='w-full' onClick={() => handleListingSubmit('sell')}>List my Item</Button>
                </CardFooter>
            </Card>
          </TabsContent>
          <TabsContent value="exchange" className="mt-4">
          <Card>
                <CardHeader>
                    <CardTitle className='text-lg font-headline'>Exchange Your Item</CardTitle>
                    <CardDescription>Trade an item you don't need for something you want.</CardDescription>
                </CardHeader>
                <CardContent className='space-y-4'>
                    <div className='space-y-1'>
                        <Label htmlFor='exchange-item-name'>Your Item Name</Label>
                        <Input id='exchange-item-name' placeholder='e.g., Collection of Novels' />
                    </div>
                     <div className='space-y-1'>
                        <Label htmlFor='exchange-item-desc'>Description</Label>
                        <Textarea id='exchange-item-desc' placeholder='e.g., 10 classic English novels, good condition...' />
                    </div>
                     <div className='space-y-1'>
                        <Label htmlFor='exchange-item-wants'>What you want in exchange</Label>
                        <Input id='exchange-item-wants' placeholder='e.g., Comic books or graphic novels' />
                    </div>
                     <div className='space-y-1'>
                        <Label>Upload Photo</Label>
                        <div className='flex items-center justify-center w-full'>
                            <Label htmlFor='exchange-file-upload' className='flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted/50 hover:bg-muted'>
                                <div className='flex flex-col items-center justify-center pt-5 pb-6'>
                                    <Camera className='w-8 h-8 mb-2 text-muted-foreground'/>
                                    <p className='mb-2 text-sm text-muted-foreground'>Click to upload</p>
                                </div>
                                <Input id='exchange-file-upload' type='file' className='hidden'/>
                            </Label>
                        </div>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button className='w-full' onClick={() => handleListingSubmit('exchange')}>Create Exchange Listing</Button>
                </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
