export interface RoundtableWebinar {
  id: string;
  title: string;
  topic: string;
  date: string;
  /** The id in the Google Drive share link: drive.google.com/file/d/<id>/view */
  driveFileId: string;
  speaker: string;
  moderator: string;
  panellists: string;
}

export const ROUNDTABLE_PATH = '/critical-care-roundtable';

// Critical Care Roundtable recordings, newest first.
// Add each new recording at the top: it appears on the webinar page and in the site popup.
export const roundtableWebinars: RoundtableWebinar[] = [
  {
    id: 'roundtable-2-oxygen-therapy',
    title: 'Critical Care Roundtable II',
    topic: 'Oxygen Therapy Devices',
    date: '22 December 2026',
    driveFileId: '17dsw9yRAlCq9DExnkYuYSgy5YJdSGbnd',
    speaker: 'Dr. Akhil Taneja',
    moderator: 'Dr. Rajesh Pande',
    panellists: 'Dr. Prateek Koolwal, Dr. Ruchi Gupta & Dr. Nirdesh Thakore',
  },
];

export const driveViewUrl = (fileId: string) => `https://drive.google.com/file/d/${fileId}/view?usp=sharing`;
export const drivePreviewUrl = (fileId: string) => `https://drive.google.com/file/d/${fileId}/preview`;
