var express = require('express');
var router = express.Router();
const exerciseController=require("../Controllers/exerciseController")


router.get('/getAllExercise',exerciseController.getAllExercise);



router.post('/addExercise',exerciseController.addExercise);
router.delete('/deleteExercise/:id',exerciseController.deleteExerciseById)






module.exports = router;
