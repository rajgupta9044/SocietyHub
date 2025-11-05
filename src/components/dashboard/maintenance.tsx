'use client';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { PlusCircle, Phone } from 'lucide-react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';

const requests = [
  { ticket: '#1284', issue: 'Leaky faucet in kitchen', priority: 'High', status: 'In Progress', assigned: 'Ramesh (Plumber)' },
  { ticket: '#1283', issue: 'Main door lock broken', priority: 'High', status: 'Resolved', assigned: 'Suresh (Carpenter)' },
  { ticket: '#1281', issue: 'No power in bedroom', priority: 'Medium', status: 'In Progress', assigned: 'Vinod (Electrician)' },
  { ticket: '#1279', issue: 'Corridor light not working', priority: 'Low', status: 'Open', assigned: 'Unassigned' },
];

const staff = [
    { name: 'Ramesh Kumar', role: 'Plumber', price: '₹500', phone: '+919876543210', image: 'staff1', imageHint: 'Indian man portrait' },
    { name: 'Suresh Singh', role: 'Carpenter', price: '₹600', phone: '+919876543211', image: 'staff2', imageHint: 'Indian man portrait' },
    { name: 'Vinod Sharma', role: 'Electrician', price: '₹550', phone: '+919876543212', image: 'staff3', imageHint: 'Indian man portrait' },
    { name: 'Prakash Reddy', role: 'Cleaner', price: '₹300', phone: '+919876543213', image: 'staff4', imageHint: 'Indian man portrait' },
]

export default function Maintenance() {
    const { toast } = useToast();
    const handleRaiseRequest = () => {
        toast({
            title: "Raise Request",
            description: "This will open a form to raise a new maintenance request.",
        });
    }

  return (
    <>
        <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
            <CardTitle className="font-headline">Maintenance &amp; Emergency</CardTitle>
            <CardDescription>
                Raise and track maintenance requests.
            </CardDescription>
            </div>
            <Button size="sm" className="gap-1 bg-primary hover:bg-primary/90" onClick={handleRaiseRequest}>
            <PlusCircle className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Raise Request
            </span>
            </Button>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Ticket</TableHead>
                        <TableHead>Issue</TableHead>
                        <TableHead className='text-center'>Priority</TableHead>
                        <TableHead className='text-right'>Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {requests.map(req => (
                        <TableRow key={req.ticket}>
                            <TableCell className="font-medium">{req.ticket}</TableCell>
                            <TableCell>
                                <div>{req.issue}</div>
                                <div className="text-xs text-muted-foreground">{req.assigned}</div>
                            </TableCell>
                            <TableCell className="text-center">
                                <Badge variant={req.priority === 'High' ? 'destructive' : req.priority === 'Medium' ? 'outline' : 'secondary'} className={req.priority === 'Medium' ? 'border-accent text-accent' : ''}>
                                    {req.priority}
                                </Badge>
                            </TableCell>
                            <TableCell className='text-right'>
                                <Badge variant='outline'
                                className={`${req.status === 'Resolved' && 'bg-green-100 text-green-800 border-green-300'} ${req.status === 'In Progress' && 'text-blue-800 bg-blue-100 border-blue-300'}`}>
                                    {req.status}
                                </Badge>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Maintenance Staff Directory</CardTitle>
                <CardDescription>Find and book professional help for your home.</CardDescription>
            </CardHeader>
            <CardContent className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
                {staff.map((person) => (
                    <Card key={person.name} className='overflow-hidden'>
                        <Image 
                            data-ai-hint={person.imageHint}
                            src={`https://picsum.photos/seed/${person.image}/400/400`} 
                            alt={person.name} 
                            width={400} 
                            height={400} 
                            className='w-full h-48 object-cover' 
                        />
                        <CardHeader>
                            <CardTitle className='text-lg font-headline'>{person.name}</CardTitle>
                            <CardDescription>{person.role}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className='flex justify-between items-center'>
                                <p className='text-sm text-muted-foreground'>Service Price</p>
                                <p className='font-semibold'>{person.price}</p>
                            </div>
                             <div className='flex justify-between items-center mt-1'>
                                <p className='text-sm text-muted-foreground'>Contact</p>
                                <p className='font-mono text-sm'>{person.phone}</p>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button asChild className='w-full'>
                                <a href={`tel:${person.phone}`}>
                                    <Phone className='mr-2 h-4 w-4'/>
                                    Book Now
                                </a>
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </CardContent>
        </Card>
    </>
  );
}
