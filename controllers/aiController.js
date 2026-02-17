import ai from "../config/ai.js";
import Resume from "../models/Resume.js";



//controller for enhancing a resume's professional summary
//POST: /api/ai/enhance-pro-sum

export const enhanceProfessionalSummary=async(req,res)=>{
    try{
        const {userContent}=req.body;
        if(!userContent){
            return res.status(400).json({message:"Missing required fields"})
        }

      const respone=  await ai.chat.completions.create({
            model:process.env.OPENAI_MODEL,
            messages:[
                {
                    role:"system",
                    content:"You are an expert resume writer. Create a concise, powerful Professional Summary that highlights core skills, experience, and value, using strong action verbs and ATS-friendly language. Tailor it to the target write in English. use concise bullet points only return text no options or anything else"
                },
                {
                    role:"user",
                    content:userContent,
                }
            ]
        })

        const enhanceContent=respone.choices[0].message.content;
        return res.status(200).json({enhanceContent})
    }catch(error){
        return res.status(400).json({message:error.message})
    }
}

//controller for enhancing a resume's description
//POST: /api/ai/enhance-content

export const enhanceContent=async(req,res)=>{
    try{
        const {userContent}=req.body;
        if(!userContent){
            return res.status(400).json({message:"Missing required fields"})
        }

      const respone=  await ai.chat.completions.create({
            model:process.env.OPENAI_MODEL,
            messages:[
                {
                    role:"system",
                    content:"You are an expert resume writer.Create a clear, Your task is to enhance the provided text to be more impactful, professional, and achievement-oriented for a resume, highlighting key responsibilities, skills, and measurable achievements using strong action verbs and ATS-friendly language. Return only the enhanced text without any introduction or quotes. or anything else"
                },
                {
                    role:"user",
                    content:userContent,
                }
            ],
            temperature: 0.7,
        })

        const enhancedContent=respone.choices[0].message.content.trim();
        return res.status(200).json({enhancedContent})
    }catch(error){
        return res.status(400).json({message:error.message})
    }
}



//controller for uploading a resume's to database
//POST: /api/ai/upload-resume

export const uploadResume=async(req,res)=>{
    try{
        
        const {title,resumeText}=req.body;

 
        const userId=req.userId;

        if(!resumeText){
            return res.status(400).json({message:"Missing required fields"})
        }

        const systemPrompt="You are an expert AI Agent to extract data from resume"
        const userPrompt=`extract data from this resume:${resumeText}
        
        Provide data in the following JSON fromat with no additional text before or after:
        {
        professional_summary:{type:String,default:''},
       skills:[
        {
          name:{type:String},
          level:{type:String}  
        }
        ],
        personal_info:{
        image:{type:String,default:''},
        full_name:{type:String,default:''},
        email:{type:String,default:''},
        phone:{type:String,default:''},
        location:{type:String,default:''},
        linkedin:{type:String,default:''},
        website:{type:String,default:''},
    },

    experience:[
        {
            company:{type:String},
            position:{type:String},
            start_date:{type:String},
            end_date:{type:String},
            description:{type:String},
            is_current:{type:Boolean},
        }
    ],
     project:[
        {
            name:{type:String},
            description:{type:String},
           
        }
    ],
     education:[
        {
            institution:{type:String},
            degree:{type:String},
            field:{type:String},
            graduation_date:{type:String},
            gpa:{type:String},
           
        }
    ]

        }`

      const respone=  await ai.chat.completions.create({
            model:process.env.OPENAI_MODEL,
            messages:[
                {
                    role:"system",
                    content:systemPrompt
                },
                {
                    role:"user",
                    content:userPrompt,
                },
            ],
            response_format:{type:'json_object'}
        })

        const extractedData=respone.choices[0].message.content;
        const parsedData=JSON.parse(extractedData)

        const newResume=await Resume.create({userId,title,...parsedData})
       return res.json({resumeId:newResume._id})
    }catch(error){
        return res.status(400).json({message:error.message})
    }
}