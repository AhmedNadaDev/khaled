import fs from 'fs';
import path from 'path';
import { randomBytes } from 'crypto';

export async function uploadFile({ file, ticketId }: { file: any; ticketId: string }): Promise<string> {
  // Jika file array, ambil file pertama
  if (Array.isArray(file)) file = file[0];

  const uploadsDir = path.join(process.cwd(), 'public', 'uploads', 'support', ticketId);
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
  const ext = path.extname(file.originalFilename || file.name || '');
  const filename = `${Date.now()}-${randomBytes(6).toString('hex')}${ext}`;
  const filePath = path.join(uploadsDir, filename);

  if (file.filepath) {
    await fs.promises.copyFile(file.filepath, filePath);
  } else if (file.buffer) {
    fs.writeFileSync(filePath, file.buffer);
  } else if (file instanceof Buffer) {
    fs.writeFileSync(filePath, file);
  } else {
    throw new Error('File format not supported');
  }

  return `/uploads/support/${ticketId}/${filename}`;
}

export async function uploadBrandLogo({ file, userId }: { file: any; userId: string }): Promise<string> {
  if (Array.isArray(file)) file = file[0];
  const uploadsDir = path.join(process.cwd(), 'public', 'uploads', 'brand', userId);
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
  const ext = path.extname(file.originalFilename || file.name || '');
  const filename = `${Date.now()}-${randomBytes(6).toString('hex')}${ext}`;
  const filePath = path.join(uploadsDir, filename);

  if (file.filepath) {
    await fs.promises.copyFile(file.filepath, filePath);
  } else if (file.buffer) {
    fs.writeFileSync(filePath, file.buffer);
  } else if (file instanceof Buffer) {
    fs.writeFileSync(filePath, file);
  } else {
    throw new Error('File format not supported');
  }

  return `/uploads/brand/${userId}/${filename}`;
}

export async function uploadProfileImage({ file, userId }: { file: any; userId: string }): Promise<string> {
  if (Array.isArray(file)) file = file[0];
  const uploadsDir = path.join(process.cwd(), 'public', 'uploads', 'profile', userId);
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
  const ext = path.extname(file.originalFilename || file.name || '');
  const filename = `${Date.now()}-${randomBytes(6).toString('hex')}${ext}`;
  const filePath = path.join(uploadsDir, filename);

  if (file.filepath) {
    await fs.promises.copyFile(file.filepath, filePath);
  } else if (file.buffer) {
    fs.writeFileSync(filePath, file.buffer);
  } else if (file instanceof Buffer) {
    fs.writeFileSync(filePath, file);
  } else {
    throw new Error('File format not supported');
  }

  return `/uploads/profile/${userId}/${filename}`;
}

// Type untuk file dari multer/formidable/browser
export type FileOrBuffer = {
  originalname?: string;
  name?: string;
  buffer?: Buffer;
} | Buffer; 