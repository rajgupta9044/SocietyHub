'use client';
import { useState } from 'react';
import { Fingerprint, QrCode } from 'lucide-react';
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import Image from 'next/image';

const recentEntries = [
  { name: 'Rohan Sharma', entryTime: '10:45 AM', purpose: 'Delivery', status: 'Exited' },
  { name: 'Priya Mehta', entryTime: '11:02 AM', purpose: 'Guest', status: 'Inside' },
  { name: 'Anil Kapoor', entryTime: '11:15 AM', purpose: 'Cab', status: 'Exited' },
  { name: 'Sunita Singh', entryTime: '11:30 AM', purpose: 'Guest', status: 'Inside' },
];

export default function EntryManagement() {
  const { toast } = useToast();
  const [visitorName, setVisitorName] = useState('');
  const [purpose, setPurpose] = useState('');
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);

  const handleGeneratePass = () => {
    if (!visitorName || !purpose) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please enter visitor name and purpose.',
      });
      return;
    }
    const qrData = JSON.stringify({
      visitorName,
      purpose,
      timestamp: new Date().toISOString(),
    });
    const url = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(
      qrData
    )}`;
    setQrCodeUrl(url);
    setIsQrModalOpen(true);
    toast({
      title: 'QR Pass Generated',
      description: `Visitor pass for ${visitorName} has been created.`,
    });
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Smart Entry Management</CardTitle>
          <CardDescription>
            Manage and monitor resident and visitor access in real-time.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="visitors">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="visitors">
                <QrCode className="mr-2 h-4 w-4" />
                Visitor Access
              </TabsTrigger>
              <TabsTrigger value="residents">
                <Fingerprint className="mr-2 h-4 w-4" />
                Resident Log
              </TabsTrigger>
            </TabsList>
            <TabsContent value="visitors" className="space-y-4">
              <div className="mt-4">
                <h3 className="text-md font-semibold mb-2">Pre-approve a Visitor</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <Label htmlFor="visitorName">Visitor Name</Label>
                    <Input id="visitorName" placeholder="e.g., John Doe" value={visitorName} onChange={(e) => setVisitorName(e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="purpose">Purpose of Visit</Label>
                    <Input id="purpose" placeholder="e.g., Delivery" value={purpose} onChange={(e) => setPurpose(e.target.value)} />
                  </div>
                  <div className="flex items-end">
                    <Button className="w-full bg-primary hover:bg-primary/90" onClick={handleGeneratePass}>Generate Pass</Button>
                  </div>
                </div>
              </div>
              <Card>
                <CardHeader className="px-4 py-3">
                  <h3 className="text-md font-semibold">Today's Visitor Log</h3>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Visitor</TableHead>
                        <TableHead className="text-center">Purpose</TableHead>
                        <TableHead className="text-center">Entry Time</TableHead>
                        <TableHead className="text-right">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {recentEntries.map((entry) => (
                        <TableRow key={entry.name}>
                          <TableCell>
                            <div className="font-medium">{entry.name}</div>
                          </TableCell>
                          <TableCell className="text-center">{entry.purpose}</TableCell>
                          <TableCell className="text-center">{entry.entryTime}</TableCell>
                          <TableCell className="text-right">
                            <Badge variant={entry.status === 'Inside' ? 'destructive' : 'secondary'} className="bg-opacity-70">
                              {entry.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="residents">
               <div className="flex items-center justify-center h-40 text-muted-foreground">
                  <p>Resident entry logs will appear here.</p>
               </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
      <Dialog open={isQrModalOpen} onOpenChange={setIsQrModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Visitor QR Pass</DialogTitle>
            <DialogDescription>
              Scan this QR code at the gate for entry. Valid for one-time use.
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center justify-center p-4">
            {qrCodeUrl && <Image src={qrCodeUrl} alt="Visitor QR Code" width={250} height={250} />}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
