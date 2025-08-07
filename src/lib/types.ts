export type Lead = {
  id: string;
  name: string;
  title: string;
  company: string;
  location: string;
  avatar: string;
  industry: string;
};

export type Job = {
  id: string;
  title: string;
  company: string;
  location:string;
  type: 'Full-time' | 'Part-time' | 'Contract';
  description: string;
}

export type CompanyProfile = {
  name: string;
  description: string;
  industry: string;
  website: string;
};
