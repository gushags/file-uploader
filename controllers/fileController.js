// controllers/fileController.js

const prisma = require('../config/prismaPool');
const { supabase } = require('../server/src/supabase');

async function createFileControl(req, res) {
  try {
    const user = req.user; // for prisma
    const { id } = req.params; // for prisma
    const uploadFile = req.file;
    console.log(uploadFile);

    if (!uploadFile) {
      res.status(400).json({ message: 'Please upload a file' });
      return;
    }

    // upload the file to supabase
    const { data, error } = await supabase.storage
      .from('odin-files')
      .upload(uploadFile.originalname, uploadFile.buffer, {
        contentType: uploadFile.mimetype,
        upsert: true, // optional — allows overwriting same name files
      });

    // get public url of the uploaded file
    const { data: file } = supabase.storage
      .from('odin-files') // supabase bucket
      .getPublicUrl(data.path);
    await prisma.file.create({
      data: {
        path: file.publicUrl,
        filename: uploadFile.originalname,
        size: uploadFile.size,
        folder: { connect: { id: parseInt(id) } },
        owner: { connect: { id: user.id } },
      },
    });
    res.redirect('/');

    // console.log(uploadFile);
    // res.status(200).json({ file: file.publicUrl });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message || error });
  }
}

async function updateFileControl(req, res) {
  const { fileName } = req.body;
  const { id } = req.params;
  await prisma.file.update({
    where: { id: parseInt(id) },
    data: { filename: fileName },
  });
  res.redirect('/');
}

async function deleteFileControl(req, res) {
  const { id } = req.params;
  await prisma.file.delete({ where: { id: parseInt(id) } });
  res.redirect('/');
}

async function downloadFileControl(req, res) {
  try {
    const { id } = req.params;
    const file = await prisma.file.findUnique({
      where: { id: parseInt(id) },
    });

    // Generate a signed download URL (expires in 60s)
    const { data, error } = await supabase.storage
      .from('odin-files')
      .createSignedUrl(file.filename, 60);

    if (error) throw error;

    // Redirect user to the temporary signed URL
    res.redirect(data.signedUrl);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
}

module.exports = {
  createFileControl,
  updateFileControl,
  deleteFileControl,
  downloadFileControl,
};
