/* External imports */
import dotenv from 'dotenv';
dotenv.config();
import express, { Express, Request, Response } from 'express';

// local imports
import router from './routes/fileupload-routes';

const app: Express = express();

const PORT = process.env.PORT || 3500;

app.use('/api/v1', router);

app.listen(PORT, () => {
  console.log(`Server is listening on the port ${PORT}`);
});
