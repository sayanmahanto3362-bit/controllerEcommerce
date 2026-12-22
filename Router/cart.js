 const express = require('express');
const router = express.Router();
const cartController = require('../Controller/cartController');

 

router.get('/:id',cartController.getid);


router.post('/:id',cartController.addCart);




 
 module.exports=router;