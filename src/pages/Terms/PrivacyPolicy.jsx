/**
 * Privacy Policy Page
 * 
 * Privacy policy for the Blood Bank application.
 */

import React from 'react';
import Layout from '../../components/Layout/Layout';
import Card, { CardHeader, CardTitle, CardBody } from '../../components/UI/Card';

const PrivacyPolicy = () => {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
          <p className="text-gray-600">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        <Card>
          <CardBody>
            <div className="prose max-w-none">
              <h2>1. Information We Collect</h2>
              <p>
                We collect information you provide directly to us, such as when you create an account, use our services, or contact us for support.
              </p>
              <h3>Personal Information:</h3>
              <ul>
                <li>Name and contact information</li>
                <li>Email address and phone number</li>
                <li>Location information</li>
                <li>Blood type and medical information</li>
                <li>Profile picture (optional)</li>
              </ul>

              <h2>2. How We Use Your Information</h2>
              <p>We use the information we collect to:</p>
              <ul>
                <li>Provide, maintain, and improve our services</li>
                <li>Process transactions and send related information</li>
                <li>Send technical notices and support messages</li>
                <li>Respond to your comments and questions</li>
                <li>Monitor and analyze trends and usage</li>
                <li>Personalize and improve your experience</li>
              </ul>

              <h2>3. Information Sharing</h2>
              <p>
                We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy.
              </p>
              <p>We may share your information in the following circumstances:</p>
              <ul>
                <li>With your explicit consent</li>
                <li>To comply with legal obligations</li>
                <li>To protect our rights and safety</li>
                <li>In connection with a business transfer</li>
                <li>With service providers who assist us</li>
              </ul>

              <h2>4. Data Security</h2>
              <p>
                We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure.
              </p>

              <h2>5. Data Retention</h2>
              <p>
                We retain your personal information for as long as necessary to provide our services and fulfill the purposes outlined in this privacy policy, unless a longer retention period is required by law.
              </p>

              <h2>6. Your Rights</h2>
              <p>You have the right to:</p>
              <ul>
                <li>Access your personal information</li>
                <li>Correct inaccurate information</li>
                <li>Delete your account and data</li>
                <li>Object to processing of your information</li>
                <li>Data portability</li>
                <li>Withdraw consent at any time</li>
              </ul>

              <h2>7. Cookies and Tracking</h2>
              <p>
                We use cookies and similar tracking technologies to enhance your experience on our application. You can control cookie settings through your browser preferences.
              </p>

              <h2>8. Third-Party Services</h2>
              <p>
                Our application may contain links to third-party websites or services. We are not responsible for the privacy practices of these third parties. We encourage you to read their privacy policies.
              </p>

              <h2>9. Children's Privacy</h2>
              <p>
                Our services are not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13.
              </p>

              <h2>10. International Users</h2>
              <p>
                If you are accessing our services from outside the United States, please be aware that your information may be transferred to, stored, and processed in the United States.
              </p>

              <h2>11. Changes to This Policy</h2>
              <p>
                We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date.
              </p>

              <h2>12. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us at:
              </p>
              <ul>
                <li>Email: privacy@bloodbank.com</li>
                <li>Phone: +1 (555) 123-4567</li>
                <li>Address: 123 Health Street, Medical City, MC 12345</li>
              </ul>

              <h2>13. Medical Information</h2>
              <p>
                Medical information collected through our application is treated with the highest level of confidentiality and is used solely for the purpose of facilitating blood donation and matching donors with recipients.
              </p>

              <h2>14. Emergency Situations</h2>
              <p>
                In emergency situations, we may share your contact information with emergency services and medical professionals to facilitate urgent blood donations or medical assistance.
              </p>
            </div>
          </CardBody>
        </Card>
      </div>
    </Layout>
  );
};

export default PrivacyPolicy;

