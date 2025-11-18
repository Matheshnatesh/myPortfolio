export interface Certification{
    name:string;
    issuer: string;
    date: string;
    credentialUrl: string;
}

export const certifications: Certification[] =[
  {
    name: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "Issued Sep 2025",
    credentialUrl: "YOUR_CREDENTIAL_URL_HERE",
  },
  {
    name: "Web Development",
    issuer: "Coursera | IBM",
    date: "Issued Oct 2024",
    credentialUrl: "YOUR_CREDENTIAL_URL_HERE",
  },
  {
    name: "SQL (Advanced)",
    issuer: "HackerRank",
    date: "Issued Feb 2023",
    credentialUrl: "YOUR_CREDENTIAL_URL_HERE",
  },
  {
    name: "Python (Basic)",
    issuer: "HackerRank",
    date: "Issued Jan 2023",
    credentialUrl: "YOUR_CREDENTIAL_URL_HERE",
  },
];