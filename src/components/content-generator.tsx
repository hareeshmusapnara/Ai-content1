'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { useState, useTransition } from 'react'
import {
  Bot,
  Clipboard,
  Instagram,
  Globe,
  Store,
  Loader2,
  AlertTriangle,
} from 'lucide-react'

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
import { Textarea } from '@/components/ui/textarea'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { runGenerateContentVariations } from '@/app/actions'
import type { GenerateContentVariationsOutput } from '@/ai/flows/generate-content-variations'
import { Alert, AlertDescription, AlertTitle } from './ui/alert'
import { useToast } from '@/hooks/use-toast'
import { Skeleton } from './ui/skeleton'

const formSchema = z.object({
  topic: z
    .string()
    .min(10, 'Please enter a topic with at least 10 characters.')
    .max(200, 'Topic is too long. Please keep it under 200 characters.'),
})

const platformIcons: { [key: string]: React.ReactNode } = {
  Blog: <Globe className="mr-2 h-4 w-4" />,
  Instagram: <Instagram className="mr-2 h-4 w-4" />,
  'Meta Ads': <Bot className="mr-2 h-4 w-4" />,
  'App Store': <Store className="mr-2 h-4 w-4" />,
}

export function ContentGenerator() {
  const [isPending, startTransition] = useTransition()
  const [result, setResult] = useState<GenerateContentVariationsOutput | null>(
    null
  )
  const [error, setError] = useState<string | null>(null)
  const { toast } = useToast()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: '',
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    setError(null)
    setResult(null)
    startTransition(async () => {
      const response = await runGenerateContentVariations(values)
      if (response.success) {
        setResult(response.data)
      } else {
        setError(response.error)
      }
    })
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast({
      title: 'Copied to clipboard!',
      description: 'Content has been copied successfully.',
    })
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Multi-Platform Content Generation</CardTitle>
          <CardDescription>
            Enter a topic or idea, and let our AI craft tailored content for
            various platforms.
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
                    <FormLabel>Topic/Idea</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'The benefits of AI in modern marketing strategies'"
                        className="min-h-[120px]"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Be as specific as you can for better results.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isPending}>
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  'Generate Content'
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
              <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent className="space-y-4">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-32 w-full" />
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
              <CardTitle>Generated Content</CardTitle>
              <CardDescription>
                Here are the AI-generated content variations for your topic.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue={result[0]?.platform}>
                <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
                  {result.map((variation) => (
                    <TabsTrigger
                      key={variation.platform}
                      value={variation.platform}
                    >
                      {platformIcons[variation.platform] || (
                        <Globe className="mr-2 h-4 w-4" />
                      )}
                      {variation.platform}
                    </TabsTrigger>
                  ))}
                </TabsList>
                {result.map((variation) => (
                  <TabsContent
                    key={variation.platform}
                    value={variation.platform}
                  >
                    <div className="relative mt-4 rounded-md border p-4">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute right-2 top-2 h-7 w-7"
                        onClick={() => copyToClipboard(variation.content)}
                      >
                        <Clipboard className="h-4 w-4" />
                        <span className="sr-only">Copy content</span>
                      </Button>
                      <p className="whitespace-pre-wrap text-sm">
                        {variation.content}
                      </p>
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
