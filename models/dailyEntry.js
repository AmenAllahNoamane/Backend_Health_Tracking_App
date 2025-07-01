const mongoose = require('mongoose');

const dailyEntrySchema =new mongoose.Schema({
userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', require: true },
date:{
    type:Date,
    default:()=>{
        const today=new Date();
        today.setHours(0,0,0);
        return today;
    }

},
totalCalories: { type: Number, default: 0 },
caloriesBurned: { type: Number, default: 0 },
totalWater: { type: Number, default: 0 }, // en litres ou ml selon ton choix
sleepHours: { type: Number, default: 0 },
notes: String,
createdAt: { type: Date, default: Date.now }

});

dailyEntrySchema.index({ userId: 1, date: 1 }, { unique: true }); // un seul entry par jour et par user

module.exports = mongoose.model('DailyEntry', dailyEntrySchema)






