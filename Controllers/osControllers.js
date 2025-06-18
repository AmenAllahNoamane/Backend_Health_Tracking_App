const os =require("os");

module.exports.getInformation=async (req,res)=>{
    try {
         const osIformation={
                    hostname:os.hostname(),
                    platform:os.platform(),
                }
                 
        
                
                res.status(200).json(osIformation)
    } catch (error) {
                res.status(500).json({message:error.message});

        
    }
}