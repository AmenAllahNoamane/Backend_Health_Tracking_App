var express = require('express');
var router = express.Router();
const foodController=require("../Controllers/foodController")

router.get('/getAllFoods',foodController.getAllFoods);


router.get('/search',foodController.searchFood);

router.post('/addFood',foodController.addFood);

router.put("/updateFood/:id",foodController.updateFoodById);


router.delete('/deleteFoodById/:id',foodController.deleteFoodById);


module.exports = router;
