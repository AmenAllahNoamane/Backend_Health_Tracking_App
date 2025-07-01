var express = require('express');
var router = express.Router();
const dailyController= require("../Controllers/dailyEntryController")

router.get('/DailyEntry',dailyController.getDailyEntry);




router.post('/addDaily',dailyController.addOrUpdateDailyEntry);







module.exports = router;