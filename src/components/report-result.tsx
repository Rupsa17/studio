'use client';

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import type { SubmittedData, AIResult, IssueCategory } from '@/lib/types';
import { Construction, Trash2, Droplets, MapPin, BrainCircuit, Lightbulb } from 'lucide-react';

interface ReportResultProps {
  submittedData: SubmittedData;
  result: AIResult;
  onReset: () => void;
}

const categoryDetails: { [key in IssueCategory]: { label: string; icon: React.ReactNode } } = {
  pothole: { label: 'Pothole', icon: <Construction className="h-5 w-5 text-muted-foreground" /> },
  garbage: { label: 'Garbage', icon: <Trash2 className="h-5 w-5 text-muted-foreground" /> },
  water_leak: { label: 'Water Leak', icon: <Droplets className="h-5 w-5 text-muted-foreground" /> },
};


export function ReportResult({ submittedData, result, onReset }: ReportResultProps) {
  const { issueCategory, issueDescription, issuePhotoDataUri, locationDetails } = submittedData;
  const { suggestedSolution, reasoning } = result;
  const category = categoryDetails[issueCategory];

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      <Card>
        <CardHeader>
          <CardTitle>Your Report Summary</CardTitle>
          <CardDescription>Here is the information you submitted.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {issuePhotoDataUri && (
              <div className="space-y-2">
                <h3 className="font-semibold">Submitted Photo</h3>
                <div className="overflow-hidden rounded-lg border">
                  <Image src={issuePhotoDataUri} alt="Submitted issue" width={400} height={300} className="object-cover w-full aspect-[4/3]" />
                </div>
              </div>
            )}
            <div className={`space-y-4 ${!issuePhotoDataUri && 'col-span-2'}`}>
                <div className="flex items-center space-x-3">
                    {category.icon}
                    <div>
                        <p className="text-sm text-muted-foreground">Category</p>
                        <p className="font-semibold">{category.label}</p>
                    </div>
                </div>
                <Separator/>
                <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-sm text-muted-foreground">Location</p>
                        <p className="font-semibold">{locationDetails}</p>
                    </div>
                </div>
                <Separator/>
                 <div>
                    <p className="text-sm text-muted-foreground">Description</p>
                    <p className="font-semibold italic">"{issueDescription}"</p>
                </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-primary/10 border-primary/20">
        <CardHeader>
            <div className="flex items-center space-x-3">
                <BrainCircuit className="h-8 w-8 text-primary"/>
                <div>
                    <CardTitle className="text-primary">AI Analysis</CardTitle>
                    <CardDescription>Our AI has analyzed the issue and suggests the following actions.</CardDescription>
                </div>
            </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="p-4 bg-background rounded-lg space-y-2">
            <div className="flex items-center gap-3">
                <Lightbulb className="h-5 w-5 text-accent-foreground"/>
                <h3 className="font-semibold text-lg">Suggested Solution</h3>
            </div>
            <p className="text-foreground/90">{suggestedSolution}</p>
          </div>
           <div className="p-4 bg-background/50 rounded-lg space-y-2">
            <h3 className="font-semibold text-muted-foreground">Reasoning</h3>
            <p className="text-sm text-muted-foreground">{reasoning}</p>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={onReset} className="w-full md:w-auto ml-auto" variant="ghost">Report Another Issue</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
