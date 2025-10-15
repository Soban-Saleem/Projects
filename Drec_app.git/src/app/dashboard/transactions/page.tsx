import { getTransactionsWithDetails } from "@/lib/api";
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
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export default async function TransactionsPage() {
  const transactions = await getTransactionsWithDetails();

  return (
    <>
      <PageHeader
        title="Transactions"
        description="Review all sales and purchases."
      >
        <Button asChild>
          <Link href="/dashboard/transactions/add">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Transaction
          </Link>
        </Button>
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>A complete record of all sales.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Plot</TableHead>
                <TableHead className="hidden sm:table-cell">Buyer</TableHead>
                <TableHead className="hidden sm:table-cell">Seller</TableHead>
                <TableHead className="hidden md:table-cell">Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((transaction) => (
                <TableRow key={transaction["Transaction ID"]}>
                  <TableCell>
                    <div className="font-medium">
                      Plot {transaction.plot?.["Plot No."]}
                    </div>
                    <div className="hidden text-sm text-muted-foreground md:inline">
                      Block {transaction.plot?.Block}
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">{transaction.buyer?.Name}</TableCell>
                  <TableCell className="hidden sm:table-cell">{transaction.seller?.Name}</TableCell>
                  <TableCell className="hidden md:table-cell">
                    {transaction["Transaction Date"]}
                  </TableCell>
                  <TableCell className="text-right">
                    {formatCurrency(transaction["Sell Price"])}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
