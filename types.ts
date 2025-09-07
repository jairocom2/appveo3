export interface Prompt {
  id: number;
  image: string;
  thumbLink?: string;
  category: string;
  tag?: string;
  tagColor?: string;
  title: string;
  description: string;
  promptText: string;
  isVideo?: boolean;
}

export interface FilterTag {
  name: string;
  icon: JSX.Element;
}