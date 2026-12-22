const express = require('express');
const router = express.Router();
const userController = require('../Controller/userController');


router.get('/',userController.getAll);


router.post('/',userController.addNew);


router.get('/:id',userController.getid);




 
 module.exports=router;