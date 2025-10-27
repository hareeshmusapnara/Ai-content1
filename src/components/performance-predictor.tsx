'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { useState, useTransition } from 'react'
import { Loader2, AlertTriangle, TrendingUp, Search } from 'lucide-react'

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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { runPredictContentPerformance } from '@/app/actions'
import type { PredictContentPerformanceOutput } from '@/ai/flows/predict-content-performance'
import { Alert, AlertDescription, AlertTitle } from './ui/alert'
import { Progress } from './ui/progress'
import { Skeleton } from './ui/skeleton'

const formSchema = z.object({
  content: z
    .string()
    .min(50, 'Content must be at least 50 characters.')
    .max(5000, 'Content is too long.'),
  platform: z.string({ required_error: 'Please select a platform.' }),
  keywords: z.string().min(3, 'Please enter at least one keyword.'),
})

export function PerformancePredictor() {
  const [isPending, startTransition] = useTransition()
  const [result, setResult] = useState<PredictContentPerformanceOutput | null>(
    null
  )
  const [error, setError] = useState<string | null>(null)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      content: '',
      keywords: '',
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    setError(null)
    setResult(null)
    startTransition(async () => {
      const response = await runPredictContentPerformance(values)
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
          <CardTitle>SEO and Engagement Prediction</CardTitle>
          <CardDescription>
            Predict your content's performance before you publish. Paste your
            content, select a platform, and add keywords.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Content</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Paste your blog post, ad copy, or social media update here..."
                        className="min-h-[150px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="platform"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Platform</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a platform" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="blog">Blog</SelectItem>
                          <SelectItem value="instagram">Instagram</SelectItem>
                          <SelectItem value="facebook">Meta Ads</SelectItem>
                          <SelectItem value="app-store">App Store</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="keywords"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Keywords</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., AI, marketing, SEO"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" disabled={isPending}>
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Predicting...
                  </>
                ) : (
                  'Predict Performance'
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
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Skeleton className="h-4 w-1/4" />
                    <Skeleton className="h-4 w-full" />
                </div>
                 <div className="space-y-2">
                    <Skeleton className="h-4 w-1/3" />
                    <Skeleton className="h-4 w-full" />
                </div>
                 <div className="space-y-2">
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-16 w-full" />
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
              <CardTitle>Performance Prediction</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="flex items-center text-md font-medium">
                    <Search className="mr-2 h-5 w-5 text-primary" />
                    SEO Score
                  </h3>
                  <span className="font-bold text-primary">
                    {Math.round(result.seoScore * 100)}%
                  </span>
                </div>
                <Progress value={result.seoScore * 100} />
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="flex items-center text-md font-medium">
                    <TrendingUp className="mr-2 h-5 w-5 text-accent" />
                    Engagement Score
                  </h3>
                  <span className="font-bold text-accent">
                    {Math.round(result.engagementScore * 100)}%
                  </span>
                </div>
                <Progress
                  value={result.engagementScore * 100}
                  className="[&>div]:bg-accent"
                />
              </div>
              <div>
                <h3 className="mb-2 text-md font-medium">
                  Suggested Improvements
                </h3>
                <p className="rounded-md border bg-muted/50 p-4 text-sm text-muted-foreground">
                  {result.suggestedImprovements}
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
