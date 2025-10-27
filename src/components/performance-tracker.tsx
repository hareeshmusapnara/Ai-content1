'use client'

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  ChartContainer,
  ChartTooltip as ChartTooltipCore,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'

const chartData = [
  { month: 'January', engagement: 186, reach: 4800, conversions: 30 },
  { month: 'February', engagement: 305, reach: 5900, conversions: 45 },
  { month: 'March', engagement: 237, reach: 7200, conversions: 60 },
  { month: 'April', engagement: 273, reach: 8100, conversions: 75 },
  { month: 'May', engagement: 209, reach: 9500, conversions: 90 },
  { month: 'June', engagement: 214, reach: 10200, conversions: 110 },
]

const chartConfig = {
  engagement: {
    label: 'Engagement',
    color: 'hsl(var(--primary))',
  },
  reach: {
    label: 'Reach',
    color: 'hsl(var(--accent))',
  },
  conversions: {
    label: 'Conversions',
    color: 'hsl(var(--secondary-foreground))',
  },
} satisfies ChartConfig

const roiData = [
  { week: 'Week 1', actual: 1.5, predicted: 1.4 },
  { week: 'Week 2', actual: 1.8, predicted: 1.7 },
  { week: 'Week 3', actual: 2.1, predicted: 2.0 },
  { week: 'Week 4', actual: 2.5, predicted: 2.3 },
  { week: 'Week 5', actual: 2.3, predicted: 2.4 },
  { week: 'Week 6', actual: 2.8, predicted: 2.6 },
]

const roiChartConfig = {
  actual: {
    label: 'Actual ROI',
    color: 'hsl(var(--primary))',
  },
  predicted: {
    label: 'Predicted ROI',
    color: 'hsl(var(--accent))',
  },
} satisfies ChartConfig

export function PerformanceTracker() {
  return (
    <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Performance Metrics</CardTitle>
          <CardDescription>
            Overview of content reach and engagement over the last 6 months.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <BarChart data={chartData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
              />
              <YAxis />
              <ChartTooltipCore
                cursor={false}
                content={<ChartTooltipContent />}
              />
              <Legend />
              <Bar
                dataKey="engagement"
                fill="var(--color-engagement)"
                radius={4}
              />
              <Bar dataKey="reach" fill="var(--color-reach)" radius={4} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>ROI Prediction</CardTitle>
          <CardDescription>
            Tracking actual vs. AI-predicted return on investment.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={roiChartConfig} className="h-[300px] w-full">
            <LineChart data={roiData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="week"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
              />
              <YAxis
                tickFormatter={(value) => `${value}x`}
              />
              <ChartTooltipCore
                cursor={false}
                content={<ChartTooltipContent />}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="actual"
                stroke="var(--color-actual)"
                strokeWidth={2}
                dot={true}
              />
              <Line
                type="monotone"
                dataKey="predicted"
                stroke="var(--color-predicted)"
                strokeWidth={2}
                strokeDasharray="3 3"
                dot={true}
              />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
