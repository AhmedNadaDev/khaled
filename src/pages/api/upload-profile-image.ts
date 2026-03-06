import { type NextApiRequest, type NextApiResponse } from 'next';
import { uploadProfileImage } from '@/utils/uploadFile';
import formidable from 'formidable';

export const config = {
  api: { bodyParser: false }
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();

  const form = formidable({ multiples: false, maxFileSize: 1024 * 1024 }); // 1MB max
  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(400).json({ error: err.message });
    
    let { userId } = fields;
    if (Array.isArray(userId)) userId = userId[0];
    
    let file = files.file;
    if (Array.isArray(file)) file = file[0];
    
    if (!userId || !file) return res.status(400).json({ error: 'userId and file are required' });

    // Validasi tipe file
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
    if (!allowedTypes.includes(file.mimetype)) {
      return res.status(400).json({ error: 'File type not supported. Only JPG, PNG, and GIF are allowed.' });
    }

    try {
      const url = await uploadProfileImage({ file, userId });
      return res.status(200).json({ url });
    } catch (error) {
      console.error('Upload error:', error);
      return res.status(500).json({ error: 'Failed to upload image' });
    }
  });
}
