// Current SCCM Delhi-Noida Executive Committee, in display order.
// Used by the Executive Committee page and the DCCS 2026 page's Committee tab,
// so update the committee here only.

export interface CommitteeMember {
  id: number;
  name: string;
  position: string;
  image: string;
  designation: string;
  department: string;
}

export const executiveCommittee: CommitteeMember[] = [
{
  id: 1,
  name: 'Dr. Akhil Taneja',
  position: 'Chairperson',
  image: '/Dr Akhil Pic.jpg.jpeg',
  designation: 'Associate Director, Critical Care Medicine',
  department: 'At Max Super Speciality Hospital, Patparganj Delhi'
},
{
  id: 2,
  name: 'Dr. Amit Goel',
  position: 'Secretary',
  image: '/DR AMIT GOEL Pic.jpg.jpeg',
  designation: 'Director & Head, Department of Critical Care Medicine',
  department: 'At Sarvodaya Hospital, Greater Noida West, UP, India'
},
{
  id: 3,
  name: 'Dr. Anup Agarwal',
  position: 'Treasurer',
  image: '/dr-anup-aggarwal.jpg',
  designation: 'Consultant - Department of Anaesthesia & Intensive Care',
  department: 'At Kailash Hospital Noida'
},
{
  id: 7,
  name: 'Dr. Prashant Singh',
  position: 'EC Member',
  image: '/Dr Prashant Singh pic.jpeg',
  designation: 'Consultant & Head SICU-1, Critical Care Medicine',
  department: 'At Rajiv Gandhi Cancer Institute and Research Centre, Rohini, Delhi'
},
{
  id: 11,
  name: 'Dr. Gaurav Pratap Singh',
  position: 'EC Member',
  image: '/Dr Gaurav Pic.jpeg',
  designation: 'Principal Consultant, Department of Critical Care Medicine',
  department: 'At Max Superspeciality Hospital, I.P extension, Patparganj, Delhi-92'
},
{
  id: 6,
  name: 'Dr. Rishabh Kumar Mittal',
  position: 'EC Member',
  image: '/RISHABH PIC.JPG.jpeg',
  designation: 'Additional Director & Head - Department of Critical Care Medicine',
  department: 'At Fortis hospital Manesar Gurugram'
},
{
  id: 9,
  name: 'Dr. Jitin Sharma',
  position: 'EC Member',
  image: '/Dr Jitin Sharma Pic.jpeg',
  designation: 'Associate Director, Critical Care Medicine',
  department: 'At BLK-MAX Superspeciality Hospital Delhi'
},
{
  id: 4,
  name: 'Dr. Anish Gupta',
  position: 'EC Member',
  image: '/Dr ANISH Pic.jpeg',
  designation: 'Principal Consultant & HOD, Department of critical care medicine',
  department: 'At Max hospital, Gurugram'
},
{
  id: 5,
  name: 'Dr. Deo Shankar Patel',
  position: 'EC Member',
  image: '/Dr Deo Shankar Pic.jpeg',
  designation: 'Additional Director/ Critical care medicine',
  department: 'At Fortis Flt Lt Rajan Dhall Hospital, Vasant Kunj - New Delhi'
},
{
  id: 10,
  name: 'Dr. Rahul Kumar',
  position: 'EC Member',
  image: '/Dr Rahul Kumar Pic.jpeg',
  designation: 'Senior consultant, Institute of critical care medicine',
  department: 'At Sir Ganga Ram hospital New delhi'
},
{
  id: 8,
  name: 'Dr. Saurabh Jain',
  position: 'EC Member',
  image: '/Dr Saurabh Jain pic.jpeg',
  designation: 'Principal consultant',
  department: 'At Max Super Speciality hospital patparganj'
}];
