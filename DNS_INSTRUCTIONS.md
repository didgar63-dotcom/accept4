# تنظیم DNS برای Deliverability
- SPF: `v=spf1 include:sendgrid.net ~all`
- DKIM: دو CNAME از داشبورد SendGrid
- DMARC: `_dmarc` TXT → `v=DMARC1; p=none; rua=mailto:dmarc@your-domain; ruf=mailto:dmarc@your-domain; fo=1; sp=none;`
