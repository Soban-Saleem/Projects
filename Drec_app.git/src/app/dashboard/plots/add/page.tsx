'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { useRouter } from 'next/navigation';
import { PageHeader } from '@/components/dashboard/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { addPlot } from '@/actions/data';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Adding Plot...' : 'Add Plot'}
    </Button>
  );
}

export default function AddPlotPage() {
  const router = useRouter();
  const { toast } = useToast();
  const initialState = { success: false, message: '' };
  const [state, dispatch] = useActionState(addPlot, initialState);

  useEffect(() => {
    if (state.success) {
      toast({
        title: 'Success',
        description: state.message,
      });
      router.push('/dashboard/plots');
    } else if (state.message) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
  }, [state, router, toast]);

  return (
    <>
      <PageHeader title="Add New Plot" description="Fill out the form to add a new plot to the inventory.">
         <Button variant="outline" asChild>
          <Link href="/dashboard/plots">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Plots
          </Link>
        </Button>
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle>Plot Details</CardTitle>
          <CardDescription>All fields are required.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={dispatch} className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="plotNumber">Plot Number</Label>
              <Input id="plotNumber" name="plotNumber" placeholder="e.g., 123" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="block">Block</Label>
              <Input id="block" name="block" placeholder="e.g., A" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="size">Size (Marla)</Label>
              <Input id="size" name="size" placeholder="e.g., 5" required />
            </div>
             <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <Select name="type" required>
                <SelectTrigger id="type">
                  <SelectValue placeholder="Select plot type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Residential">Residential</SelectItem>
                  <SelectItem value="Commercial">Commercial</SelectItem>
                </SelectContent>
              </Select>
            </div>
             <div className="space-y-2">
              <Label htmlFor="buyPrice">Buy Price (PKR)</Label>
              <Input id="buyPrice" name="buyPrice" type="number" placeholder="e.g., 4000000" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sellPrice">Sell Price (PKR)</Label>
              <Input id="sellPrice" name="sellPrice" type="number" placeholder="e.g., 4500000" required />
            </div>
            <div className="md:col-span-2 flex justify-end">
              <SubmitButton />
            </div>
          </form>
        </CardContent>
      </Card>
    </>
  );
}
