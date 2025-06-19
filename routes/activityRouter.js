var express = require('express');
var router = express.Router();
const activityController=require("../Controllers/activityController")

router.get('/getAllActivity',activityController.getAllActivity);




router.post('/addActivity',activityController.addActivity);



router.post("/getActivityByName",activityController.getActivityByName);

router.put("/updateActivity/:id",activityController.updateActivityById);


router.delete('/deleteActivityById/:id',activityController.deleteActivityById);


module.exports = router;
