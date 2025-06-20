var express = require('express');
var router = express.Router();
const exerciseController=require("../Controllers/exerciseController")



router.post('/addExercise',exerciseController.addExercise);







module.exports = router;
