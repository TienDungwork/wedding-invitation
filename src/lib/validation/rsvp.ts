import { z } from "zod";

export const RsvpSubmissionSchema = z
  .object({
    slug: z
      .string()
      .trim()
      .min(2)
      .max(64)
      .regex(/^[a-z0-9-]+$/, "Mã thiệp cưới không hợp lệ."),
    guestName: z
      .string()
      .trim()
      .min(2, "Vui lòng nhập họ và tên (tối thiểu 2 ký tự).")
      .max(80, "Họ và tên không vượt quá 80 ký tự."),
    phone: z
      .string()
      .trim()
      .max(20, "Số điện thoại không hợp lệ.")
      .optional()
      .or(z.literal("")),
    attendanceStatus: z.enum(["attending", "declined"], {
      errorMap: () => ({ message: "Vui lòng chọn trạng thái tham dự." }),
    }),
    partySize: z.number().int().min(0).max(12),
    eventIds: z.array(z.string().trim().min(1).max(64)).max(8).default([]),
    dietaryNotes: z
      .string()
      .trim()
      .max(240, "Ghi chú không vượt quá 240 ký tự.")
      .optional()
      .or(z.literal("")),
    wishMessage: z
      .string()
      .trim()
      .max(500, "Lời chúc không vượt quá 500 ký tự.")
      .optional()
      .or(z.literal("")),
    // Anti-spam fields: honeypot must stay empty; formLoadedAt detects instant bot posts
    website: z.string().max(100).optional().default(""),
    formLoadedAt: z.number().int().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.attendanceStatus === "attending" && data.partySize < 1) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["partySize"],
        message: "Số lượng khách tham dự cần ít nhất 1 người.",
      });
    }
    if (data.phone && data.phone.length > 0) {
      const digits = data.phone.replace(/\D/g, "");
      if (digits.length < 7 || digits.length > 15) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["phone"],
          message: "Số điện thoại cần từ 7 đến 15 chữ số.",
        });
      }
    }
  });

export type RsvpSubmissionInput = z.infer<typeof RsvpSubmissionSchema>;
