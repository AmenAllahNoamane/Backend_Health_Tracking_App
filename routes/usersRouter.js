var express = require('express');
var router = express.Router();

const userController=require("../Controllers/userController")
/* GET users listing. */
router.get('/getAllUsers',userController.getAllUsers);

router.get('/getUserById/:id',userController.getUserById);

router.post('/addUser',userController.addUser);

router.post('/addAdmin',userController.addAdmin);

router.post("/getUserByEmail",userController.getUserByEmail);

router.put("/updateUser/:id",userController.updateUserById);


router.delete('/deleteUserById/:id',userController.deleteUserById);



module.exports = router;
