const mongoose = require('mongoose');
const exerciseSchema = new mongoose.Schema({
userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
activityName: String,
duration: Number,
caloriesBurned: Number,
date: Date
});

module.exports = mongoose.model('Exercise', exerciseSchema)
