var express = require('express');
var router = express.Router();

const userController=require("../Controllers/userController")
/* GET users listing. */
router.get('/getAllUsers',userController.getAllUsers);
router.post('/addUser',userController.addUser);
router.post('/addAdmin',userController.addAdmin);




module.exports = router;
