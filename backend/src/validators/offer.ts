import { body, param } from "express-validator";

export const createOfferValidator = [
    body('name').isString().notEmpty({ ignore_whitespace: true }).withMessage('name is required').bail().trim().isLength({min: 1, max: 255}).withMessage('name must have 1 to 255 characters'),
    body('discountPercentage').not().isArray().bail().isInt({ min: 1, max:100 }).withMessage('discountPercentage must be an integerfroom 1 to 100').toInt(),
    
];


export const offerIdValidator = param('id').isInt({ min: 1 }).withMessage('invalid product id');