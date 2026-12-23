import { Link } from 'react-router-dom';
import PolicyLayout from '@/components/PolicyLayout';
import { ORG, POLICY_UPDATED } from '@/config/privacy';

const TermsPage = () =>
<PolicyLayout title="Terms of Use" subtitle="The rules for using this website">
    <p className="text-sm text-gray-500">Last updated: {POLICY_UPDATED}</p>

    <p>These terms apply to your use of this website, run by the {ORG.legal} ("we", "us"). By using this website, you agree to them.</p>

    <h2>1. Professional and educational information</h2>
    <p>
      This website shares information about critical care medicine, our events and our activities for healthcare
      professionals. It is not medical advice for patients and does not replace clinical judgement or consultation with a
      qualified doctor.
    </p>

    <h2>2. Events and registrations</h2>
    <p>
      Event details, fees and schedules may change. Some registrations and payments are handled by third-party services such
      as eRegNow, under their own terms. Refund and cancellation terms are stated on each event's registration page.
    </p>

    <h2>3. Your responsibilities</h2>
    <ul>
      <li>Give accurate information, and submit only your own details or details you are authorised to share, such as your team members' names with their agreement.</li>
      <li>You must be 18 or older to use our forms.</li>
      <li>Do not misuse this website, for example by sending spam, uploading harmful code, or trying to gain unauthorised access.</li>
    </ul>

    <h2>4. Intellectual property</h2>
    <p>
      The text, images, logos, newsletters and documents on this website belong to us, ISCCM or our licensors. You may not
      copy or reuse them without written permission, except for personal, non-commercial use.
    </p>

    <h2>5. Third-party links and services</h2>
    <p>This website links to or uses services run by others. We are not responsible for their content or privacy practices.</p>

    <h2>6. Limitation of liability</h2>
    <p>
      We try to keep this website accurate and available, but it is provided "as is". To the extent permitted by law, we are
      not liable for any loss arising from your use of this website or reliance on its content.
    </p>

    <h2>7. Privacy</h2>
    <p>Our <Link to="/privacy-policy">Privacy Policy</Link> explains how we handle your personal data.</p>

    <h2>8. Changes to these terms</h2>
    <p>We may update these terms from time to time. The "Last updated" date shows when they last changed.</p>

    <h2>9. Governing law</h2>
    <p>These terms are governed by the laws of India. Courts in New Delhi have exclusive jurisdiction over any dispute arising from them.</p>

    <h2>10. Contact</h2>
    <p>
      {ORG.legal}, {ORG.address}. Phone: <a href={`tel:${ORG.phone.replace(/\s/g, '')}`}>{ORG.phone}</a>.
      Email: <a href={`mailto:${ORG.email}`}>{ORG.email}</a>.
    </p>
  </PolicyLayout>;

export default TermsPage;
