import express from 'express';
import dotenv from 'dotenv';
import morgan from 'morgan';
import emailRoutes from './routes/email.js';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(morgan('dev'));

// Swagger setup
const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Nodemailer Gmail + Swagger Example',
    version: '1.0.0',
    description: 'API para enviar e-mails usando Nodemailer com Gmail SMTP e templates Handlebars'
  },
  servers: [
    { url: `http://localhost:${PORT}` }
  ]
};

const options = {
  swaggerDefinition,
  apis: ['./src/routes/*.js']
};

const swaggerSpec = swaggerJsdoc(options);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use('/email', emailRoutes);

app.get('/', (req, res) => {
  res.send('Nodemailer Gmail + Swagger example. Open /api-docs for Swagger UI');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Swagger UI available at http://localhost:${PORT}/api-docs`);
});
