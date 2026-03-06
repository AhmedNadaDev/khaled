# Technogate Deployment Guide

## Environment-Specific Restart Methods

### Development Environment

When running with `npm run dev`, the system will:

1. **Automatic Restart**: Use `restart-dev.sh` script to restart development server
2. **Fallback**: Prompt manual restart with `npm run dev`

#### Manual Restart Commands:
```bash
# Using npm script
npm run restart:dev

# Using script directly
./restart-dev.sh

# Manual restart
npm run dev
```

### Production Environment

The system automatically detects and uses the best available restart method:

#### 1. PM2 (Recommended for Production)

**Setup:**
```bash
npm install -g pm2
pm2 start ecosystem.config.js
```

**Automatic Restart:** System uses PM2 automatically
**Manual Restart:**
```bash
npm run restart:pm2
# or
pm2 restart technogate
```

#### 2. Docker

**Setup:**
```bash
docker run -d --name technogate -p 3000:3000 your-image
```

**Automatic Restart:** System restarts Docker container
**Manual Restart:**
```bash
npm run restart:docker
# or
docker restart technogate
```

#### 3. Systemd Service

**Setup:** Create systemd service file
**Automatic Restart:** System restarts service
**Manual Restart:**
```bash
systemctl restart technogate
```

#### 4. Process Management (Fallback)

**Automatic Restart:** Kills existing processes and restarts with `npm start`
**Manual Restart:**
```bash
pkill -f "node.*technogate"
npm start
```

## Environment Variables

The system automatically manages these variables in `.env` or `.env.local`:

```env
# Google OAuth
GOOGLE_CLIENT_ID=your-client-id
GOOGLE_CLIENT_SECRET=your-client-secret

# Database
DATABASE_URL=your-database-url

# NextAuth
NEXTAUTH_URL=your-app-url
NEXTAUTH_SECRET=your-secret

# Email
EMAIL_SERVER_HOST=smtp.gmail.com
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER=your-email
EMAIL_SERVER_PASSWORD=your-password
```

## Troubleshooting

### Restart Fails

If automatic restart fails:

1. **Check Environment**: Ensure `NODE_ENV` is set correctly
2. **Check Permissions**: Ensure scripts are executable (`chmod +x *.sh`)
3. **Check Dependencies**: Ensure required tools are installed
4. **Manual Restart**: Use appropriate manual restart command

### Environment Variables Not Updated

1. **Check File Permissions**: Ensure write access to `.env` files
2. **Check File Path**: Ensure `.env` or `.env.local` exists
3. **Manual Update**: Manually add/update variables in env file

### Server Not Responding After Restart

1. **Check Logs**: Review PM2/Docker/Systemd logs
2. **Check Port**: Ensure port 3000 is available
3. **Check Dependencies**: Ensure all dependencies are installed
4. **Check Database**: Ensure database connection is working

## Best Practices

### Development
- Use `npm run dev` for development
- Environment variables are automatically managed
- Manual restart is simple and reliable

### Production
- Use PM2 for process management
- Set up proper logging
- Monitor server health
- Use environment-specific configurations

### Security
- Never commit `.env` files to version control
- Use strong secrets for production
- Regularly rotate credentials
- Monitor access logs 