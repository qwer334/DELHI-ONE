
"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import { verifiedEmails } from '@/lib/verified-emails';

export default function VerificationCheck() {
  const [email, setEmail] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleVerification = () => {
    if (!email) {
      toast({
        title: 'Error',
        description: 'Please enter an email address.',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);
    setResult(null);

    // Simulate a network request
    setTimeout(() => {
      const normalizedEmail = email.toLowerCase();
      const message = verifiedEmails[normalizedEmail];

      if (message) {
        setResult(message);
      } else {
        toast({
          title: 'Not Found',
          description: 'This email is not on our verification list.',
          variant: 'destructive',
        });
      }
      setLoading(false);
    }, 500);
  };

  return (
    <section>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Check Your Verification Status</CardTitle>
          <CardDescription>Enter your email to see if you're on the list.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex w-full max-w-lg items-center space-x-2">
            <Input
              type="email"
              placeholder="your.email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleVerification()}
            />
            <Button onClick={handleVerification} disabled={loading}>
              {loading ? 'Checking...' : 'Check Verification'}
            </Button>
          </div>
          {result && (
            <Alert className="mt-4">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Verification Successful!</AlertTitle>
                <AlertDescription className="font-bold text-lg text-primary">
                    {result}
                </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
