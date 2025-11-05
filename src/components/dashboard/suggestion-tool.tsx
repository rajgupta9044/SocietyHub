'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Bot, Loader2, Sparkles } from 'lucide-react';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  generateSuggestion,
  type SuggestionInput,
} from '@/ai/flows/automated-suggestion-tool';
import { useToast } from '@/hooks/use-toast';

const FormSchema = z.object({
  requestOrComplaint: z.string().min(10, 'Please provide more details.'),
  contextInformation: z.string().optional(),
});

export default function SuggestionTool() {
  const [suggestion, setSuggestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      requestOrComplaint: '',
      contextInformation: '',
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsLoading(true);
    setSuggestion('');
    try {
      const result = await generateSuggestion(data as SuggestionInput);
      if (result.suggestedResponse) {
        setSuggestion(result.suggestedResponse);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Could not generate a suggestion.',
        });
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'An unexpected error occurred.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-accent" />
          <CardTitle className="font-headline">Automated Suggestion Tool</CardTitle>
        </div>
        <CardDescription>
          Generate canned responses for common resident requests.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="requestOrComplaint"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Request or Complaint</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'The elevator in B-wing has been down for 3 hours.'"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="contextInformation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Additional Context (Optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'Technician has been called. ETA is 2 hours.'"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                'Generate Suggestion'
              )}
            </Button>
          </form>
        </Form>
        {(isLoading || suggestion) && (
            <div className="mt-6 rounded-lg border bg-secondary/50 p-4">
                <h4 className="flex items-center text-sm font-semibold mb-2">
                    <Bot className="mr-2 h-4 w-4" />
                    Suggested Response
                </h4>
                {isLoading && !suggestion && (
                    <div className="space-y-2">
                        <div className="h-4 bg-muted rounded-full w-3/4 animate-pulse"></div>
                        <div className="h-4 bg-muted rounded-full w-full animate-pulse"></div>
                        <div className="h-4 bg-muted rounded-full w-1/2 animate-pulse"></div>
                    </div>
                )}
                {suggestion && (
                    <p className="text-sm text-foreground/90 whitespace-pre-wrap">{suggestion}</p>
                )}
            </div>
        )}
      </CardContent>
    </Card>
  );
}
