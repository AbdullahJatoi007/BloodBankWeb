/**
 * Terms and Conditions Page
 * 
 * Legal terms and conditions for the Blood Bank application.
 */

import React from 'react';
import Layout from '../../components/Layout/Layout';
import Card, { CardHeader, CardTitle, CardBody } from '../../components/UI/Card';

const TermsAndConditions = () => {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Terms and Conditions</h1>
          <p className="text-gray-600">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        <Card>
          <CardBody>
            <div className="prose max-w-none">
              <h2>1. Acceptance of Terms</h2>
              <p>
                By accessing and using the Blood Bank application, you accept and agree to be bound by the terms and provision of this agreement.
              </p>

              <h2>2. Use License</h2>
              <p>
                Permission is granted to temporarily use the Blood Bank application for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul>
                <li>modify or copy the materials</li>
                <li>use the materials for any commercial purpose or for any public display</li>
                <li>attempt to reverse engineer any software contained in the application</li>
                <li>remove any copyright or other proprietary notations from the materials</li>
              </ul>

              <h2>3. Disclaimer</h2>
              <p>
                The materials within the Blood Bank application are provided on an 'as is' basis. Blood Bank makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>

              <h2>4. Limitations</h2>
              <p>
                In no event shall Blood Bank or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the Blood Bank application, even if Blood Bank or a Blood Bank authorized representative has been notified orally or in writing of the possibility of such damage.
              </p>

              <h2>5. Accuracy of Materials</h2>
              <p>
                The materials appearing in the Blood Bank application could include technical, typographical, or photographic errors. Blood Bank does not warrant that any of the materials on its application are accurate, complete, or current.
              </p>

              <h2>6. Links</h2>
              <p>
                Blood Bank has not reviewed all of the sites linked to our application and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Blood Bank of the site. Use of any such linked website is at the user's own risk.
              </p>

              <h2>7. Modifications</h2>
              <p>
                Blood Bank may revise these terms of service for its application at any time without notice. By using this application, you are agreeing to be bound by the then current version of these terms of service.
              </p>

              <h2>8. Governing Law</h2>
              <p>
                These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction in which Blood Bank operates and you irrevocably submit to the exclusive jurisdiction of the courts in that state or location.
              </p>

              <h2>9. User Responsibilities</h2>
              <p>
                Users of the Blood Bank application agree to:
              </p>
              <ul>
                <li>Provide accurate and truthful information</li>
                <li>Use the application only for legitimate blood donation purposes</li>
                <li>Respect the privacy and confidentiality of other users</li>
                <li>Not misuse the emergency features of the application</li>
                <li>Comply with all applicable laws and regulations</li>
              </ul>

              <h2>10. Medical Disclaimer</h2>
              <p>
                The Blood Bank application is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
              </p>

              <h2>11. Contact Information</h2>
              <p>
                If you have any questions about these Terms and Conditions, please contact us at:
              </p>
              <ul>
                <li>Email: legal@bloodbank.com</li>
                <li>Phone: +1 (555) 123-4567</li>
                <li>Address: 123 Health Street, Medical City, MC 12345</li>
              </ul>
            </div>
          </CardBody>
        </Card>
      </div>
    </Layout>
  );
};

export default TermsAndConditions;

