# OLAM production deployment (PSCloud VPS)

This Compose setup serves three HTTPS names from one VPS:

| Name | Service |
| --- | --- |
| `SITE_DOMAIN` | Public website |
| `ADMIN_DOMAIN` | Admin panel |
| `API_DOMAIN` | API and uploaded images |

Keep these three source folders beside each other on the VPS: `olam-clinics-front`, `olam-clinics-admin-panel`, and `Olam Klinika`. Docker Compose is in `olam-clinics-front/deploy` and builds the sibling projects by relative path.

## 1. PSCloud DNS and VPS

Use a VPS with a public IPv4 address and Docker Engine/Compose. In the DNS zone for your domain, create three **A** records pointing to that VPS IP:

| Record | Example for `example.uz` | Value |
| --- | --- | --- |
| `@` | `example.uz` | VPS public IP |
| `admin` | `admin.example.uz` | VPS public IP |
| `api` | `api.example.uz` | VPS public IP |

Make these records in the DNS service that is authoritative for your domain. PSCloud's [domain documentation](https://docs.pscloud.uz/ru) covers its domain and DNS management. Allow inbound TCP **80** and **443** in the PSCloud security group and the VPS firewall. Caddy will request HTTPS certificates after DNS points at the server; the hostnames and these ports must be reachable. See [Caddy automatic HTTPS](https://caddyserver.com/docs/automatic-https).

## 2. Configure

From `olam-clinics-front/deploy` on the VPS:

```sh
cp .env.example .env.production
chmod 600 .env.production
```

Fill the three exact domain names, `DB_PASSWORD`, two different `JWT_*` values of at least 32 characters, and `ADMIN_PASSWORD`. Generate random values with `openssl rand -hex 32`. `ADMIN_EMAIL` is preset to `olamklinika@gmail.com`; the initial password is read from this ignored environment file and never committed to source. The locally requested initial password has already been configured on the development database. Change it through **Сменить пароль** after first production login.

The superadmin is created automatically by the migration service. The demo account `admin@test.com` is disabled. Subsequent deployments keep a password changed in the admin panel. To intentionally reset the superadmin password from the environment, set `RESET_SUPERADMIN_PASSWORD=1` for one migration run, then set it back to `0`.

## 3. Preserve existing clinic data

The Compose stack creates an **empty** clinic database on a new server. If you want the current doctors, services, FAQs, site content, and images, back up the existing PostgreSQL database and `Olam Klinika/uploads` directory and restore both on the VPS **before directing visitors to the new site**. Take a fresh backup before any migration. The deployment uses `migrations/000_initial.sql` only for an empty database and additive migrations for existing data; it never drops clinic tables.

The PostgreSQL and uploaded-image Docker volumes persist across container restarts and image rebuilds. Back up both volumes regularly on the VPS.

## 4. Start and check

```sh
docker compose --env-file .env.production config --quiet
docker compose --env-file .env.production up -d --build
docker compose --env-file .env.production ps
docker compose --env-file .env.production logs migrate
curl https://api.example.uz/api/health
```

Replace the example hostname in the last command. Then open the public and admin HTTPS domains, log in, create a test content edit, and confirm that it appears on the public site. The frontend Docker builds embed `VITE_API_BASE_URL` at build time, so rebuild both web images if `API_DOMAIN` changes.

Only Caddy exposes ports to the internet. PostgreSQL, the API, and both static web containers stay on the Compose network. Caddy stores its certificate data in a persistent volume.

## 5. Updates

Back up PostgreSQL and uploads, update all three source folders, then run `docker compose --env-file .env.production up -d --build` from this directory. Check migration logs and `/api/health` again after the update.
