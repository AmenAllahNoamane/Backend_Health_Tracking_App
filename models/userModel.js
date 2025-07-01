const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema =new mongoose.Schema({
    email:{type:String,require:true,unique:true},
    password:{type:String,require:true},
    name:String,
    age:Number,
    height:Number,
    weight:Number,
    gender: { type: String, enum: ['male', 'female'] },
    goal: { type: String, enum: ['maintain', 'lose', 'gain'], default: 'maintain' },
    activityLevel: { type: Number, default: 1.2 },
    caloriesGoal: Number,
    waterGoal: Number,
    image_user:{type:String,default:'User.png'},
    role: { type: String, enum: ["client", "admin", "moderateur"] },
    exercises: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Exercise' }],
    meals: [{ type: mongoose.Schema.Types.ObjectId, ref: 'MealEntry' }],
    dailyEntries: [{ type: mongoose.Schema.Types.ObjectId, ref: "DailyEntry" }]



},{timestamps:true})


userSchema.pre("save",async function(next){

    try {
        const User=this;
        const salt = await bcrypt.genSalt();
        
        User.password = await bcrypt.hash(User.password, salt);


        


    next();
    } catch (error) {
        next(error);
    }
})
userSchema.methods.calculateCaloriesNeeds = function () {
// BMR : Basal Metabolic Rate (formule de Mifflin-St Jeor)
let bmr;

if (this.gender === 'male') {
bmr = 10 * this.weight + 6.25 * this.height - 5 * this.age + 5;
} else {
bmr = 10 * this.weight + 6.25 * this.height - 5 * this.age - 161;
}

// TDEE : Total Daily Energy Expenditure
let calories = bmr * this.activityLevel;

// Adapter selon l’objectif
if (this.goal === 'lose') {
calories -= 500; // perdre du poids
} else if (this.goal === 'gain') {
calories += 500; // prendre du poids
}

return Math.round(calories);
};
//const User= mongoose.model("User",userSchema)
//model.exports=User

module.exports = mongoose.model('User', userSchema);
