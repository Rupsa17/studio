'use client';

import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Logo } from '@/components/logo';
import { ReportForm } from '@/components/report-form';
import { ReportResult } from '@/components/report-result';
import type { SubmittedData, AIResult, Location } from '@/lib/types';
import { getAiSuggestion } from '@/app/actions';
import { fileToDataURI } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  const [result, setResult] = useState<AIResult | null>(null);
  const [submittedData, setSubmittedData] = useState<SubmittedData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleReportSubmit = async (data: {
    description: string;
    category: 'pothole' | 'garbage' | 'water_leak';
    photo?: File;
    location: Location | null;
  }) => {
    if (!data.location) {
      toast({
        variant: 'destructive',
        title: 'Location Required',
        description: 'Please provide your location to submit a report.',
      });
      return;
    }

    setIsLoading(true);

    try {
      let photoDataUri: string | undefined = undefined;
      if (data.photo) {
        photoDataUri = await fileToDataURI(data.photo);
      }

      const submission: SubmittedData = {
        issueCategory: data.category,
        issueDescription: data.description,
        issuePhotoDataUri: photoDataUri,
        locationDetails: `Latitude: ${data.location.latitude}, Longitude: ${data.location.longitude}`,
      };

      setSubmittedData(submission);

      const aiResponse = await getAiSuggestion(submission);

      if (aiResponse.error || !aiResponse.data) {
        throw new Error(aiResponse.error || 'Failed to get AI suggestion.');
      }

      setResult(aiResponse.data);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
      toast({
        variant: 'destructive',
        title: 'Submission Failed',
        description: errorMessage,
      });
      // Reset if AI call fails
      setSubmittedData(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setSubmittedData(null);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <header className="p-4 border-b bg-card">
        <div className="container mx-auto flex justify-between items-center">
          <Logo />
        </div>
      </header>
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          {!submittedData || !result ? (
            <div>
              <div className="text-center mb-8">
                <h1 className="text-4xl font-bold font-headline text-primary mb-2">Report a City Issue</h1>
                <p className="text-muted-foreground text-lg">
                  Help improve our city. Report potholes, garbage, or water leaks in just a few clicks.
                </p>
              </div>
              <Card className="shadow-lg">
                <CardContent className="p-6">
                  <ReportForm onSubmit={handleReportSubmit} isLoading={isLoading} />
                </CardContent>
              </Card>
            </div>
          ) : (
            <div>
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold font-headline text-primary mb-2">Issue Analysis & Suggestion</h1>
                    <p className="text-muted-foreground text-lg">
                        Our AI has analyzed the report and provided a suggested solution.
                    </p>
                </div>
                <ReportResult submittedData={submittedData} result={result} onReset={handleReset} />
            </div>
          )}
        </div>
      </main>
      <footer className="p-4">
        <div className="container mx-auto text-center text-muted-foreground text-sm">
            <Separator className="mb-4" />
            <p>&copy; {new Date().getFullYear()} CityFix. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
