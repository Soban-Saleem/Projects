import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

export default function PaymentsPage() {
  return (
    <div>
      <PageHeader title="Payments" description="This is where you'll manage all payments.">
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Payment
        </Button>
      </PageHeader>
       <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/50 h-96">
        <p className="text-muted-foreground">Payments table will be displayed here.</p>
      </div>
    </div>
  );
}
