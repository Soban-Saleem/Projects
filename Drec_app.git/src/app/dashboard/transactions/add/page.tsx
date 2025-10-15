import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function AddTransactionPage() {
  return (
    <>
      <PageHeader title="Add New Transaction" description="Record a new property sale.">
         <Button variant="outline" asChild>
          <Link href="/dashboard/transactions">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Transactions
          </Link>
        </Button>
      </PageHeader>
       <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/50 h-96">
        <p className="text-muted-foreground">Transaction form will be here.</p>
      </div>
    </>
  );
}
