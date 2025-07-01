const mealModel=require("../models/mealEntryModel");
const userModel = require("../models/userModel");
const foodModel = require("../models/foodModel");
module.exports.addMeal = async (req, res) => {
try {
    const { userId, foods, mealType, time } = req.body;
    const user = await userModel.findById(userId);
    
    if (!user) {
        throw new Error("User not found");
    }

    let totalCalories = 0;
    let totalProtein = 0;
    let totalFat = 0;
    let totalCarbs = 0;
    for (const item of foods) {
  const food = await  foodModel.findById(item.foodId);
  if (!food) {
    throw new Error(`Food not found: ${item.foodId}`);
}

  const qty = item.quantity || 1;

  totalCalories += food.calories * qty;
  totalProtein += food.protein * qty;
  totalFat += food.fat * qty;
  totalCarbs += food.carbs * qty;
}
const newMealEntry =new mealModel({
    userId: userId,
    foods: foods,
    mealType: mealType,
    time: time ||new Date(),
    totalCalories: totalCalories,
    totalProtein: totalProtein,
    totalFat:totalFat,
    totalCarbs:totalCarbs


})
//console.log(newMealEntry)
const savedMealEntry=await newMealEntry.save();
await userModel.findByIdAndUpdate(userId, { $push: { meals: newMealEntry._id } });

//res.status(201).json({ message: "Meal added successfully", savedMealEntry });
res.status(200).json(savedMealEntry);



}
catch (error) {
        res.status(500).json({message:error.message})
        
    }




}
module.exports.getAllMeal= async(req,res)=>{
    try {
        const meal=await mealModel.find().populate('userId', 'name email').populate('foods.foodId');;
        if(meal.length==0){
            throw new Error("Meal not found");
            
        }




        res.status(200).json(meal)
    } catch (error) {
        res.status(500).json({message:error.message})
        
    }
}

module.exports.getDailyMeals = async (req, res) => {
try {
const { userId, date } = req.query;

if (!userId) {
  return res.status(400).json({ message: "userId est requis" });
}

const targetDate = date ? new Date(date) : new Date();

// On prend uniquement la date (00:00:00) sans l’heure
const startOfDay = new Date(targetDate.setHours(0, 0, 0, 0));
const endOfDay = new Date(targetDate.setHours(23, 59, 59, 999));

const meals = await mealModel.find({
  userId,
  time: { $gte: startOfDay, $lte: endOfDay }
})
  .populate('foods.foodId')
  .sort({ time: 1 });

if (meals.length === 0) {
  return res.status(404).json({ message: "Aucun repas pour cette date" });
}

res.status(200).json(meals);
} catch (error) {
res.status(500).json({ message: error.message });
}
};






module.exports.deleteMealById= async (req,res)=>{
    try {
        const {id} = req.params
        const meal = await mealModel.findByIdAndDelete(id)
        //console.log(exercise)
        
        if(!meal){
            throw new Error("Meal not found");            
        }
         await userModel.updateMany({}, { $pull: {  meals: meal._id } });

        res.status(200).json(meal)
    } catch (error) {
        res.status(500).json({message : error.message})
    }
}






module.exports.updateMeal = async (req, res) => {
try {
const { id } = req.params; // l'ID du repas à modifier
const { foods, mealType, time } = req.body;

// 1. Trouver le repas existant
const meal = await mealModel.findById(id);
//console.log(meal)
if (!meal) throw new Error("Repas non trouvé");

// 2. Recalculer les valeurs nutritionnelles
let totalCalories = 0;
let totalProtein = 0;
let totalFat = 0;
let totalCarbs = 0;

for (const item of foods) {
  const food = await foodModel.findById(item.foodId);
  if (!food) throw new Error(`Aliment introuvable : ${item.foodId}`);
  const qty = item.quantity || 1;

  totalCalories += food.calories * qty;
  totalProtein += food.protein * qty;
  totalFat += food.fat * qty;
  totalCarbs += food.carbs * qty;
}

// 3. Mettre à jour les champs avec .set()
meal.set({
  foods,
  mealType: mealType || meal.mealType,
  time: time || meal.time,
  calories: totalCalories,
  totalProtein,
  totalFat,
  totalCarbs
});

// 4. Enregistrer la mise à jour
await meal.save();

res.status(200).json(meal);
} catch (error) {
res.status(500).json({ message: error.message });
}
};