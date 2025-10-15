'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { useRouter } from 'next/navigation';
import { PageHeader } from '@/components/dashboard/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { addBlock } from '@/actions/data';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Adding Block...' : 'Add Block'}
    </Button>
  );
}

export default function AddBlockPage() {
  const router = useRouter();
  const { toast } = useToast();
  const initialState = { success: false, message: '' };
  const [state, dispatch] = useActionState(addBlock, initialState);

  useEffect(() => {
    if (state.success) {
      toast({
        title: 'Success',
        description: state.message,
      });
      router.push('/dashboard/blocks');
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
      <PageHeader title="Add New Block" description="Fill out the form to add a new block.">
         <Button variant="outline" asChild>
          <Link href="/dashboard/blocks">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Blocks
          </Link>
        </Button>
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle>Block Details</CardTitle>
          <CardDescription>All fields are required.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={dispatch} className="grid gap-6 max-w-lg">
            <div className="space-y-2">
              <Label htmlFor="blockName">Block Name</Label>
              <Input id="blockName" name="blockName" placeholder="e.g., Z" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="totalPlots">Total Plots</Label>
              <Input id="totalPlots" name="totalPlots" type="number" placeholder="e.g., 100" required />
            </div>
            <div className="flex justify-end">
              <SubmitButton />
            </div>
          </form>
        </CardContent>
      </Card>
    </>
  );
}
