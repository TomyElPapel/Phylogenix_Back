import { Router } from 'express';
import mainRouter from './main';
import usersRouter from './users';
import rolesRouter from './roles';
import adminRouter from './admin';
import taxonRouter from './taxon';

const router: Router = Router();
router.use('/', mainRouter);
router.use('/users', usersRouter);
router.use('/roles', rolesRouter);
router.use('/admin', adminRouter);
router.use("/taxon", taxonRouter);

export default router;
