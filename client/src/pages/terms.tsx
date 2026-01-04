import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, FileText, Shield, Users } from "lucide-react";

export default function Terms() {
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
          <h1 className="text-4xl font-bold text-foreground mb-2">Terms of Service</h1>
          <p className="text-muted-foreground">
            Terms and conditions for using cinema luo
          </p>
        </div>

        <div className="max-w-4xl space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="mr-2 h-5 w-5" />
                Agreement Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <p>
                These Terms of Service ("Terms") govern your use of cinema luo and our services.
                By accessing or using our platform, you agree to be bound by these Terms.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="mr-2 h-5 w-5" />
                User Responsibilities
              </CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <p>
                As a user of cinema luo, you agree to:
              </p>
              <ul>
                <li>Provide accurate and complete information when creating your account</li>
                <li>Use the service in compliance with applicable laws and regulations</li>
                <li>Respect the intellectual property rights of content creators</li>
                <li>Not engage in any activity that could harm or disrupt our services</li>
                <li>Keep your account credentials secure and confidential</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="mr-2 h-5 w-5" />
                Content and Usage Rights
              </CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <p>
                cinema luo provides access to a wide variety of digital content including movies,
                TV shows, and other media. Your access to this content is subject to:
              </p>
              <ul>
                <li>Geographic restrictions based on licensing agreements</li>
                <li>Age-appropriate content ratings and restrictions</li>
                <li>Bandwidth and usage limitations to ensure fair access for all users</li>
                <li>Prohibition of unauthorized downloading or redistribution</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Subscription and Billing</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <p>
                cinema luo offers various subscription plans with different features and pricing.
                By subscribing to our service, you agree to:
              </p>
              <ul>
                <li>Pay all applicable fees and charges</li>
                <li>Keep your payment information current and accurate</li>
                <li>Automatic renewal unless cancelled before the renewal date</li>
                <li>Our refund policy as outlined in our billing terms</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Privacy and Data Protection</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <p>
                Your privacy is important to us. We collect and use your personal information
                in accordance with our Privacy Policy. By using cinema luo, you consent to:
              </p>
              <ul>
                <li>Collection of usage data to improve our services</li>
                <li>Use of cookies and similar technologies for functionality</li>
                <li>Processing of payment information through secure third-party providers</li>
                <li>Communication regarding your account and our services</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Termination and Account Suspension</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <p>
                Northflix reserves the right to terminate or suspend your account for violations
                of these Terms, including but not limited to:
              </p>
              <ul>
                <li>Violation of intellectual property rights</li>
                <li>Unauthorized access or sharing of accounts</li>
                <li>Engaging in fraudulent or illegal activities</li>
                <li>Repeated violations of our community guidelines</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Changes to Terms</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray dark:prose-invert max-w-none">
              <p>
                We may update these Terms from time to time to reflect changes in our services,
                legal requirements, or business practices. We will notify users of significant
                changes through email or platform notifications.
              </p>
            </CardContent>
          </Card>

          <div className="text-center text-sm text-muted-foreground">
            <p>Last updated: {new Date().toLocaleDateString()}</p>
            <p className="mt-2">
              For questions about these terms, please{" "}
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