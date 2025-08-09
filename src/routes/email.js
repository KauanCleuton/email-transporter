import express from 'express';
import transporter from '../email/transporter.js';
import { setupEmailTemplates } from '../email/templates.js';
import { body, validationResult } from 'express-validator';

const router = express.Router();
setupEmailTemplates(transporter);

/**
 * @openapi
 * components:
 *   schemas:
 *     SendTemplateRequest:
 *       type: object
 *       required:
 *         - to
 *         - template
 *       properties:
 *         to:
 *           type: string
 *           format: email
 *         subject:
 *           type: string
 *         template:
 *           type: string
 *           description: "Name of the template file without extension (e.g. 'welcome')"
 *         context:
 *           type: object
 *           description: "Key-value pairs used by the template"
 */

/**
 * @openapi
 * /email/send-template:
 *   post:
 *     summary: Send an email using a Handlebars template
 *     tags:
 *       - Email
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SendTemplateRequest'
 *     responses:
 *       200:
 *         description: Email sent
 *       400:
 *         description: Validation error
 *       500:
 *         description: Sending failed
 */
router.post('/send-template',
  body('to').isEmail(),
  body('template').isString(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { to, subject, template, context } = req.body;

    const mailOptions = {
      from: `${process.env.FROM_NAME || 'No Reply'} <${process.env.FROM_EMAIL || process.env.GMAIL_USER}>`,
      to,
      subject: subject || 'No Subject',
      template: template, // points to templates/<template>.hbs
      context: context || {}
    };

    try {
      const info = await transporter.sendMail(mailOptions);
      return res.json({ ok: true, messageId: info.messageId, response: info.response });
    } catch (err) {
      console.error('Error sending email:', err);
      return res.status(500).json({ ok: false, error: err.message });
    }
  }
);

export default router;
