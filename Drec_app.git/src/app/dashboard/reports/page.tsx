import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function ReportsPage() {
  return (
    <div>
      <PageHeader title="Reports" description="Generate and download monthly reports.">
        <Button>
          <Download className="mr-2 h-4 w-4" />
          Download Report
        </Button>
      </PageHeader>
       <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/50 h-96">
        <p className="text-muted-foreground">Report generation tools will be available here.</p>
      </div>
    </div>
  );
}
