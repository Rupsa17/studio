'use client';

import { useState, useMemo } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import type { Location, IssueCategory } from '@/lib/types';
import { MapPin, Image as ImageIcon, Loader2, Construction, Trash2, Droplets } from 'lucide-react';

const formSchema = z.object({
  category: z.enum(['pothole', 'garbage', 'water_leak'], {
    required_error: 'Please select an issue category.',
  }),
  description: z.string().min(10, 'Please provide a description of at least 10 characters.').max(500),
  photo: z.instanceof(File).optional(),
  location: z
    .object({
      latitude: z.number(),
      longitude: z.number(),
    })
    .nullable(),
});

type ReportFormValues = z.infer<typeof formSchema>;

interface ReportFormProps {
  onSubmit: (data: ReportFormValues) => void;
  isLoading: boolean;
}

const issueCategories: { value: IssueCategory; label: string; icon: React.ReactNode }[] = [
  { value: 'pothole', label: 'Pothole', icon: <Construction className="mr-2 h-4 w-4" /> },
  { value: 'garbage', label: 'Garbage', icon: <Trash2 className="mr-2 h-4 w-4" /> },
  { value: 'water_leak', label: 'Water Leak', icon: <Droplets className="mr-2 h-4 w-4" /> },
];

export function ReportForm({ onSubmit, isLoading }: ReportFormProps) {
  const [locationLoading, setLocationLoading] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<ReportFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      category: undefined,
      description: '',
      photo: undefined,
      location: null,
    },
  });

  const handleGetLocation = () => {
    setLocationLoading(true);
    if (!navigator.geolocation) {
      toast({
        variant: 'destructive',
        title: 'Geolocation not supported',
        description: 'Your browser does not support geolocation.',
      });
      setLocationLoading(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const newLocation: Location = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };
        form.setValue('location', newLocation, { shouldValidate: true });
        toast({
          title: 'Location Captured',
          description: 'Your current location has been recorded.',
        });
        setLocationLoading(false);
      },
      () => {
        toast({
          variant: 'destructive',
          title: 'Unable to retrieve location',
          description: 'Please ensure location services are enabled for your browser.',
        });
        setLocationLoading(false);
      }
    );
  };
  
  const location = form.watch('location');

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Issue Category</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select the type of issue" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {issueCategories.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      <div className="flex items-center">{cat.icon}{cat.label}</div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea placeholder="Describe the issue in detail..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="photo"
            render={({ field: { onChange, ...rest } }) => (
              <FormItem>
                <FormLabel>Photo (Optional)</FormLabel>
                <FormControl>
                   <Input 
                      type="file" 
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          onChange(file);
                          setPhotoPreview(URL.createObjectURL(file));
                        }
                      }}
                      {...rest}
                    />
                </FormControl>
                {photoPreview && (
                  <div className="mt-4">
                    <Image src={photoPreview} alt="Preview" width={100} height={100} className="rounded-md object-cover" />
                  </div>
                )}
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormItem>
            <FormLabel>Location</FormLabel>
            <div className="space-y-2">
              <Button type="button" variant="outline" onClick={handleGetLocation} disabled={locationLoading} className="w-full">
                {locationLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <MapPin className="mr-2 h-4 w-4" />
                )}
                {location ? 'Update My Location' : 'Get My Location'}
              </Button>
              {location && (
                  <p className="text-sm text-muted-foreground text-center bg-secondary p-2 rounded-md">Location captured successfully!</p>
              )}
            </div>
            <FormMessage>{form.formState.errors.location?.message}</FormMessage>
          </FormItem>
        </div>

        <Button type="submit" disabled={isLoading} className="w-full">
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : 'Report Issue'}
        </Button>
      </form>
    </Form>
  );
}
