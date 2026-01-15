# BULAGA HOST (bulagahost.net) — MVP Docker (Next.js + FastAPI + Postgres + Nginx)

This MVP provides:
- Public website (Next.js) with pages: Home, Pricing, Cloud, Website Builder (IA), Support
- Lead / quote request form saved to Postgres via FastAPI
- Reverse proxy (Nginx) exposing:
  - http://site.bulagahost.net  -> Next.js
  - http://api.bulagahost.net   -> FastAPI
- Buttons linking to cPanel/WHM on the same server:
  - https://bulagahost.net:2083 (cPanel)
  - https://bulagahost.net:2087 (WHM)

## 1) Prereqs on Ubuntu
```bash
sudo apt update
sudo apt install -y docker.io docker-compose-plugin
sudo systemctl enable --now docker
```

## 2) DNS (required)
Point these records to your server IP:
- A  site.bulagahost.net
- A  api.bulagahost.net

(Optionally you can also point bulagahost.net to the same server and add an extra nginx server block.)

## 3) Configure env (recommended)
Edit `docker-compose.yml`:
- Change `POSTGRES_PASSWORD`
- Change CORS origins if needed

## 4) Run
```bash
cd bulagahost-mvp
sudo docker compose up -d --build
sudo docker compose ps
```

## 5) Test
- Website:  http://site.bulagahost.net
- API:      http://api.bulagahost.net/health

## 6) SSL (optional but recommended)
If you want HTTPS on subdomains, run (requires DNS already OK):
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d site.bulagahost.net -d api.bulagahost.net
```

## Notes
- cPanel/WHM runs on its own ports (2083/2087) and does not conflict with nginx on 80/443.
- This is an MVP. For real hosting business automation (invoicing, tickets, provisioning cPanel),
  integrate WHMCS/Blesta at `client.bulagahost.net` later.
