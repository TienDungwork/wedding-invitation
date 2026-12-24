# Hướng Dẫn Triển Khai Production (Deployment Guide)

Hệ thống được thiết kế theo mô hình Next.js App Router (`output: "standalone"`), sẵn sàng triển khai nhanh trên máy chủ VPS/Docker (lưu trữ SQLite bền vững) hoặc mở rộng lên Vercel + PostgreSQL / Cloudflare R2.

---

## 1. Biến Môi Trường Bắt Buộc Khi Chạy Production

Không lưu mật khẩu hay secret trong mã nguồn. Khai báo các biến sau trên môi trường production (hệ thống áp dụng chế độ **fail-closed**, sẽ từ chối chạy nếu thiếu secret trong production):

```bash
NODE_ENV=production
APP_ORIGIN=https://thiepcuoi.yourdomain.com

# Khóa ký phiên quản trị (tối thiểu 32 ký tự ngẫu nhiên)
# Tạo nhanh: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
WEDDING_SESSION_SECRET=<64-hex-chars>

# Pepper băm số điện thoại & IP rate-limit (tối thiểu 16 ký tự ngẫu nhiên)
WEDDING_PII_PEPPER=<64-hex-chars>

# Mật khẩu đăng nhập cổng quản trị /admin (tối thiểu 12 ký tự)
WEDDING_ADMIN_PASSPHRASE=<strong-host-passphrase>

# Đường dẫn lưu tệp cơ sở dữ liệu SQLite (nằm trong volume bền vững)
WEDDING_DB_PATH=data/wedding.sqlite
```

---

## 2. Triển Khai Trên VPS Linux (Node.js 24 + Systemd / PM2 + Nginx HTTPS)

Đây là phương án tối ưu nhất cho website thiệp cưới độc lập dùng SQLite WAL bền vững với chi phí thấp và độ trễ cực nhỏ tại Việt Nam:

### Bước 1: Build Production
```bash
npm ci
npm run typecheck
npm test
npm run build
```

### Bước 2: Chạy ứng dụng sau Reverse Proxy (Nginx / Caddy)
Ứng dụng lắng nghe nội bộ trên `127.0.0.1:3000`:
```bash
HOSTNAME=127.0.0.1 PORT=3000 npm run start
```
Cấu hình Caddy hoặc Nginx chấm dứt TLS 1.2/1.3 (Let's Encrypt HTTPS), chuyển tiếp `X-Forwarded-For` và `Host`, đồng thời bật nén Brotli/Gzip.

### Bước 3: Kiểm tra Health Check
```bash
curl -fsS https://thiepcuoi.yourdomain.com/api/health
# {"ok":true,"database":"connected","timestamp":"..."}
```

### Bước 4: Sao lưu SQLite định kỳ
```bash
sqlite3 data/wedding.sqlite ".backup 'backups/wedding-$(date +%F).sqlite'"
```

---

## 3. Triển Khai Bằng Docker (Standalone Output)

Dự án đã bật sẵn `output: "standalone"` trong `next.config.ts`. Ví dụ `Dockerfile` khuyến nghị:

```dockerfile
FROM node:24-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:24-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
ENV PORT=3000
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
RUN mkdir -p /app/data && chown nextjs:nodejs /app/data
USER nextjs
EXPOSE 3000
VOLUME ["/app/data"]
CMD ["node", "server.js"]
```
*(Lưu ý: khi chạy container trong môi trường production sau reverse proxy, bind `HOSTNAME=0.0.0.0` chỉ mở vào mạng nội bộ container/proxy; không expose cổng trực tiếp không có TLS.)*

---

## 4. Triển Khai Trên Vercel / Nền Tảng Serverless (Lộ Trình SaaS)

Hệ thống ổ đĩa serverless không lưu bền vững tệp SQLite cục bộ. Khi triển khai lên Vercel hoặc mở rộng thành nền tảng SaaS nhiều cặp đôi:
1. Triển khai adapter PostgreSQL / Neon / Turso cài đặt cùng interface `WeddingRepository` tại `src/lib/db/repository.ts` (schema PostgreSQL tương đương 1-1 đã có sẵn trong [DATABASE_SCHEMA.md](architecture/DATABASE_SCHEMA.md)).
2. Lưu ảnh cưới dung lượng lớn trên **Cloudflare R2** và khai báo `images.remotePatterns` trong `next.config.ts`.
3. Kiểm tra thẻ Open Graph chia sẻ thực tế qua công cụ Facebook Sharing Debugger và gửi thử đường link trong chat Zalo để xác nhận ảnh bìa `1200×630` hiển thị sắc nét.
