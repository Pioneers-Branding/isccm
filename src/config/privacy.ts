// DPDP settings shared by the Privacy Policy, Terms, Data Rights page and consent checkboxes.
// Edit the details here once; every page updates.
//
// TODO (client): fill in the Grievance Officer's full name. DPDP expects a named person.
// Until it is filled in, the pages show the role and the branch's contact details instead.

export const ORG = {
  brand: 'ISCCM Delhi-Noida Branch',
  legal: 'Indian Society of Critical Care Medicine (ISCCM), Delhi-Noida Branch',
  address: '805, 8th Floor, Shakuntala Apartments, Nehru Place, New Delhi 110019',
  phone: '+91 80769 94708',
  email: 'isccmdelhichapter@gmail.com'
};

export const GRIEVANCE = {
  name: '', // e.g. 'Dr. Full Name'
  email: 'isccmdelhichapter@gmail.com',
  phone: '+91 80769 94708',
  hours: 'Monday to Friday, 10:00 am to 6:00 pm IST',
  hoursHi: 'सोमवार से शुक्रवार, सुबह 10:00 से शाम 6:00 बजे (IST)'
};

// Change these whenever the policy text changes, and bump CONSENT_VERSION at the same time,
// so each form submission records which version of the notice the person agreed to.
export const POLICY_UPDATED = '21 November 2026';
export const POLICY_UPDATED_HI = '21 नवंबर 2026';
export const CONSENT_VERSION = '2026-11';

// Where data rights requests are sent. Currently the site's existing contact form on Formester,
// tagged with form_type = "Data rights request". Swap in a dedicated Formester form URL when one is created.
export const DATA_REQUEST_ENDPOINT = 'https://app.formester.com/forms/hphnf8Hpu/submissions';
