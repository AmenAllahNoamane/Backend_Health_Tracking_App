var express = require('express');
var router = express.Router();
const mealEntryController=require("../Controllers/mealEnrtyController")

router.get('/getAllMeal',mealEntryController.getAllMeal);
 
router.get("/daily",mealEntryController.getDailyMeals);

router.post('/addMeal',mealEntryController.addMeal);

router.put("/updateMeal/:id",mealEntryController.updateMeal);



router.delete('/deleteMeal/:id',mealEntryController.deleteMealById)

module.exports = router;
