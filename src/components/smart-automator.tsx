'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { useState, useTransition } from 'react'
import {
  Loader2,
  AlertTriangle,
  Rocket,
  CheckCircle,
  XCircle,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { runAutomatePostBoosting } from '@/app/actions'
import type { AutomatePostBoostingOutput } from '@/ai/flows/automate-post-boosting'
import { Alert, AlertDescription, AlertTitle } from './ui/alert'
import { Skeleton } from './ui/skeleton'

const formSchema = z.object({
  platform: z.string({ required_error: 'Please select a platform.' }),
  contentId: z.string().min(1, 'Content ID is required.'),
  predictedEngagement: z.coerce.number().min(0).max(1),
  currentReach: z.coerce.number().min(0),
  budget: z.coerce.number().min(0),
})

export function SmartAutomator() {
  const [isPending, startTransition] = useTransition()
  const [result, setResult] = useState<AutomatePostBoostingOutput | null>(null)
  const [error, setError] = useState<string | null>(null)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      contentId: 'post_12345',
      predictedEngagement: 0.85,
      currentReach: 850,
      budget: 50,
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    setError(null)
    setResult(null)
    startTransition(async () => {
      const response = await runAutomatePostBoosting(values)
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
          <CardTitle>Smart Post Boosting</CardTitle>
          <CardDescription>
            Let AI decide when and how to boost your posts for maximum impact.
            Enter your content's metrics to get a recommendation.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
                          <SelectItem value="facebook">Facebook</SelectItem>
                          <SelectItem value="instagram">Instagram</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="contentId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Content ID</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., post_12345" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <FormField
                  control={form.control}
                  name="predictedEngagement"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Engagement</FormLabel>
                      <FormControl>
                        <Input type="number" step="0.01" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="currentReach"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Current Reach</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="budget"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Budget ($)</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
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
                    Analyzing...
                  </>
                ) : (
                  'Get Recommendation'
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
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                    <Skeleton className="h-4 w-4/5" />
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
              <CardTitle>AI Automation Recommendation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert variant={result.boosted ? 'default' : 'destructive'} className={result.boosted ? 'border-green-500' : 'border-red-500'}>
                {result.boosted ? (
                  <CheckCircle className="h-4 w-4 text-green-500" />
                ) : (
                  <XCircle className="h-4 w-4 text-red-500" />
                )}
                <AlertTitle>
                  {result.boosted
                    ? 'Recommendation: Boost Post'
                    : 'Recommendation: Do Not Boost'}
                </AlertTitle>
                <AlertDescription>{result.recommendation}</AlertDescription>
              </Alert>
              {result.retargetingSuggestion && (
                <div>
                  <h3 className="mb-2 text-md font-medium">
                    Retargeting Suggestion
                  </h3>
                  <p className="rounded-md border bg-muted/50 p-4 text-sm text-muted-foreground">
                    {result.retargetingSuggestion}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
