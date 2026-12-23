import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Send } from 'lucide-react';
import PolicyLayout from '@/components/PolicyLayout';
import { CONSENT_VERSION, DATA_REQUEST_ENDPOINT } from '@/config/privacy';

// Request types. The slug can be pre-selected with ?type=..., e.g. /data-request?type=withdraw-marketing
const REQUEST_TYPES: Record<string, string> = {
  access: 'Get a summary of my data',
  correct: 'Correct or update my data',
  delete: 'Delete my data',
  export: 'Export my data (machine-readable copy)',
  'remove-listing': 'Remove my name, details or photo from the website',
  'withdraw-marketing': 'Stop updates and newsletters (withdraw consent)',
  'withdraw-all': 'Withdraw all consent',
  nominate: 'Nominate someone to exercise my rights',
  complaint: 'Complaint or other request'
};

const selectClasses =
'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

const DataRequestPage = () => {
  const [searchParams] = useSearchParams();
  const initial = searchParams.get('type') ?? '';
  const [type, setType] = useState(initial in REQUEST_TYPES ? initial : '');
  const isNominate = type === 'nominate';

  return (
    <PolicyLayout title="Your Data Rights" subtitle="Access, correct or delete your data, withdraw consent, or nominate someone">
      <p>
        Under India's Digital Personal Data Protection Act, 2023, you can ask us to show, correct, delete or export the
        personal data you have shared with us, remove your details or photo from this website, stop updates and newsletters,
        withdraw your consent, or nominate someone to act for you. Use this form, or contact our Grievance Officer (details
        in our <Link to="/privacy-policy">Privacy Policy</Link>).
      </p>

      <div className="my-5 rounded-md border-l-4 border-[#035D8E] bg-gray-50 p-5 [&_p]:mb-1">
        <p className="font-semibold text-gray-900">What happens next</p>
        <p>1. We acknowledge your request within 2 business days.</p>
        <p>2. Before we delete, export or change any data, we verify your identity by sending a one-time password (OTP) to the email or phone number you gave us, or by calling you back on it.</p>
        <p>3. We aim to complete your request within 15 business days and will tell you once it is done.</p>
      </div>

      <form action={DATA_REQUEST_ENDPOINT} method="POST" acceptCharset="UTF-8" className="space-y-5">
        <input type="hidden" name="form_type" value="Data rights request" />

        <div className="space-y-2">
          <Label htmlFor="dr-type">What would you like us to do? *</Label>
          <select
            id="dr-type"
            name="request_type"
            required
            value={type ? REQUEST_TYPES[type] : ''}
            onChange={(e) => setType(Object.keys(REQUEST_TYPES).find((k) => REQUEST_TYPES[k] === e.target.value) ?? '')}
            className={selectClasses}>
            <option value="" disabled>Choose a request</option>
            {Object.entries(REQUEST_TYPES).map(([slug, label]) =>
            <option key={slug} value={label}>{label}</option>
            )}
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="dr-name">Your full name *</Label>
          <Input id="dr-name" name="name" required />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="dr-email">Email you gave us *</Label>
            <Input id="dr-email" name="email" type="email" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="dr-phone">Phone number (optional)</Label>
            <Input id="dr-phone" name="phone" type="tel" pattern="^[0-9+\- ]{10,15}$" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="dr-message">Describe what you need *</Label>
          <Textarea
            id="dr-message"
            name="message"
            rows={4}
            required
            placeholder="For example: which details to correct, or which page or photo to remove." />
        </div>

        {isNominate &&
        <fieldset className="space-y-4 rounded-md border border-gray-200 p-4">
            <legend className="px-1 font-semibold text-gray-900">Nominee details</legend>
            <p className="text-sm">
              Your nominee can exercise your data rights (access, correction, deletion) on your behalf if you pass away or
              become unable to manage them. We will ask for ID proof for you and your nominee when we verify this request.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="dr-nominee-name">Nominee's full name *</Label>
                <Input id="dr-nominee-name" name="nominee_name" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dr-nominee-relation">Relationship to you *</Label>
                <Input id="dr-nominee-relation" name="nominee_relationship" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dr-nominee-phone">Nominee's phone number *</Label>
                <Input id="dr-nominee-phone" name="nominee_phone" type="tel" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dr-nominee-email">Nominee's email</Label>
                <Input id="dr-nominee-email" name="nominee_email" type="email" />
              </div>
            </div>
          </fieldset>
        }

        <label className="flex cursor-pointer items-start gap-3 rounded-md border border-gray-200 bg-gray-50 p-4 text-sm">
          <input
            type="checkbox"
            name="identity_confirmation"
            value="yes"
            required
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#035D8E]" />
          <span>
            I confirm I am the person named above, or legally authorised to act for them. I understand ISCCM Delhi-Noida
            Branch will verify my identity before acting on this request, and will use these details only to handle it. *
          </span>
        </label>
        <input type="hidden" name="consent_version" value={CONSENT_VERSION} />

        <Button type="submit" className="bg-[#035D8E] hover:bg-[#024B74]">
          <Send className="mr-2 h-4 w-4" />
          Submit request
        </Button>
      </form>
    </PolicyLayout>);

};

export default DataRequestPage;
