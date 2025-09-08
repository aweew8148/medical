"use client"

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart"

const chartData = [
  { day: "Monday", bpm: 78 },
  { day: "Tuesday", bpm: 80 },
  { day: "Wednesday", bpm: 75 },
  { day: "Thursday", bpm: 72 },
  { day: "Friday", bpm: 76 },
  { day: "Saturday", bpm: 79 },
  { day: "Sunday", bpm: 77 },
]

const chartConfig = {
  bpm: {
    label: "BPM",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

export default function VitalsChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <BarChart accessibilityLayer data={chartData} margin={{ top: 20, right: 20, left: 0, bottom: 0 }}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="day"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="dot" />}
        />
        <Bar dataKey="bpm" fill="var(--color-bpm)" radius={4} />
      </BarChart>
    </ChartContainer>
  )
}
