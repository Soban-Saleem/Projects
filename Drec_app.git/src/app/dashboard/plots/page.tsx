import { getPlots } from "@/lib/api";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

export default async function PlotsPage() {
  const plots = await getPlots();

  return (
    <>
      <PageHeader title="Plots" description="Manage all property plots in Al-Raziq Garden.">
        <Button asChild>
          <Link href="/dashboard/plots/add">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Plot
          </Link>
        </Button>
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle>Plot Inventory</CardTitle>
          <CardDescription>A complete list of all plots in the system.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Plot No.</TableHead>
                <TableHead>Block</TableHead>
                <TableHead>Size (Marla)</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Sell Price</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {plots.map((plot) => (
                <TableRow key={plot['Plot ID']}>
                  <TableCell className="font-medium">{plot['Plot No.']}</TableCell>
                  <TableCell>{plot.Block}</TableCell>
                  <TableCell>{plot['Size (Marla)']}</TableCell>
                  <TableCell>
                    <Badge variant={plot.Type === 'Commercial' ? 'secondary' : 'outline'}>
                      {plot.Type}
                    </Badge>
                  </TableCell>
                  <TableCell>
                     <Badge 
                      variant={
                        plot.Status === 'Sold' ? 'destructive' : 
                        plot.Status === 'Available' ? 'default' : 
                        'outline'
                      }
                      className={plot.Status === 'Available' ? 'bg-green-600' : ''}
                    >
                      {plot.Status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">{formatCurrency(plot['Sell Price'])}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}