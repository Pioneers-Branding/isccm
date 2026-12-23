// DPDP consent block for every form that posts personal data.
// Place it inside the <form>, just before the submit button.
// The consent version lives in src/config/privacy.ts; bump it whenever this wording or the Privacy Policy changes.
import { CONSENT_VERSION } from '@/config/privacy';

interface ConsentCheckboxesProps {
  /** The personal data this form collects, e.g. "your name, email and phone number" */
  dataUsed: string;
  /** Why it is collected; completes "only to ...", e.g. "respond to your message" */
  purpose: string;
  /** Optional extra sentence for the "Why we need this" note */
  note?: string;
}

const ConsentCheckboxes = ({ dataUsed, purpose, note }: ConsentCheckboxesProps) =>
<div className="space-y-3 rounded-md border border-gray-200 bg-gray-50 p-4 text-left text-sm text-gray-600">
    <p className="text-xs leading-relaxed">
      <span className="font-semibold text-gray-800">Why we need this:</span> We use {dataUsed} only
      to {purpose}. {note ? `${note} ` : ''}We don't sell your data. You can withdraw your consent anytime
      on our{' '}
      <a href="/data-request?type=withdraw-marketing" target="_blank" rel="noopener noreferrer" className="text-[#035D8E] underline">
        Your Data Rights
      </a> page.
    </p>

    <label className="flex cursor-pointer items-start gap-3">
      <input
      type="checkbox"
      name="consent_privacy"
      value="yes"
      required
      className="mt-0.5 h-4 w-4 shrink-0 accent-[#035D8E]" />
      <span>
        I agree to ISCCM Delhi-Noida Branch using my details for this purpose, as explained in the{' '}
        <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-[#035D8E] underline">
          Privacy Policy
        </a>{' '}
        (<a href="/privacy-policy-hi" lang="hi" target="_blank" rel="noopener noreferrer" className="text-[#035D8E] underline">हिन्दी</a>). *
      </span>
    </label>

    <label className="flex cursor-pointer items-start gap-3">
      <input
      type="checkbox"
      name="consent_marketing"
      value="yes"
      className="mt-0.5 h-4 w-4 shrink-0 accent-[#035D8E]" />
      <span>
        Send me updates about ISCCM Delhi-Noida events, CMEs and newsletters by email or WhatsApp. (Optional)
      </span>
    </label>

    <input type="hidden" name="consent_version" value={CONSENT_VERSION} />
  </div>;

export default ConsentCheckboxes;
