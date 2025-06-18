var express = require('express');
var router = express.Router();
const os =require("os");
const osController=require("../Controllers/osControllers")
/* GET users listing. */
router.get('/getInformation',osController.getInformation )

module.exports = router;
