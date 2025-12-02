export type Project = {
  id: string;
  title: string;
  description: string;
  link: string;
  imageUrl: string;
};

export type AboutInfo = {
  name: string;
  title: string;
  description: string;
  skills: string[];
};

export type NavigationLink = {
  label: string;
  href: string;
};