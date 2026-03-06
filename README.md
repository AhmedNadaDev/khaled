# Technogate - Technology Management Platform

This is a [T3 Stack](https://create.t3.gg/) project bootstrapped with `create-t3-app`.

## Features

### SSO Authentication
- **Google SSO Integration**: Configure Google OAuth with automatic environment variable updates
- **Dynamic Environment Management**: Automatically updates `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in `.env` files
- **Server Auto-Restart**: Automatically restarts server using PM2 after SSO configuration changes
- **Admin Panel**: Manage SSO settings through admin dashboard

### Security Features
- Two-Factor Authentication (2FA)
- Password reset functionality
- Audit logging
- IP whitelisting
- Security configuration management

### User Management
- Role-based access control (Admin, Brand Manager, Viewer)
- Team management
- User permissions
- Profile management

## SSO Configuration

### Prerequisites
1. **For Production with PM2**: Install PM2 globally: `npm install -g pm2`
2. **For Development**: No additional setup required
3. **For Docker**: Ensure Docker is running
4. **For Systemd**: Ensure service is configured
5. Ensure you have Google OAuth credentials from Google Cloud Console

### Setup Process
1. Go to Admin Settings → SSO Authentication
2. Enter your Google Client ID and Client Secret
3. Click "Update" button
4. The system will:
   - Update database with new credentials
   - Update environment variables in `.env` or `.env.local`
   - Automatically restart server using the best available method

### Automatic Restart Methods

The system automatically detects your deployment environment and uses the appropriate restart method:

#### **Development Environment (`NODE_ENV=development`)**
- **Automatic**: Uses `restart-dev.sh` script to restart development server
- **Fallback**: Prompts manual restart with `npm run dev`

#### **Production Environment (`NODE_ENV=production`)**
The system tries these methods in order:

1. **PM2** (if available)
   - Uses `restart-server.sh` script
   - Fallback to direct `pm2 restart technogate`

2. **Docker** (if running in container)
   - Restarts Docker container named "technogate"

3. **Systemd** (if running as service)
   - Restarts systemd service named "technogate"

4. **Process Management** (fallback)
   - Kills existing Node.js processes
   - Restarts with `npm start`

### Manual Restart Options

If automatic restart fails, you can manually restart using:

#### **Development**
```bash
# Using script
./restart-dev.sh

# Manual restart
npm run dev
```

#### **Production**
```bash
# Using PM2 script
./restart-server.sh

# Direct PM2
pm2 restart technogate

# Docker
docker restart technogate

# Systemd
systemctl restart technogate

# Manual process restart
pkill -f "node.*technogate"
npm start
```

## Environment Variables

The system automatically manages these environment variables:
- `GOOGLE_CLIENT_ID`: Your Google OAuth Client ID
- `GOOGLE_CLIENT_SECRET`: Your Google OAuth Client Secret

## What's next? How do I make an app with this?

We try to keep this project as simple as possible, so you can start with just the scaffolding we set up for you, and add additional things later when they become necessary.

If you are not familiar with the different technologies used in this project, please refer to the respective docs. If you still are in the wind, join our [Discord](https://t3.gg/discord) and ask for help.

- [Next.js](https://nextjs.org)
- [NextAuth.js](https://next-auth.js.org)
- [Prisma](https://prisma.io)
- [Drizzle](https://orm.drizzle.team)
- [Tailwind CSS](https://tailwindcss.com)
- [tRPC](https://trpc.io)

## Learn More

To learn more about the [T3 Stack](https://create.t3.gg/), take a look at the following resources:

- [Documentation](https://create.t3.gg/)
- [Learn the T3 Stack](https://create.t3.gg/en/faq#what-learning-resources-are-currently-available) — Check out these awesome tutorials

You can check out the [create-t3-app GitHub repository](https://github.com/t3-oss/create-t3-app) — your feedback and contributions are welcome!

## How do I deploy this?

Follow our deployment guides for [Vercel](https://create.t3.gg/en/deployment/vercel), [Netlify](https://create.t3.gg/en/deployment/netlify) and [Docker](https://create.t3.gg/en/deployment/docker) for more information.
