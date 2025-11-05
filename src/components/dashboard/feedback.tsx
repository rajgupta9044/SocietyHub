import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

export default function Feedback() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Feedback &amp; Complaints</CardTitle>
        <CardDescription>
          Submit your valuable feedback or raise a complaint.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <Label htmlFor="category">Category</Label>
            <Select>
                <SelectTrigger id="category">
                    <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="cleanliness">Cleanliness</SelectItem>
                    <SelectItem value="security">Security</SelectItem>
                    <SelectItem value="noise">Noise</SelectItem>
                    <SelectItem value="suggestion">Suggestion</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label htmlFor="subject">Subject</Label>
            <Input id="subject" placeholder="e.g., Waste disposal issue" />
          </div>
        </div>
        <div className="space-y-1">
          <Label htmlFor="message">Message</Label>
          <Textarea id="message" placeholder="Describe your issue or suggestion in detail..." />
        </div>
        <Button className='w-full bg-primary hover:bg-primary/90'>Submit Ticket</Button>
      </CardContent>
    </Card>
  );
}
