import { Router } from 'express';
import { authorization, passportCall, optionalPassportCall } from '../utils.js';
import { renderProducts, renderHomePage, renderRegisterPage, renderCartPage, renderLoginPage, renderProductById, renderRealtimeProducts, renderResetPasswordPage, renderUsersPage, renderProfilePage } from '../controllers/views.controller.js';

const router = Router();


router.get('/realtimeproducts', renderRealtimeProducts);
router.get('/products', optionalPassportCall('jwt'), renderProducts);
router.get('/products/:pid', renderProductById);
router.get('/carts/:cid', renderCartPage);
router.get('/register', renderRegisterPage);
router.get('/login', renderLoginPage);
router.get('/', renderHomePage);
router.get('/reset-pass', renderResetPasswordPage);
router.get('/users', renderUsersPage, authorization('admin'))
router.get('/profile', passportCall('jwt'), renderProfilePage);

export default router;