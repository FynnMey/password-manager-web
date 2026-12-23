# Passwordmanager (password-manager-web)
> [!NOTE]
> **Status: In Entwicklung / Work in Progress**
> Die Anwendung ist noch nicht fertiggestellt. Einige Features und Funktionen werden derzeit noch aktiv bearbeitet und erweitert.
## Local SSL/HTTPS Setup (mkcert)
For mobile development and testing, modern browsers and Android WebViews require a secure context (HTTPS) for APIs such as `crypto.subtle`.
## git pull && docker compose up -d --build

### 1. Install mkcert
If not installed yet, install `mkcert` via WinGet or Chocolatey:
```powershell
# Using WinGet (default on Windows 10/11)
winget install FiloSottile.mkcert
# Or using Chocolatey
choco install mkcert
```
### 2. Generate Frontend Certificates
Run the following in PowerShell from the project root:
```powershell
# Initialize local Certificate Authority (confirm the Windows security prompt with "Yes")
mkcert -install
# Generate certificates directly into the /dev folder
mkcert -key-file dev/cert-key.pem -cert-file dev/cert.pem 192.168.1.73 localhost 127.0.0.1
```
> **Note:** Replace `192.168.1.73` with your current local IPv4 address if it changed (`ipconfig`).
### 3. Install Root CA on Mobile Device (Android)
1. Find the root CA directory:
   ```powershell
   mkcert -CAROOT
   ```
2. Copy `rootCA.pem` from that directory to your phone (e.g. via USB, Drive, or email).
3. On your Android device:
    - Go to **Settings** &rarr; **Security** &rarr; **More security settings**
    - Tap **Install from storage** &rarr; **CA certificate**
    - Select `rootCA.pem` and confirm
## Install the dependencies
```bash
pnpm install
# or: yarn/npm/bun install
```

### Start the app in development mode (HMR, error reporting, etc.)

```bash
quasar dev
```

### Build the app for production

```bash
quasar build
```

### Customize the configuration

See [Configuring quasar.config.js](https://v2.quasar.dev/quasar-cli-vite/quasar-config-file).

git tag v0.0.10
git push origin v0.0.10