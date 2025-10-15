import { getDashboardStats, getTransactions } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';
import { PageHeader } from '@/components/dashboard/page-header';
import { StatCard } from '@/components/dashboard/stat-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Building, LandPlot, Users, Wallet, TrendingUp, TrendingDown, Hourglass, Bot } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { SalesChart } from '@/components/dashboard/sales-chart';

export default async function DashboardPage() {
  const stats = await getDashboardStats();
  const transactions = await getTransactions();

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Plots"
          value={stats.plots.total.toString()}
          icon={<Building className="h-4 w-4 text-muted-foreground" />}
          description={`${stats.plots.sold} sold, ${stats.plots.available} available`}
        />
        <StatCard
          title="Total Revenue"
          value={formatCurrency(stats.finance.totalRevenue)}
          icon={<TrendingUp className="h-4 w-4 text-muted-foreground" />}
          description={`Profit: ${formatCurrency(stats.finance.totalProfit)}`}
        />
        <StatCard
          title="Total Clients"
          value={stats.clients.total.toString()}
          icon={<Users className="h-4 w-4 text-muted-foreground" />}
          description="Buyers & Sellers"
        />
        <StatCard
          title="Pending Payments"
          value={formatCurrency(stats.finance.pendingPayments)}
          icon={<Hourglass className="h-4 w-4 text-muted-foreground" />}
          description="Across all clients"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle className="font-headline">Monthly Sales</CardTitle>
            <CardDescription>A summary of your sales revenue over the past months.</CardDescription>
          </CardHeader>
          <SalesChart transactions={transactions} />
        </Card>

        <Card className="col-span-4 lg:col-span-3">
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle className="font-headline">Gemini Chat Assistant</CardTitle>
              <CardDescription>
                Use natural language to manage your inventory.
              </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="/dashboard/chatbot">
                Start Chat
                <Bot className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm text-muted-foreground">
                <p>Try queries like:</p>
                <ul className="list-disc pl-5">
                    <li>"Show available plots in Block B"</li>
                    <li>"Add a 5 marla residential plot in block D"</li>
                    <li>"Generate report for October"</li>
                </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
