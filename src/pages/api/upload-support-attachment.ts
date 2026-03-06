import { type NextApiRequest, type NextApiResponse } from 'next';
import { uploadFile } from '@/utils/uploadFile';
import formidable from 'formidable';

export const config = {
  api: { bodyParser: false }
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();

  const form = formidable({ multiples: false, maxFileSize: 5 * 1024 * 1024 });
  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(400).json({ error: err.message });
    let { ticketId } = fields;
    if (Array.isArray(ticketId)) ticketId = ticketId[0];
    let file = files.file;
    if (Array.isArray(file)) file = file[0];
    if (!ticketId || !file) return res.status(400).json({ error: 'ticketId dan file wajib diisi' });

    // Validasi tipe file
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf', 'application/zip', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.mimetype)) {
      return res.status(400).json({ error: 'Tipe file tidak didukung' });
    }

    const url = await uploadFile({ file, ticketId });
    return res.status(200).json({ url });
  });
} 