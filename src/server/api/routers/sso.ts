import { createTRPCRouter, publicProcedure, protectedProcedure } from "@/server/api/trpc";
import { z } from "zod";
import { requireRole } from "@/server/api/trpc";
import { writeFileSync, readFileSync, existsSync } from "fs";
import { join } from "path";
import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

// Function to update environment variables
async function updateEnvironmentVariables(clientId: string, clientSecret: string) {
  try {
    const envPath = join(process.cwd(), '.env');
    const envLocalPath = join(process.cwd(), '.env.local');
    
    // Check which env file exists
    let targetPath = envPath;
    if (existsSync(envLocalPath)) {
      targetPath = envLocalPath;
    } else if (!existsSync(envPath)) {
      // Create new .env file if none exists
      writeFileSync(envPath, '');
    }
    
    // Read current env file
    let envContent = '';
    try {
      envContent = readFileSync(targetPath, 'utf8');
    } catch (error) {
      // File doesn't exist or can't be read, start with empty content
      envContent = '';
    }
    
    // Split content into lines
    const lines = envContent.split('\n');
    const newLines: string[] = [];
    let googleClientIdFound = false;
    let googleClientSecretFound = false;
    
    // Process existing lines
    for (const line of lines) {
      if (line.startsWith('GOOGLE_CLIENT_ID=')) {
        newLines.push(`GOOGLE_CLIENT_ID=${clientId}`);
        googleClientIdFound = true;
      } else if (line.startsWith('GOOGLE_CLIENT_SECRET=')) {
        newLines.push(`GOOGLE_CLIENT_SECRET=${clientSecret}`);
        googleClientSecretFound = true;
      } else if (line.trim() !== '') {
        newLines.push(line);
      }
    }
    
    // Add missing variables
    if (!googleClientIdFound) {
      newLines.push(`GOOGLE_CLIENT_ID=${clientId}`);
    }
    if (!googleClientSecretFound) {
      newLines.push(`GOOGLE_CLIENT_SECRET=${clientSecret}`);
    }
    
    // Write back to file
    writeFileSync(targetPath, newLines.join('\n') + '\n');
    
    return { success: true, filePath: targetPath };
  } catch (error) {
    console.error('Error updating environment variables:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

// Function to restart server using various methods
async function restartServer() {
  try {
    const isDevelopment = process.env.NODE_ENV === 'development';
    const isProduction = process.env.NODE_ENV === 'production';
    
    // Development environment - just notify user to restart manually
    if (isDevelopment) {
      // Try to restart development server using our script
      try {
        const scriptPath = join(process.cwd(), 'restart-dev.sh');
        const { stdout } = await execAsync(`bash ${scriptPath}`);
        return { 
          success: true, 
          output: stdout,
          method: 'development-script',
          note: 'Development server restarted automatically'
        };
      } catch (scriptError) {
        // If script fails, just notify manual restart
        return { 
          success: true, 
          output: 'Development mode detected',
          method: 'development',
          note: 'Please restart your development server manually with: npm run dev'
        };
      }
    }
    
    // Production environment - try different restart methods
    if (isProduction) {
      // Method 1: Try PM2 first
      try {
        const { stdout: pm2Check } = await execAsync('which pm2');
        if (pm2Check.trim()) {
          // Try to restart using our script first
          const scriptPath = join(process.cwd(), 'restart-server.sh');
          try {
            const { stdout } = await execAsync(`bash ${scriptPath}`);
            return { success: true, output: stdout, method: 'pm2-script' };
          } catch (scriptError) {
            // Fallback to direct PM2 restart
            const { stdout } = await execAsync('pm2 restart technogate');
            return { success: true, output: stdout, method: 'pm2-direct' };
          }
        }
      } catch (pm2Error) {
        // PM2 not available, try other methods
      }
      
      // Method 2: Try Docker (if running in container)
      try {
        const { stdout: dockerCheck } = await execAsync('which docker');
        if (dockerCheck.trim()) {
          const { stdout } = await execAsync('docker ps --filter "name=technogate" --format "{{.Names}}"');
          if (stdout.trim()) {
            await execAsync('docker restart technogate');
            return { success: true, output: 'Docker container restarted', method: 'docker' };
          }
        }
      } catch (dockerError) {
        // Docker not available or container not found
      }
      
      // Method 3: Try systemd (if running as service)
      try {
        const { stdout: systemctlCheck } = await execAsync('which systemctl');
        if (systemctlCheck.trim()) {
          const { stdout } = await execAsync('systemctl is-active technogate');
          if (stdout.trim() === 'active') {
            await execAsync('systemctl restart technogate');
            return { success: true, output: 'Systemd service restarted', method: 'systemd' };
          }
        }
      } catch (systemctlError) {
        // Systemd not available or service not found
      }
      
      // Method 4: Try process kill and restart
      try {
        const { stdout: nodeProcesses } = await execAsync('ps aux | grep "node.*technogate" | grep -v grep');
        if (nodeProcesses.trim()) {
          // Kill existing processes
          await execAsync('pkill -f "node.*technogate"');
          // Wait a moment
          await new Promise(resolve => setTimeout(resolve, 2000));
          // Try to restart using npm
          const { stdout } = await execAsync('npm start');
          return { success: true, output: 'Process restarted via npm', method: 'process-kill' };
        }
      } catch (processError) {
        // Process management failed
      }
    }
    
    // If all methods fail, return manual restart instruction
    return { 
      success: false, 
      error: 'No suitable restart method found',
      note: 'Please restart the server manually. Environment variables have been updated.',
      methods: {
        development: 'npm run dev',
        pm2: 'pm2 restart technogate',
        docker: 'docker restart technogate',
        systemd: 'systemctl restart technogate',
        manual: 'Stop current process and run: npm start'
      }
    };
    
  } catch (error) {
    console.error('Error restarting server:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error',
      note: 'Please restart the server manually. Environment variables have been updated.',
      methods: {
        development: 'npm run dev',
        pm2: 'pm2 restart technogate',
        docker: 'docker restart technogate',
        systemd: 'systemctl restart technogate',
        manual: 'Stop current process and run: npm start'
      }
    };
  }
}

export const ssoRouter = createTRPCRouter({
  getGoogleSso: protectedProcedure
    .use(requireRole(["ADMIN"]))
    .query(async ({ ctx }) => {
      return await ctx.db.ssoProviderSetting.findUnique({
        where: { provider: "google" },
      });
    }),
  getGoogleSsoPublic: publicProcedure.query(async ({ ctx }) => {
    const sso = await ctx.db.ssoProviderSetting.findUnique({
      where: { provider: "google" },
      select: { isEnabled: true },
    });
    return sso;
  }),
  updateGoogleSso: protectedProcedure.input(z.object({
    isEnabled: z.boolean(),
    clientId: z.string(),
    clientSecret: z.string(),
  })).mutation(async ({ input, ctx }) => {
    // Get current settings from database
    const currentSettings = await ctx.db.ssoProviderSetting.findUnique({
      where: { provider: "google" },
    });

    // Check if clientId or clientSecret has changed (these require env update and restart)
    const credentialsChanged = currentSettings && (
      input.clientId !== currentSettings.clientId ||
      input.clientSecret !== currentSettings.clientSecret
    );

    // Validasi: jika clientId atau clientSecret kosong, paksa isEnabled jadi false
    const valid = input.clientId.trim() !== "" && input.clientSecret.trim() !== "";
    const isEnabled = valid ? input.isEnabled : false;
    
    // Update database
    const updated = await ctx.db.ssoProviderSetting.update({
      where: { provider: "google" },
      data: {
        isEnabled,
        clientId: input.clientId,
        clientSecret: input.clientSecret,
      },
    });

    // Only update environment variables and restart if credentials changed
    let envUpdateResult = null;
    let restartResult = null;
    
    if (credentialsChanged) {
      // Update environment variables
      envUpdateResult = await updateEnvironmentVariables(input.clientId, input.clientSecret);
      
      // Restart server if env update was successful
      if (envUpdateResult.success) {
        restartResult = await restartServer();
      }
    }

    return {
      ...updated,
      connected: valid && isEnabled,
      envUpdate: envUpdateResult,
      serverRestart: restartResult,
      credentialsChanged,
    };
  }),
}); 