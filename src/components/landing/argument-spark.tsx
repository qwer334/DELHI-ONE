"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { generateArgumentSpark } from '@/app/actions';
import { Wand2, BrainCircuit, Loader2, AlertTriangle } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  topic: z.string().min(5, "Topic must be at least 5 characters long.").max(100),
  pastEventContent: z.string().min(20, "Content must be at least 20 characters long.").max(2000),
});

type FormValues = z.infer<typeof formSchema>;

export default function ArgumentSpark() {
  const [isLoading, setIsLoading] = useState(false);
  const [generatedArguments, setGeneratedArguments] = useState<string[]>([]);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: "",
      pastEventContent: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setGeneratedArguments([]);
    const result = await generateArgumentSpark(values);
    setIsLoading(false);

    if (result.success && result.data) {
      setGeneratedArguments(result.data.arguments);
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: result.error,
      });
    }
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <div className="flex items-center space-x-3">
          <Wand2 className="h-8 w-8 text-primary" />
          <div>
            <CardTitle className="font-headline text-2xl">Argument Spark</CardTitle>
            <CardDescription>AI-powered argument generation to sharpen your case.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex-grow flex flex-col">
          <CardContent className="space-y-4 flex-grow">
            <FormField
              control={form.control}
              name="topic"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Debate Topic</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 'Artificial intelligence in education'" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="pastEventContent"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Content from Past Events</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Paste snippets of past debates, articles, or key points..."
                      className="resize-none"
                      rows={5}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {generatedArguments.length > 0 && (
              <div className="pt-4">
                 <h3 className="font-semibold mb-2 flex items-center"><BrainCircuit className="h-5 w-5 mr-2 text-primary" />Generated Arguments:</h3>
                <ScrollArea className="h-48 w-full rounded-md border p-4">
                  <ul className="space-y-2">
                    {generatedArguments.map((arg, index) => (
                      <li key={index} className="text-sm">{`- ${arg}`}</li>
                    ))}
                  </ul>
                </ScrollArea>
              </div>
            )}
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                'Spark Arguments'
              )}
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
