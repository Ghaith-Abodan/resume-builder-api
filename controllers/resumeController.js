// controller for creating a new resume
//post: /api/resume/create
import Resume from "../models/Resume.js";
import imageKit from "../config/imageKit.js";
import fs from "fs"


export const createResume=async(req,res)=>{
    try{

        const userId=req.userId;
        const {title}=req.body;

        //create a new resume
        const newResume=await Resume.create({userId,title})

        return res.status(201).json({message:'Resume created successfully',resume:newResume})
    }catch(error){
        return res.status(400).json({message:error.message})
    }
}
// controller for deleting a new resume
//post: /api/resume/delete



export const deleteResume=async(req,res)=>{
    try{

        const userId=req.userId;
        const {resumeId}=req.params;
      

        //delete a resume
        await Resume.findOneAndDelete({userId,_id:resumeId})

        return res.status(200).json({message:'Resume deleted successfully'})
    }catch(error){
        return res.status(400).json({message:error.message})
    }
}

// controller for getting resume by id
//GET: /api/resumes/get



export const getResumeById=async(req,res)=>{
    try{

        const userId=req.userId;
        const {resumeId}=req.params;
      

        //get a resume
       const resume= await Resume.findById({userId,_id:resumeId})

       if(!resume){
        return res.status(404).json({message:"Resume not found"})
       }

       resume.__v=undefined;
       resume.createdAt=undefined;
       resume.updatedAt=undefined;

        return res.status(200).json({resume})
    }catch(error){
        return res.status(400).json({message:error.message})
    }
}

// controller for getting resume by id public
//GET: /api/resumes/public



export const getPublicResumeById=async(req,res)=>{
    try{

        
        const {resumeId}=req.params;
      

        //get a resume
       const resume= await Resume.findOne({public:true,_id:resumeId})

       if(!resume){
        return res.status(404).json({message:"Resume not found"})
       }


       
        return res.status(200).json({resume})
    }catch(error){
        return res.status(400).json({message:error.message})
    }
}

// controller for updating a resume 
//PUT: /api/resumes/update



export const updateResume=async(req,res)=>{
    try{

        const userId=req.userId;
        const {resumeId,resumeData,removeBackground}=req.body;
       
        const image=req.file
        
       let resumeDataCopy;
    if(typeof resumeData ==='string'){
        resumeDataCopy = await JSON.parse(resumeData) 
    }else{
        resumeDataCopy=structuredClone(resumeData)
    }
        
   

   
    if (!resumeDataCopy.personal_info) {
        resumeDataCopy.personal_info = {};
    }

        if(image){
          
                const imageBufferData=fs.createReadStream(image.path)
                 let transformations = "w-300,h-300,fo-face";
                 if (removeBackground === "true") { 
                 transformations += ",e-bgremove";
        
                }
           
            
            const response = await imageKit.files.upload({
            file: imageBufferData,
            fileName: 'resume.png',
            folder:"user-resumes",
            transformation:{
                pre:"w-300,h-300,fo-face,z-0.75" + (removeBackground ? ',e-bgremove':" ")
            }
            });

            resumeDataCopy.personal_info.image =response.url;
            fs.unlinkSync(image.path)
        }
        const resume=await Resume.findOneAndUpdate({userId:userId,_id:resumeId},
            resumeDataCopy,
            {new:true}
        )

        return res.status(200).json({message:"Saved successfully",resume})
        

     


       
       
    }catch(error){
       
        return res.status(400).json({message:error.message})
    }
}

