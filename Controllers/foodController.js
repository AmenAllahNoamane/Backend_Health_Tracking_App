const foodModel=require("../models/foodModel");


module.exports.getAllFoods= async(req,res)=>{
    try {
        const Foods=await foodModel.find();
        if(Foods.length==0){
            throw new Error("Foods not found");
            
        }




        res.status(200).json(Foods)
    } catch (error) {
        res.status(500).json({message:error.message})
        
    }
}

// Rechercher des aliments par nom (partiel), catégorie, ou plages de calories
module.exports.searchFood = async (req, res) => {
    try {
        const { name, category, minCalories, maxCalories } = req.query;

        // Création du filtre de recherche dynamique
        const filter = {};

        if (name) {
            // Insensible à la casse et partiel (ex: "poul" trouvera "poulet")
            filter.name = { $regex: name, $options: 'i' };
        }

        if (category) {
            filter.category = category;
        }

        if (minCalories || maxCalories) {
            filter.calories = {};
            if (minCalories) filter.calories.$gte = parseInt(minCalories);
            if (maxCalories) filter.calories.$lte = parseInt(maxCalories);
        }

        const results = await foodModel.find(filter);
        res.status(200).json(results);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};












module.exports.addFood= async(req,res)=>{
    try {
    const {
    name,
    calories,
    category,
     protein,
           fat,
           carbs
        }=req.body;
       
        const newFood= new foodModel({
           name,
           calories,
           category,
           protein,
           fat,
           carbs
        });
        // console.log(newUser);

        
        const savedFood=await newFood.save();




        res.status(200).json(savedFood);
    } catch (error) {
        res.status(500).json({message:error.message})
        
    }
}

module.exports.updateFoodById= async(req,res)=>{
    try {
        const {id}=req.params;
        const {name,calories,category,protein, fat,carbs}=req.body;
        const food=await foodModel.findById(id);
        if(!food){
            throw new Error("Food not found");
            
        }
      
        
        const foodUpdated= await foodModel.findByIdAndUpdate(
            id,
            {$set:{name,calories,category ,protein,
           fat,
           carbs
            }
        }
    )




        res.status(200).json(foodUpdated)
    } catch (error) {
        res.status(500).json({message:error.message})
        
    }
}












module.exports.deleteFoodById= async (req,res)=>{
    try {
        const {id} = req.params
        const food = await foodModel.findByIdAndDelete(id)
        
        if(! food){
            throw new Error("Food not found");            
        }

        res.status(200).json(food)
    } catch (error) {
        res.status(500).json({message : error.message})
    }
}