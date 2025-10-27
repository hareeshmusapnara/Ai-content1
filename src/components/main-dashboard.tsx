'use client'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ContentGenerator } from './content-generator'
import { TrendAnalyzer } from './trend-analyzer'
import { PerformancePredictor } from './performance-predictor'
import { SmartAutomator } from './smart-automator'
import { PerformanceTracker } from './performance-tracker'
import { GapFinder } from './gap-finder'
import {
  Lightbulb,
  TrendingUp,
  Target,
  Bot,
  BarChart,
  Search,
} from 'lucide-react'

export function MainDashboard() {
  return (
    <Tabs defaultValue="generator" className="w-full">
      <TabsList className="grid w-full grid-cols-2 h-auto sm:grid-cols-3 lg:grid-cols-6">
        <TabsTrigger value="generator">
          <Lightbulb className="mr-2" />
          Generate
        </TabsTrigger>
        <TabsTrigger value="trends">
          <TrendingUp className="mr-2" />
          Trends
        </TabsTrigger>
        <TabsTrigger value="prediction">
          <Target className="mr-2" />
          Predict
        </TabsTrigger>
        <TabsTrigger value="automation">
          <Bot className="mr-2" />
          Automate
        </TabsTrigger>
        <TabsTrigger value="performance">
          <BarChart className="mr-2" />
          Performance
        </TabsTrigger>
        <TabsTrigger value="gaps">
          <Search className="mr-2" />
          Gaps
        </TabsTrigger>
      </TabsList>
      <div className="mt-6">
        <TabsContent value="generator">
          <ContentGenerator />
        </TabsContent>
        <TabsContent value="trends">
          <TrendAnalyzer />
        </TabsContent>
        <TabsContent value="prediction">
          <PerformancePredictor />
        </TabsContent>
        <TabsContent value="automation">
          <SmartAutomator />
        </TabsContent>
        <TabsContent value="performance">
          <PerformanceTracker />
        </TabsContent>
        <TabsContent value="gaps">
          <GapFinder />
        </TabsContent>
      </div>
    </Tabs>
  )
}
