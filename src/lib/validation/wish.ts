import { z } from "zod";

export const WishSubmissionSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(64)
    .regex(/^[a-z0-9-]+$/, "Mã thiệp cưới không hợp lệ."),
  authorName: z
    .string()
    .trim()
    .min(2, "Vui lòng nhập tên của bạn (tối thiểu 2 ký tự).")
    .max(80, "Tên không vượt quá 80 ký tự."),
  relationship: z
    .string()
    .trim()
    .max(60, "Mối quan hệ không vượt quá 60 ký tự.")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(4, "Vui lòng nhập lời chúc (tối thiểu 4 ký tự).")
    .max(500, "Lời chúc không vượt quá 500 ký tự."),
  website: z.string().max(100).optional().default(""),
  formLoadedAt: z.number().int().optional(),
});

export type WishSubmissionInput = z.infer<typeof WishSubmissionSchema>;
