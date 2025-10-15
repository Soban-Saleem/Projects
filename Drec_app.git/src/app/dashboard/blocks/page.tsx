import { getBlocks, getPlots } from "@/lib/api";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { PlusCircle, Building } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Link from "next/link";

export default async function BlocksPage() {
  const blocks = await getBlocks();
  const plots = await getPlots();

  const blockStats = blocks.map(block => {
    const blockPlots = plots.filter(p => p.Block === block['Block Name']);
    const sold = blockPlots.filter(p => p.Status === 'Sold').length;
    const available = blockPlots.filter(p => p.Status === 'Available').length;
    return {
      ...block,
      sold,
      available,
      total: blockPlots.length
    };
  });

  return (
    <>
      <PageHeader title="Blocks" description="Manage all property blocks in Al-Raziq Garden.">
        <Button asChild>
          <Link href="/dashboard/blocks/add">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Block
          </Link>
        </Button>
      </PageHeader>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {blockStats.map((block) => (
          <Link href="#" key={block['Block ID']}>
            <Card className="hover:border-primary transition-colors hover:shadow-md">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xl font-headline">Block {block['Block Name']}</CardTitle>
                <Building className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{block.total} Plots</div>
                <p className="text-xs text-muted-foreground">
                  {block.sold} Sold, {block.available} Available
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}