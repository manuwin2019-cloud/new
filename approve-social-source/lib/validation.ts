import { z } from "zod";
export const commentSchema=z.object({postId:z.string().uuid(),body:z.string().trim().min(1).max(3000),parentId:z.string().uuid().optional()});
export const approvalSchema=z.object({postId:z.string().uuid(),decision:z.enum(["approved","changes_requested"]),comment:z.string().trim().max(3000).optional()}).superRefine((value,ctx)=>{if(value.decision==="changes_requested"&&!value.comment){ctx.addIssue({code:"custom",path:["comment"],message:"Ein Kommentar ist bei Änderungswünschen erforderlich."})}});
export const postSchema=z.object({clientId:z.string().uuid(),title:z.string().trim().min(2).max(150),platform:z.enum(["instagram_feed","instagram_reel","instagram_story","tiktok","linkedin","facebook","youtube_shorts","other"]),caption:z.string().max(5000),publishAt:z.string().datetime(),internalNotes:z.string().max(5000).optional(),remindersEnabled:z.boolean().default(true)});
export const MAX_UPLOAD_BYTES=250*1024*1024;
export const ALLOWED_MIME_TYPES=["image/jpeg","image/png","image/webp","video/mp4","video/quicktime"] as const;
