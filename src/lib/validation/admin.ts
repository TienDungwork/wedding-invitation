import { z } from "zod";

export const AdminAuthSchema = z.object({
  passphrase: z
    .string()
    .trim()
    .min(12, "Mật khẩu quản trị tối thiểu 12 ký tự.")
    .max(128),
});

export const WishModerationSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(64)
    .regex(/^[a-z0-9-]+$/),
  status: z.enum(["approved", "rejected", "pending"]),
});
