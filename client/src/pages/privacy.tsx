import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Lock, Eye, Database, Cookie } from "lucide-react";

export default function Privacy() {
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
          <h1 className="text-4xl font-bold text-foreground mb-2">Privacy Policy</h1>
          <p className="text-muted-foreground">
            How cinema luo protects and uses your information
          </p>
        </div>

        <div className="max-w-4xl space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Lock className="mr-2 h-5 w-5" />
                Information We Collect
              </CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <p>
                Northflix collects information to provide and improve our streaming services.
                This includes:
              </p>
              <ul>
                <li>Account information (email, username, password)</li>
                <li>Usage data (movies watched, search history, preferences)</li>
                <li>Device information (browser type, IP address, screen resolution)</li>
                <li>Payment information (processed securely through third-party providers)</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Eye className="mr-2 h-5 w-5" />
                How We Use Your Information
              </CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <p>
                We use your information to:
              </p>
              <ul>
                <li>Provide personalized content recommendations</li>
                <li>Process payments and manage subscriptions</li>
                <li>Improve our services and user experience</li>
                <li>Communicate important updates and announcements</li>
                <li>Ensure platform security and prevent fraud</li>
                <li>Comply with legal obligations</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Database className="mr-2 h-5 w-5" />
                Data Storage and Security
              </CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <p>
                Your data is stored securely using industry-standard encryption and security measures:
              </p>
              <ul>
                <li>All sensitive data is encrypted in transit and at rest</li>
                <li>We use secure cloud infrastructure with regular security audits</li>
                <li>Access to personal data is restricted to authorized personnel only</li>
                <li>We regularly update our security measures to protect against new threats</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Cookie className="mr-2 h-5 w-5" />
                Cookies and Tracking
              </CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <p>
                cinema luo uses cookies and similar technologies to enhance your experience:
              </p>
              <ul>
                <li>Essential cookies for basic platform functionality</li>
                <li>Analytics cookies to understand usage patterns</li>
                <li>Preference cookies to remember your settings</li>
                <li>Marketing cookies to show relevant advertisements</li>
              </ul>
              <p>
                You can manage your cookie preferences in your account settings.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Information Sharing</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <p>
                We do not sell your personal information to third parties. We may share information:
              </p>
              <ul>
                <li>With service providers who help us operate our platform</li>
                <li>When required by law or to protect our rights</li>
                <li>In aggregated, anonymized form for research purposes</li>
                <li>With your explicit consent for specific purposes</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Your Rights and Choices</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <p>
                You have the following rights regarding your personal information:
              </p>
              <ul>
                <li>Access to your personal data</li>
                <li>Correction of inaccurate information</li>
                <li>Deletion of your account and associated data</li>
                <li>Data portability to another service</li>
                <li>Opt-out of marketing communications</li>
                <li>Restriction of certain data processing activities</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Data Retention</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <p>
                We retain your information for as long as necessary to provide our services:
              </p>
              <ul>
                <li>Account data is retained while your account is active</li>
                <li>Usage data is kept for up to 2 years for analytics</li>
                <li>Payment information is retained per legal requirements</li>
                <li>Deleted account data is removed within 30 days</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>International Data Transfers</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <p>
                cinema luo operates globally and may transfer your data internationally.
                We ensure appropriate safeguards are in place for all international transfers
                in compliance with applicable data protection laws.
              </p>
            </CardContent>
          </Card>

          <div className="text-center text-sm text-muted-foreground">
            <p>Last updated: {new Date().toLocaleDateString()}</p>
            <p className="mt-2">
              For privacy-related questions, please{" "}
              <Link href="/contact" className="text-primary hover:underline">
                contact us
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}