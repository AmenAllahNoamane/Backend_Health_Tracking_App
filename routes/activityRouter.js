var express = require('express');
var router = express.Router();
const activityController=require("../Controllers/activityController")

router.get('/getAllActivity',activityController.getAllActivity);


//router.get('/search',foodController.searchFood);

router.post('/addActivity',activityController.addActivity);



router.post("/getActivityByName",activityController.getActivityByName);

//router.put("/updateFood/:id",foodController.updateFoodById);


router.delete('/deleteActivityById/:id',activityController.deleteActivityById);


module.exports = router;
