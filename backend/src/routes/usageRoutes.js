import { Router } from 'express';
import { getStatus, postReset, postUpdateUsage } from '../controllers/usageController.js';

const usageRouter = Router();

usageRouter.get('/status', getStatus);
usageRouter.post('/update-usage', postUpdateUsage);
usageRouter.post('/reset', postReset);

export default usageRouter;
