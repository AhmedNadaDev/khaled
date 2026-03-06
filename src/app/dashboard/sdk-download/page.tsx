"use client"

import { Download, Code, FileText, Star, ExternalLink } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { api } from "@/trpc/react"
import { useSession } from "next-auth/react"

export default function SDKDownloadPage() {
  const { data: session } = useSession();
  
  // Fetch data from database
  const { data: sdks, isLoading: sdksLoading, error: sdksError } = api.sdk.getAvailableSDKs.useQuery(undefined, { enabled: !!session?.user });
  const { data: codeExamples, isLoading: examplesLoading } = api.sdk.getCodeExamples.useQuery({}, { enabled: !!session?.user });
  const { data: documentation, isLoading: docsLoading } = api.sdk.getDocumentation.useQuery({}, { enabled: !!session?.user });

  // Loading state
  if (sdksLoading || examplesLoading || docsLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">SDK Download Center</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Loading SDKs and integration tools...</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-48 bg-gray-200 dark:bg-gray-800 rounded-lg animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  // Error state
  if (sdksError) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">SDK Download Center</h1>
          <p className="text-red-600 dark:text-red-400 mt-2">Error loading SDKs: {sdksError.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">SDK Download Center</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Download SDKs and integration tools for your platform</p>
      </div>

      <Tabs defaultValue="sdks" className="space-y-6">
        <TabsList>
          <TabsTrigger value="sdks">Available SDKs</TabsTrigger>
          <TabsTrigger value="examples">Code Examples</TabsTrigger>
          <TabsTrigger value="documentation">Documentation</TabsTrigger>
        </TabsList>

        <TabsContent value="sdks" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sdks?.map((sdk) => (
              <Card key={sdk.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{sdk.name}</CardTitle>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{sdk.description}</p>
                    </div>
                    <Badge variant="secondary">{sdk.version}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600 dark:text-gray-400">Size</p>
                      <p className="font-medium">{sdk.size}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 dark:text-gray-400">Downloads</p>
                      <p className="font-medium">{sdk.downloads}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 dark:text-gray-400">Updated</p>
                      <p className="font-medium">{sdk.lastUpdated}</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button className="flex-1" asChild>
                      <a href={sdk.downloadUrl} target="_blank" rel="noopener noreferrer">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </a>
                    </Button>
                    {sdk.documentationUrl && (
                      <Button variant="outline" size="icon" asChild>
                        <a href={sdk.documentationUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                    {sdk.githubUrl && (
                      <Button variant="outline" size="icon" asChild>
                        <a href={sdk.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Code className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="examples" className="space-y-6">
          {codeExamples && codeExamples.length > 0 ? (
            <Tabs defaultValue={codeExamples[0]?.language || "javascript"} className="space-y-4">
              <TabsList>
                {Array.from(new Set(codeExamples.map(ex => ex.language))).map((language) => (
                  <TabsTrigger key={language} value={language}>
                    {language.charAt(0).toUpperCase() + language.slice(1)}
                  </TabsTrigger>
                ))}
              </TabsList>

              {codeExamples.map((example) => (
                <TabsContent key={example.id} value={example.language}>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Code className="h-5 w-5" />
                        {example.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="relative">
                        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                          <code>{example.code}</code>
                        </pre>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="absolute top-2 right-2 bg-transparent"
                          onClick={() => navigator.clipboard.writeText(example.code)}
                        >
                          Copy
                        </Button>
                      </div>
                      {example.description && (
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-3">
                          {example.description}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-600 dark:text-gray-400">No code examples available</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="documentation" className="space-y-6">
          {documentation && documentation.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {documentation.map((doc) => (
                <Card key={doc.id}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      {doc.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      {doc.description}
                    </p>
                    <Button variant="outline" className="w-full bg-transparent" asChild>
                      <a href={doc.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        View {doc.category}
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-600 dark:text-gray-400">No documentation available</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
