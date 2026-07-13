export type PostStatus = "Draft" | "Ready for Review" | "Sent for Approval" | "Changes Requested" | "Approved" | "Scheduled" | "Published" | "Archived";
export type Platform = "Instagram" | "TikTok" | "LinkedIn" | "Facebook" | "YouTube";

export interface SocialPost {
  id: string;
  title: string;
  client: string;
  platform: Platform;
  status: PostStatus;
  publishAt: string;
  owner: string;
  caption: string;
  mediaTone: "sand" | "ink" | "sage" | "sky" | "rose";
  unread?: boolean;
  comments: number;
}

export interface Client {
  id: string;
  name: string;
  contact: string;
  email: string;
  posts: number;
  awaiting: number;
  tone: string;
}
