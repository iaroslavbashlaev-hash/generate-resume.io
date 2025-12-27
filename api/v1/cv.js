const { renderToStream } = require('@react-pdf/renderer');
const ResumeTemplate = require('../../templates/resume-template');

module.exports = async (req, res) => {
  // Только PUT — иначе 405
  if (req.method !== 'PUT') {
    res.status(405).json({ error: 'Method Not Allowed' });
    return;
  }
  try {
    // Авторизация (если нужна)
    const auth = req.headers.authorization || '';
    const requiredPrefix = 'Bearer ';
    if (!auth.startsWith(requiredPrefix)) {
      res.status(401).json({ error: 'Unauthorized. Provide Bearer token.' });
      return;
    }

    // Чтение тела запроса
    const data = req.body && typeof req.body === 'object'
      ? req.body
      : JSON.parse(req.body);

    // Генерация PDF
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="resume.pdf"');
    const pdfStream = await renderToStream(<ResumeTemplate data={data} />);
    pdfStream.pipe(res);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Resume generation failed', details: error.message });
  }
};