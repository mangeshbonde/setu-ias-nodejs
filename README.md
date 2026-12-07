# SETU IAS — Full-Stack Node.js + React CI/CD Setup (Docker + GitHub Actions + AWS EC2)

This archive is structured so you can extract it, open it directly in **VS Code**, push it to a new GitHub repository, and automatically deploy it to your **Amazon Linux EC2** instance.

## Project Structure

```text
setu-ias-nodejs/
├── .github/
│   └── workflows/
│       └── deploy.yml                  # Auto-deploys to EC2 on push to main/master
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   └── ScrollBackgroundManager.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
├── server/
│   └── index.js                        # Express server serving /api/health & client/dist
├── .dockerignore
├── .gitignore
├── Dockerfile                          # Multi-stage build (Vite React + Node 22 Express)
├── docker-compose.yml                  # Maps EC2 port 80 -> container port 3000
├── package.json
└── README.md
```

## Safeguards Built Into `deploy.yml` (Fixing Past EC2 Errors)
1. **Uses `username: ec2-user`** instead of `root` (avoids exit status `142`).
2. **Supports both `main` and `master` branches** so pushing from VS Code works regardless of default branch name.
3. **Auto-clones on first run using `${{ github.event.repository.name }}`** into `/home/ec2-user/<repo-name>` if the folder does not exist yet on EC2 (avoids `No such file or directory`).
4. **Stops immediately on error (`script_stop: true`)** if `git pull` or `docker compose` fails.
5. **Maps port `80:3000`** in `docker-compose.yml` so your website opens directly at `http://<EC2-PUBLIC-IP>` without needing `:3000` in the URL.

## Step-by-Step Setup

### 1. Open in VS Code & Push to GitHub
1. Extract `setu-ias-nodejs.zip` and open the `setu-ias-nodejs` folder in **VS Code**.
2. Create a new **Public** repository on GitHub (e.g., `setu-ias-nodejs`).
3. In VS Code Terminal (`Ctrl + ~`), initialize and push:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: SETU IAS Node.js + React Docker CI/CD"
   git branch -M main
   git remote add origin https://github.com/<YOUR-USERNAME>/<YOUR-REPO-NAME>.git
   git push -u origin main
   ```

### 2. Add GitHub Repository Secrets
In your GitHub repository, go to **Settings → Secrets and variables → Actions → New repository secret** and add:
- **`SSH_HOST`**: Your EC2 instance's Public IPv4 address.
- **`SSH_KEY`**: Your private SSH key (`.pem` or private key content whose matching `.pub` key is in `/home/ec2-user/.ssh/authorized_keys` on EC2).

### 3. One-Time EC2 Verification
Make sure on your EC2 instance:
- Port **80 (HTTP)** and Port **22 (SSH)** are allowed in your EC2 **Security Group** inbound rules.
- `git`, `docker`, and `docker compose` are installed, and `ec2-user` is in the `docker` group:
  ```bash
  sudo yum install -y git
  sudo usermod -aG docker ec2-user
  ```
