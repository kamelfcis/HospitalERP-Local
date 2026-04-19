/**
 * PM2 — تشغيل الإنتاج على الـ VPS
 * انسخ المشروع إلى الخادم، ثم: npm ci && npm run build
 * ضع DATABASE_URL و SESSION_SECRET في ملف .env بجانب هذا الملف.
 * التشغيل: pm2 start ecosystem.config.cjs
 */
module.exports = {
  apps: [
    {
      name: "hosp-erp",
      cwd: __dirname,
      script: "dist/index.cjs",
      instances: 1,
      exec_mode: "fork",
      env: {
        NODE_ENV: "production",
        PORT: "5000",
      },
    },
  ],
};
