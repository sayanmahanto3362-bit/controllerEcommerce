const express = require('express');
const router = express.Router();
const productController = require('../Controller/productController');

router.get('/',productController.getProduct);


router.post('/',productController.addProduct);


router.get('/:id',productController.getProductid);




 
 module.exports=router;

