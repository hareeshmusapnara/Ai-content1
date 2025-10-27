'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { useState, useTransition } from 'react'
import { Loader2, AlertTriangle, Lightbulb } from 'lucide-react'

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
import { Textarea } from '@/components/ui/textarea'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { runSuggestContentGaps } from '@/app/actions'
import type { SuggestContentGapsOutput } from '@/ai/flows/suggest-content-gaps'
import { Alert, AlertDescription, AlertTitle } from './ui/alert'
import { Skeleton } from './ui/skeleton'

const formSchema = z.object({
  topic: z
    .string()
    .min(3, 'Please enter a topic with at least 3 characters.')
    .max(100, 'Topic is too long.'),
  competitorAnalysis: z
    .string()
    .min(20, 'Please provide some analysis.')
    .max(1000, 'Analysis is too long.'),
})

export function GapFinder() {
  const [isPending, startTransition] = useTransition()
  const [result, setResult] = useState<SuggestContentGapsOutput | null>(null)
  const [error, setError] = useState<string | null>(null)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: '',
      competitorAnalysis: '',
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    setError(null)
    setResult(null)
    startTransition(async () => {
      const response = await runSuggestContentGaps(values)
      if (response.success) {
        setResult(response.data)
      } else {
        setError(response.error)
      }
    })
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Content Gap Identification</CardTitle>
          <CardDescription>
            Identify content gaps and get topic recommendations to improve
            audience reach and engagement.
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
                    <FormLabel>Main Topic</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 'Content Marketing'" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="competitorAnalysis"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Competitor Analysis Summary</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'Competitor A focuses on beginner guides, while Competitor B uses mostly video content. Neither covers advanced B2B strategies.'"
                        className="min-h-[120px]"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Summarize your competitors' content strengths and
                      weaknesses.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isPending}>
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Finding Gaps...
                  </>
                ) : (
                  'Suggest Topics'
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
                    <Skeleton className="h-6 w-3/4" />
                </CardHeader>
                <CardContent className="space-y-4">
                    <Skeleton className="h-5 w-1/3" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                     <Skeleton className="h-4 w-11/12" />
                    <Skeleton className="mt-4 h-5 w-1/4" />
                    <Skeleton className="h-16 w-full" />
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
              <CardTitle>Content Gap Analysis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="mb-2 flex items-center text-md font-semibold">
                  <Lightbulb className="mr-2 h-5 w-5 text-primary" />
                  Suggested Topics
                </h3>
                <ul className="list-disc space-y-1 pl-5 text-sm">
                  {result.suggestedTopics.map((topic, index) => (
                    <li key={index}>{topic}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-2 text-md font-medium">AI Reasoning</h3>
                <p className="rounded-md border bg-muted/50 p-4 text-sm text-muted-foreground">
                  {result.reasoning}
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
