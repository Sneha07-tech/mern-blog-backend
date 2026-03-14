const Post=require("../models/postModel");
const Comment=require("../models/commentModel");

// business logic
exports.createComment=async(req,res)=>{
    try{
        // fetch data from body
        const{post,user,body}=req.body;
        console.log("Data from Postman:", req.body);
        // create a comment object
        const comment=new Comment({
            post,user,body
        });

        // save the new comment into the database
        const savedComment=await comment.save();

        // find the post by ID,add the new comment to its comments array
        const updatedPost=await Post.findByIdAndUpdate(post,{$push:{comments:savedComment._id} },{new:true})
        .populate("comments") //populate the comments array with comment documents
        .exec();

        res.json({
            post:updatedPost,
        }); 

    }
    catch(error){
         console.log(error);
        return res.status(500).json({
           
            error:"Error while Creating Comment",
        });

    }

}; 