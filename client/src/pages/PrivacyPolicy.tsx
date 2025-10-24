import { Card, CardContent } from "@/components/ui/card";
import { Shield, Users, Phone, Mail } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-4">
        <h1 className="text-2xl font-bold text-foreground mb-1">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground">
          Your privacy is important to us
        </p>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Introduction */}
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-foreground mb-2">
                  No Data Collection
                </h2>
                <p className="text-sm text-foreground leading-relaxed">
                  Bhuvaneshwari hotel respects your privacy. This website does not collect, store, 
                  or process any personal data. We do not use cookies, tracking technologies, 
                  or analytics tools that would collect information about you or your browsing behavior.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Last Updated */}
        <div className="text-sm text-muted-foreground">
          <strong>Last Updated:</strong> October 24, 2025
        </div>

        {/* Policy Sections */}
        <div className="space-y-6">
          {/* Information We Don't Collect */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-lg font-bold text-foreground mb-3">
                Information We Don't Collect
              </h2>
              <div className="space-y-3 text-foreground">
                <p>
                  This website is designed as an informational platform. We do not collect any 
                  personal information including, but not limited to:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Names, email addresses, or phone numbers</li>
                  <li>Payment or financial information</li>
                  <li>Location data or IP addresses</li>
                  <li>Browser or device information</li>
                  <li>Cookies or tracking identifiers</li>
                  <li>Usage analytics or browsing history</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Children's Privacy */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-foreground">
                    Children's Privacy Policy
                  </h2>
                </div>
              </div>
              <div className="space-y-3 text-foreground">
                <p>
                  We are committed to protecting the privacy of children. This website does not 
                  knowingly collect any information from children under the age of 13 (or the 
                  applicable age of digital consent in your jurisdiction).
                </p>
                <p>
                  Since we do not collect any personal information from any users, this policy 
                  inherently protects children's privacy. Parents and guardians can be confident 
                  that their children's information is safe when browsing our website.
                </p>
                <p className="font-semibold">
                  No registration, account creation, or personal information submission is 
                  required to use this website.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* No Permissions Required */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-lg font-bold text-foreground mb-3">
                No Permissions Required
              </h2>
              <div className="space-y-3 text-foreground">
                <p>
                  This website does not request or require any device permissions such as:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Camera or microphone access</li>
                  <li>Location services</li>
                  <li>Storage or file system access</li>
                  <li>Contacts or calendar access</li>
                  <li>Notification permissions</li>
                </ul>
                <p className="mt-3">
                  You can browse our hotel information, view room details, and check availability 
                  without granting any permissions or providing any personal data.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Contact for Booking */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-lg font-bold text-foreground mb-3">
                How to Book or Inquire
              </h2>
              <div className="space-y-3 text-foreground">
                <p>
                  If you wish to make a booking or inquiry, we encourage you to contact us 
                  directly using the following methods:
                </p>
                <div className="space-y-3 mt-4">
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium">Phone</p>
                      <p className="text-sm text-muted-foreground">+91 9945779967</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium">Email</p>
                      <p className="text-sm text-muted-foreground">info@bhuvaneshwarihotel.com</p>
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-sm">
                  When you contact us through external communication channels (phone, WhatsApp, 
                  or email), those communications are governed by the privacy policies of those 
                  respective services, not by this website.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Third-Party Links */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-lg font-bold text-foreground mb-3">
                Third-Party Services
              </h2>
              <div className="space-y-3 text-foreground">
                <p>
                  Our website may provide links to external communication services such as 
                  phone dialers or WhatsApp. When you use these features, you will be directed 
                  to external applications governed by their own privacy policies.
                </p>
                <p>
                  We are not responsible for the privacy practices of these third-party services. 
                  We recommend reviewing their privacy policies before sharing any personal information.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Changes to Privacy Policy */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-lg font-bold text-foreground mb-3">
                Changes to This Privacy Policy
              </h2>
              <div className="space-y-3 text-foreground">
                <p>
                  We may update this Privacy Policy from time to time. Any changes will be 
                  posted on this page with an updated "Last Updated" date. Since we do not 
                  collect contact information, we cannot notify you directly of changes.
                </p>
                <p>
                  We encourage you to review this Privacy Policy periodically for any updates.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-lg font-bold text-foreground mb-3">
                Questions About This Policy
              </h2>
              <div className="space-y-3 text-foreground">
                <p>
                  If you have any questions about this Privacy Policy, please contact us at:
                </p>
                <div className="mt-3 p-4 bg-muted rounded-lg">
                  <p className="font-semibold">Bhuvaneshwari hotel</p>
                  <p className="text-sm">98, CBI Road, Lakshmi Block, 10th Cross, Mangalagiri RT Nagar Post, Bengaluru</p>
                  <p className="text-sm">Phone: +91 9945779967</p>
                  <p className="text-sm">Email: info@bhuvaneshwarihotel.com</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Summary */}
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-6">
              <h2 className="text-lg font-bold text-foreground mb-3">
                Summary
              </h2>
              <ul className="space-y-2 text-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold mt-0.5">✓</span>
                  <span>No personal data collection</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold mt-0.5">✓</span>
                  <span>No cookies or tracking</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold mt-0.5">✓</span>
                  <span>No permissions required</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold mt-0.5">✓</span>
                  <span>Safe for children of all ages</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold mt-0.5">✓</span>
                  <span>Browse freely and safely</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
