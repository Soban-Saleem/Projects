'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { Transaction } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { format, parseISO } from 'date-fns';

interface SalesChartProps {
  transactions: Transaction[];
}

export function SalesChart({ transactions }: SalesChartProps) {
  const chartData = transactions.reduce((acc, transaction) => {
    try {
      const month = format(parseISO(transaction['Transaction Date']), 'MMM yyyy');
      const price = parseFloat(transaction['Sell Price']);
      if (isNaN(price)) return acc;

      const existingMonth = acc.find((d) => d.month === month);

      if (existingMonth) {
        existingMonth.sales += price;
      } else {
        acc.push({ month, sales: price });
      }
    } catch (e) {
        // Ignore invalid dates
    }
    return acc;
  }, [] as { month: string; sales: number }[]).reverse();

  const chartConfig = {
    sales: {
      label: 'Sales',
      color: 'hsl(var(--primary))',
    },
  };

  return (
    <CardContent className="pl-2">
      <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
        <BarChart accessibilityLayer data={chartData}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tickFormatter={(value) => value.slice(0, 3)}
          />
          <YAxis
            tickFormatter={(value) => `₨${Number(value) / 1000000}M`}
          />
          <ChartTooltip
            content={<ChartTooltipContent 
                formatter={(value) => formatCurrency(value as number)}
            />}
          />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="sales" fill="var(--color-sales)" radius={4} />
        </BarChart>
      </ChartContainer>
    </CardContent>
  );
}