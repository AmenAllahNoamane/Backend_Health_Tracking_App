var express = require('express');
var router = express.Router();

const userController=require("../Controllers/userController")
const uploadfile=require("../middlewares/uploadFileMiddldwares")
/* GET users listing. */
router.get('/getAllUsers',userController.getAllUsers);

router.get('/getUserById/:id',userController.getUserById);

router.post('/addUser',userController.addUser);

router.post('/addAdmin',userController.addAdmin);
router.post('/addUserWithImage',uploadfile.single('image_user'),userController.addUserWithImage);


router.post("/getUserByEmail",userController.getUserByEmail);

router.put("/updateUser/:id",userController.updateUserById);


router.delete('/deleteUserById/:id',userController.deleteUserById);



module.exports = router;
