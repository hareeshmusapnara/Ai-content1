'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { useState, useTransition } from 'react'
import { Loader2, AlertTriangle, List, Star, FlaskConical, Target } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { runAnalyzeContentTrends } from '@/app/actions'
import type { AnalyzeContentTrendsOutput } from '@/ai/flows/analyze-content-trends'
import { Alert, AlertDescription, AlertTitle } from './ui/alert'
import { Skeleton } from './ui/skeleton'
import { Separator } from './ui/separator'

const formSchema = z.object({
  topic: z
    .string()
    .min(3, 'Please enter a topic with at least 3 characters.')
    .max(100, 'Topic is too long.'),
  competitors: z.string().min(1, 'Please enter at least one competitor URL.'),
})

export function TrendAnalyzer() {
  const [isPending, startTransition] = useTransition()
  const [result, setResult] = useState<AnalyzeContentTrendsOutput | null>(null)
  const [error, setError] = useState<string | null>(null)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: '',
      competitors: '',
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    setError(null)
    setResult(null)
    const competitorsArray = values.competitors
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean)

    startTransition(async () => {
      const response = await runAnalyzeContentTrends({
        topic: values.topic,
        competitors: competitorsArray,
      })
      if (response.success) {
        setResult(response.data)
      } else {
        setError(response.error)
      }
    })
  }

  const ResultCard = ({
    title,
    icon,
    data,
  }: {
    title: string
    icon: React.ReactNode
    data: string[]
  }) => (
    <div>
      <h3 className="mb-2 flex items-center text-md font-semibold">
        {icon}
        {title}
      </h3>
      <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
        {data.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  )

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Trend and Competitor Analysis</CardTitle>
          <CardDescription>
            Get AI-driven insights into current trends and competitor content
            strategies.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="topic"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Topic</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 'SaaS Marketing'" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="competitors"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Competitor URLs</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., hubspot.com, mailchimp.com"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Enter comma-separated URLs of your competitors.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isPending}>
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  'Analyze Trends'
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      <div>
        {isPending && (
           <Card>
            <CardHeader>
              <Skeleton className="h-6 w-3/5" />
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Skeleton className="h-5 w-1/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
              <Separator />
               <div className="space-y-2">
                <Skeleton className="h-5 w-1/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-11/12" />
              </div>
              <Separator />
               <div className="space-y-2">
                <Skeleton className="h-5 w-1/4" />
                <Skeleton className="h-4 w-full" />
              </div>
            </CardContent>
          </Card>
        )}
        {error && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Analysis Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <ResultCard
                title="Trending Topics"
                icon={<List className="mr-2 h-5 w-5 text-primary" />}
                data={result.trendingTopics}
              />
              <Separator />
              <ResultCard
                title="Competitor Strategies"
                icon={<Star className="mr-2 h-5 w-5 text-accent" />}
                data={result.competitorStrategies}
              />
              <Separator />
              <ResultCard
                title="Content Gaps"
                icon={<Search className="mr-2 h-5 w-5 text-primary" />}
                data={result.contentGaps}
              />
              <Separator />
              <ResultCard
                title="Recommendations"
                icon={<FlaskConical className="mr-2 h-5 w-5 text-accent" />}
                data={result.recommendations}
              />
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
