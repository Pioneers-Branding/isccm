import { Link } from 'react-router-dom';
import PolicyLayout, { GrievanceBox } from '@/components/PolicyLayout';
import { ORG, POLICY_UPDATED } from '@/config/privacy';

const PrivacyPolicyPage = () =>
<PolicyLayout title="Privacy Policy" subtitle="How we collect, use and protect your personal data">
    <p className="text-sm text-gray-500">
      Last updated: {POLICY_UPDATED} &nbsp;|&nbsp; Read in: <strong>English</strong> | <Link to="/privacy-policy-hi" lang="hi">हिन्दी</Link>
    </p>

    <p>
      This Privacy Policy explains how the {ORG.legal} ("we", "us") collects, uses and protects personal data through this
      website. It follows India's Digital Personal Data Protection Act, 2023 (the "DPDP Act") and the rules made under it.
      ISCCM membership records are maintained by ISCCM's national office under its own policy.
    </p>

    <h2>1. What personal data we collect</h2>
    <div className="overflow-x-auto mb-5">
      <table>
        <thead>
          <tr><th>Information</th><th>Where we collect it</th><th>Required?</th></tr>
        </thead>
        <tbody>
          <tr><td>Name, email address and message</td><td>Contact forms</td><td>Yes</td></tr>
          <tr><td>Phone number</td><td>Contact forms</td><td>Optional</td></tr>
          <tr><td>Name, membership number, email, subject and message</td><td>Members Forum feedback form</td><td>Yes</td></tr>
          <tr><td>Institution name, email, and the names of your team members</td><td>Quiz and event registration forms</td><td>Yes</td></tr>
          <tr><td>Your consent choices, and which version of this notice you saw</td><td>Every form</td><td>Recorded automatically when you submit</td></tr>
          <tr><td>Details in a data rights request, including any nominee's name and contact details</td><td><Link to="/data-request">Your Data Rights</Link> page</td><td>Only what is needed to handle your request</td></tr>
          <tr><td>Technical data such as IP address and browser type</td><td>Collected automatically by our hosting provider and by the third-party services listed in section 4 (such as embedded YouTube videos and Google Maps)</td><td>Automatic</td></tr>
        </tbody>
      </table>
    </div>
    <p>We do not use advertising or analytics trackers (such as the Meta Pixel or Google Analytics) on this website.</p>

    <h3>Information we publish</h3>
    <p>
      To serve our members, this website publishes the names, roles and photos of office bearers and committee members,
      the names and membership numbers of branch members (so members can confirm their membership), and photos from our
      events. If you appear on this website and would like your details or a photo removed, please use
      the <Link to="/data-request?type=remove-listing">Your Data Rights</Link> page.
    </p>

    <h2>2. Why we use it</h2>
    <ul>
      <li>To respond to your enquiry, feedback or registration. We do this with your consent, which you give by ticking the required box on our forms.</li>
      <li>To send you updates about our events, CMEs and newsletters by email or WhatsApp, <strong>only</strong> if you tick the optional updates box.</li>
      <li>To handle your data rights requests and complaints.</li>
      <li>To keep this website secure and to meet our legal obligations.</li>
    </ul>
    <p>We do not sell your personal data. We will not use it for any other purpose without asking you first.</p>

    <h2>3. Your consent and how to withdraw it</h2>
    <p>
      Our forms have two separate checkboxes. The first lets us use your details for the purpose of that form. The second,
      for updates and newsletters, is optional and unticked by default.
    </p>
    <p>You can withdraw either consent at any time, as easily as you gave it:</p>
    <ul>
      <li>Use the <Link to="/data-request?type=withdraw-marketing">Your Data Rights</Link> page;</li>
      <li>Reply "STOP" to any WhatsApp message from us;</li>
      <li>Click "Unsubscribe" in any newsletter email from us; or</li>
      <li>Contact our Grievance Officer (details in section 9).</li>
    </ul>
    <p>Withdrawing consent does not affect anything we did with your data before you withdrew it.</p>

    <h2>4. Who we share it with</h2>
    <p>We share personal data only with service providers that help us run this website and our events. They may use it only on our instructions.</p>
    <ul>
      <li><strong>Formester</strong> (online form service): receives and stores form submissions.</li>
      <li><strong>Amazon Web Services</strong>: stores some of the images and documents shown on this website.</li>
      <li><strong>YouTube and Google Maps</strong>: embedded videos and the map on our Contact page load from Google, which receives your IP address and browser details and may set cookies, under <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google's Privacy Policy</a>.</li>
      <li><strong>Unsplash</strong>: some images on this website load from Unsplash, which receives your IP address and browser details.</li>
      <li><strong>Event registration services</strong> such as eRegNow and Google Forms: when you register for an event through their links, they collect your details under their own privacy policies.</li>
      <li><strong>Our website hosting provider</strong>: hosts this website and keeps server logs.</li>
      <li><strong>Email and messaging providers</strong> our team uses to reply to you, such as email and WhatsApp.</li>
    </ul>
    <p>We may also disclose personal data when the law requires it. We do not share your data with advertisers.</p>

    <h2>5. How long we keep it</h2>
    <ul>
      <li><strong>Enquiries and Members Forum feedback:</strong> up to 12 months after our last contact with you.</li>
      <li><strong>Quiz and event registrations:</strong> up to 6 months after the event.</li>
      <li><strong>Updates and newsletter consent:</strong> until you withdraw it. We keep a record of the withdrawal so we can show we respected it.</li>
      <li><strong>Data rights requests and complaints:</strong> 2 years after the request is closed.</li>
      <li><strong>Server logs:</strong> up to 1 year, for security.</li>
    </ul>
    <p>After these periods, we delete the data or make it anonymous.</p>

    <h2>6. How we protect it</h2>
    <p>
      The whole website uses HTTPS encryption, and our forms only send data over secure connections. Access to form
      submissions is limited to people who need it to respond to you. We use service providers that offer appropriate
      security safeguards. If a personal data breach occurs, we will inform the people affected and the Data Protection
      Board of India as the law requires.
    </p>

    <h2>7. Your rights</h2>
    <p>Under the DPDP Act, you have the right to:</p>
    <ul>
      <li><strong>Access:</strong> get a summary of the personal data we hold about you, how we use it, and who we have shared it with;</li>
      <li><strong>Correction and erasure:</strong> ask us to correct, complete, update or delete your personal data;</li>
      <li><strong>Withdraw consent</strong> at any time (see section 3);</li>
      <li><strong>Grievance redressal:</strong> complain to us and get a response (see section 9); and</li>
      <li><strong>Nominate</strong> another person to exercise these rights on your behalf if you die or become unable to manage them.</li>
    </ul>
    <p>You can also ask for a copy of your data in a machine-readable format.</p>
    <h3>How to make a request</h3>
    <p>
      Use the <Link to="/data-request">Your Data Rights</Link> page, or contact our Grievance Officer. Before we delete, export
      or change any data, we will verify your identity by sending a one-time password (OTP) to the email or phone number you
      gave us, or by calling you back on it. We will acknowledge your request within 2 business days and aim to complete it
      within 15 business days.
    </p>

    <h2>8. Children</h2>
    <p>
      This website is for critical care professionals and is not intended for anyone under 18. If we learn that we have
      collected personal data from someone under 18 without verifiable consent from their parent or guardian, we will delete it.
    </p>

    <h2>9. Grievance Officer</h2>
    <p>If you have any question or complaint about how we handle your personal data, please contact our Grievance Officer:</p>
    <GrievanceBox />
    <p>
      We will acknowledge your complaint within 2 business days and aim to resolve it within 15 business days. If we cannot
      resolve it in this time, we will tell you why and when to expect a resolution.
    </p>
    <p>
      If you are not satisfied with our response, you may escalate your complaint to the Data Protection Board of India
      (DPBI) through its official portal: <a href="https://dpbi.gov.in" target="_blank" rel="noopener noreferrer">https://dpbi.gov.in</a>.
      Please contact our Grievance Officer first, as the Board expects you to use our grievance process before approaching it.
    </p>

    <h2>10. Changes to this policy</h2>
    <p>
      We may update this policy from time to time. The "Last updated" date at the top shows when it last changed. If a change
      affects how we use data you have already given us, we will ask for your consent again where required.
    </p>
  </PolicyLayout>;

export default PrivacyPolicyPage;
