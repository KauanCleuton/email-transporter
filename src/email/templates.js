import path from 'path';
import { fileURLToPath } from 'url';
import hbs from 'nodemailer-express-handlebars';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function setupEmailTemplates(transporter) {
  const options = {
    viewEngine: {
      extname: '.hbs',
      partialsDir: path.join(__dirname, '../../templates/'),
      layoutsDir: path.join(__dirname, '../../templates/'),
      defaultLayout: false,
    },
    viewPath: path.join(__dirname, '../../templates/'),
    extName: '.hbs'
  };

  transporter.use('compile', hbs(options));
}
