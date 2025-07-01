const mealModel = require("../models/mealEntryModel");
const exerciseModel = require("../models/exerciseModel");
const dailyModel=require("../models/dailyEntry")
const userModel=require("../models/userModel")



module.exports.getDailyEntry = async (req, res) => {
try {
const { userId, date } = req.body;


if (!userId || !date) {
  return res.status(400).json({ message: "userId et date requis" });
}

const day = new Date(date);
const simpleDate = new Date(day.setHours(0, 0, 0, 0));

const entry = await dailyModel.findOne({ userId, date: simpleDate });

if (!entry) {
  return res.status(404).json({ message: "Aucune entrée trouvée pour ce jour" });
}

res.status(200).json(entry);
} catch (error) {
res.status(500).json({ message: error.message });
}
};









module.exports.addOrUpdateDailyEntry = async (req, res) => {
try {
const { userId, date, water, sleep, notes } = req.body;

const targetDate = date ? new Date(date) : new Date();
const startOfDay = new Date(targetDate.setHours(0, 0, 0, 0));
const endOfDay = new Date(targetDate.setHours(23, 59, 59, 999));

// 1. Récupère les repas
const meals = await mealModel.find({
  userId,
  time: { $gte: startOfDay, $lte: endOfDay }
});

const totalCalories = meals.reduce((sum, meal) => sum + meal.totalCalories, 0);

// 2. Récupère les exercices
const exercises = await exerciseModel.find({
  userId,
  date: { $gte: startOfDay, $lte: endOfDay }
});

const totalCaloriesBurned = exercises.reduce(
  (sum, ex) => sum + (ex.caloriesBurned || 0),
  0
);

// 3. Crée ou met à jour l’entrée journalière
let entry = await dailyModel.findOne({ userId, date: startOfDay });

if (entry) {
  entry.set({
   totalCalories: totalCalories,
    caloriesBurned: totalCaloriesBurned,
    totalWater:water,
    sleepHours:sleep,
    notes
  });
} else {
  entry = new dailyModel({
    userId,
    date: startOfDay,
    totalCalories: totalCalories,
    caloriesBurned: totalCaloriesBurned,
    totalWater: water,
    sleepHours: sleep,
    notes
  });
}

await entry.save();

// 4. Lier à l'utilisateur si nouveau
await userModel.findByIdAndUpdate(userId, {
  $addToSet: { dailyEntries: entry._id }
});

res.status(200).json(entry);
} catch (error) {
res.status(500).json({ message: error.message });
}
};