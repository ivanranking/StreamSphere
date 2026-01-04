import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, HelpCircle, MessageCircle, Book, Video } from "lucide-react";

export default function Help() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-2">Help Center</h1>
          <p className="text-muted-foreground">
            Get help and support for Northflix
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MessageCircle className="mr-2 h-5 w-5" />
                Contact Support
              </CardTitle>
              <CardDescription>
                Get in touch with our support team for personalized assistance.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Our support team is available 24/7 to help you with any issues or questions.
              </p>
              <Button className="w-full">Contact Support</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Book className="mr-2 h-5 w-5" />
                User Guide
              </CardTitle>
              <CardDescription>
                Learn how to use cinema luo with our comprehensive guides.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Step-by-step guides to help you make the most of your streaming experience.
              </p>
              <Button variant="outline" className="w-full">View Guides</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Video className="mr-2 h-5 w-5" />
                Video Tutorials
              </CardTitle>
              <CardDescription>
                Watch video tutorials to learn Northflix features.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Visual guides to help you navigate and use all features effectively.
              </p>
              <Button variant="outline" className="w-full">Watch Videos</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <HelpCircle className="mr-2 h-5 w-5" />
                FAQ
              </CardTitle>
              <CardDescription>
                Find answers to frequently asked questions.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Quick answers to common questions about cinema luo and your account.
              </p>
              <Button variant="outline" className="w-full">Browse FAQ</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}