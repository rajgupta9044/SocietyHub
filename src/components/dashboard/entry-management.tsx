'use client';
import { useState, useEffect, useRef } from 'react';
import { Fingerprint, QrCode, ShieldCheck, Camera, KeyRound } from 'lucide-react';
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
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type PreApprovedVisitor = {
  visitorName: string;
  residentFlat: string;
  purpose: string;
  otp: string;
  qrData: string;
};

const recentEntries = [
  { name: 'Rohan Sharma', entryTime: '10:45 AM', purpose: 'Delivery', status: 'Exited' },
  { name: 'Priya Mehta', entryTime: '11:02 AM', purpose: 'Guest', status: 'Inside' },
  { name: 'Anil Kapoor', entryTime: '11:15 AM', purpose: 'Cab', status: 'Exited' },
  { name: 'Sunita Singh', entryTime: '11:30 AM', purpose: 'Guest', status: 'Inside' },
];

export default function EntryManagement() {
  const { toast } = useToast();
  
  // State for Resident Pre-approval
  const [visitorName, setVisitorName] = useState('');
  const [residentFlat, setResidentFlat] = useState('');
  const [purpose, setPurpose] = useState('');
  const [generatedPass, setGeneratedPass] = useState<PreApprovedVisitor | null>(null);
  const [preApprovedVisitors, setPreApprovedVisitors] = useState<PreApprovedVisitor[]>([]);

  // State for QR Modal
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);

  // State for Guard View
  const [otpInput, setOtpInput] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [scannedData, setScannedData] = useState<PreApprovedVisitor | null>(null);

  useEffect(() => {
    if (isScanning) {
      const getCameraPermission = async () => {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          console.error('Camera API not supported in this browser');
          setHasCameraPermission(false);
          toast({
            variant: 'destructive',
            title: 'Camera Not Supported',
            description: 'Your browser does not support camera access.',
          });
          return;
        }
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: true });
          setHasCameraPermission(true);

          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (error) {
          console.error('Error accessing camera:', error);
          setHasCameraPermission(false);
          toast({
            variant: 'destructive',
            title: 'Camera Access Denied',
            description: 'Please enable camera permissions in your browser settings to use this feature.',
          });
        }
      };

      getCameraPermission();

      return () => {
        if (videoRef.current && videoRef.current.srcObject) {
          const stream = videoRef.current.srcObject as MediaStream;
          stream.getTracks().forEach(track => track.stop());
        }
      };
    }
  }, [isScanning, toast]);


  const handleGeneratePass = () => {
    if (!visitorName || !residentFlat || !purpose) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please fill all fields to generate a pass.',
      });
      return;
    }
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const passData = {
      visitorName,
      residentFlat,
      purpose,
      otp,
      timestamp: new Date().toISOString(),
    };
    const qrData = JSON.stringify(passData);
    
    const newVisitor: PreApprovedVisitor = { ...passData, qrData };

    setGeneratedPass(newVisitor);
    setPreApprovedVisitors([...preApprovedVisitors, newVisitor]);
    setIsQrModalOpen(true);

    toast({
      title: 'Visitor Pass Generated!',
      description: `Share the QR Code and OTP with ${visitorName}.`,
    });
  };
  
  const handleVerifyEntry = () => {
    if (!scannedData) {
         toast({
            variant: 'destructive',
            title: 'No Scanned Data',
            description: 'Please scan a QR code first.',
        });
        return;
    }

    if (scannedData.otp === otpInput) {
      toast({
        title: 'Entry Verified!',
        description: `Access approved for ${scannedData.visitorName} to visit flat ${scannedData.residentFlat}.`,
      });
      setOtpInput('');
      setScannedData(null);
    } else {
      toast({
        variant: 'destructive',
        title: 'Invalid OTP',
        description: 'The OTP entered is incorrect. Please try again.',
      });
    }
  };


  const handleScanQr = () => {
    setIsScanning(true);
    setScannedData(null);
    setOtpInput('');
    // In a real application, you would use a library to decode the QR.
    // For this prototype, we'll simulate scanning and finding a pre-approved visitor.
    setTimeout(() => {
        setIsScanning(false);
        if (preApprovedVisitors.length > 0) {
            const randomVisitor = preApprovedVisitors[Math.floor(Math.random() * preApprovedVisitors.length)];
            try {
                // We're not actually decoding, just finding a valid entry.
                // In a real app, you would decode the QR from the camera feed.
                const parsedData = JSON.parse(randomVisitor.qrData);
                setScannedData(randomVisitor);
                toast({
                    title: "QR Code Scanned",
                    description: `QR for ${parsedData.visitorName} scanned. Please enter OTP to verify.`,
                })
            } catch (e) {
                toast({ variant: 'destructive', title: 'Invalid QR', description: 'Could not read visitor data from QR code.'})
            }
        } else {
             toast({ variant: 'destructive', title: 'No Visitors', description: 'No pre-approved visitors found to scan.'})
        }
    }, 4000);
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
          <Tabs defaultValue="approval">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="approval">
                <Fingerprint className="mr-2 h-4 w-4" />
                Visitor Pre-approval
              </TabsTrigger>
              <TabsTrigger value="guard">
                <ShieldCheck className="mr-2 h-4 w-4" />
                Guard View
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="approval" className="space-y-4 pt-4">
                <h3 className="text-md font-semibold">Generate a Secure Visitor Pass (QR + OTP)</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <Label htmlFor="visitorName">Visitor Name</Label>
                    <Input id="visitorName" placeholder="e.g., John Doe" value={visitorName} onChange={(e) => setVisitorName(e.target.value)} />
                  </div>
                   <div className="space-y-1">
                    <Label htmlFor="residentFlat">Your Flat No.</Label>
                    <Input id="residentFlat" placeholder="e.g., A-101" value={residentFlat} onChange={(e) => setResidentFlat(e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="purpose">Purpose of Visit</Label>
                    <Input id="purpose" placeholder="e.g., Delivery, Guest" value={purpose} onChange={(e) => setPurpose(e.target.value)} />
                  </div>
                </div>
                 <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90" onClick={handleGeneratePass}>Generate Secure Pass</Button>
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

             <TabsContent value="guard" className="space-y-4 pt-4">
                <div className='grid gap-8'>
                    <div>
                        <h3 className="text-md font-semibold">Verify Visitor Entry</h3>
                        <div className="flex flex-col md:flex-row items-center gap-4 mt-2">
                             <Button className="w-full md:w-auto h-10 bg-primary hover:bg-primary/90" onClick={handleScanQr} disabled={isScanning}>
                                {isScanning ? 'Scanning...' : <><Camera className='mr-2 h-4 w-4' /> Scan QR Pass</>}
                            </Button>
                            {scannedData && (
                                <div className="flex-grow w-full flex items-center gap-2">
                                    <div className="space-y-1 flex-grow">
                                        <Label htmlFor="otpInput">Enter OTP for {scannedData.visitorName}</Label>
                                        <Input id="otpInput" placeholder="Enter 6-digit OTP" value={otpInput} onChange={(e) => setOtpInput(e.target.value)} maxLength={6}/>
                                    </div>
                                    <div className="flex items-end h-full">
                                        <Button className="h-10 bg-primary hover:bg-primary/90 mt-auto" onClick={handleVerifyEntry}>
                                            <KeyRound className="mr-2 h-4 w-4"/>
                                            Verify
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {isScanning && (
                <Card className="mt-4">
                    <CardContent className="p-4">
                        <div className="aspect-video bg-black rounded-md flex items-center justify-center text-white relative">
                            <video ref={videoRef} className="w-full h-full object-cover rounded-md" autoPlay muted playsInline />
                            {hasCameraPermission === false && (
                                <Alert variant="destructive" className='w-auto m-4'>
                                    <AlertTitle>Camera Access Required</AlertTitle>
                                    <AlertDescription>
                                        Please allow camera access to use this feature.
                                    </AlertDescription>
                                </Alert>
                            )}
                             <div className='absolute w-48 h-48 border-4 border-dashed border-green-400 rounded-lg animate-pulse'></div>
                        </div>
                    </CardContent>
                </Card>
                )}


                <Card>
                    <CardHeader>
                        <CardTitle className="text-md">Pre-approved Visitors List</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Visitor</TableHead>
                                    <TableHead>Resident Flat</TableHead>
                                    <TableHead>Purpose</TableHead>
                                    <TableHead className='text-right'>OTP</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {preApprovedVisitors.length > 0 ? (
                                    preApprovedVisitors.map((v, i) => (
                                        <TableRow key={i}>
                                            <TableCell>{v.visitorName}</TableCell>
                                            <TableCell>{v.residentFlat}</TableCell>
                                            <TableCell>{v.purpose}</TableCell>
                                            <TableCell className='text-right font-mono'>{v.otp}</TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={4} className="text-center h-24 text-muted-foreground">No pre-approved visitors yet.</TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
      <Dialog open={isQrModalOpen} onOpenChange={setIsQrModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Secure Visitor Pass</DialogTitle>
            <DialogDescription>
              Share this QR code and the OTP with your visitor. Both are required for entry.
            </DialogDescription>
          </DialogHeader>
          {generatedPass && (
              <div className="space-y-4">
                <div className="flex items-center justify-center p-4 bg-muted/50 rounded-lg">
                    <Image src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(generatedPass.qrData)}`} alt="Visitor QR Code" width={250} height={250} />
                </div>
                 <div className="text-center p-4 rounded-lg border">
                    <p className="text-sm text-muted-foreground">One-Time Password</p>
                    <p className="text-4xl font-bold tracking-widest text-primary">{generatedPass.otp}</p>
                </div>
              </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
