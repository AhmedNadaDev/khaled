import { type NextApiRequest, type NextApiResponse } from 'next';
import { uploadBrandLogo } from '@/utils/uploadFile';
import formidable from 'formidable';

export const config = {
  api: { bodyParser: false }
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();

  const form = formidable({ multiples: false, maxFileSize: 5 * 1024 * 1024 });
  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(400).json({ error: err.message });
    let { userId } = fields;
    if (Array.isArray(userId)) userId = userId[0];
    let file = files.file;
    if (Array.isArray(file)) file = file[0];
    if (!userId || !file) return res.status(400).json({ error: 'userId and file are required' });

    // Validasi tipe file
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.mimetype)) {
      return res.status(400).json({ error: 'File type not supported' });
    }

    const url = await uploadBrandLogo({ file, userId });
    return res.status(200).json({ url });
  });
} 