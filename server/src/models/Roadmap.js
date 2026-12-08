import mongoose from 'mongoose';
const schema=new mongoose.Schema({role:String,tier:String,targetDate:String,readinessScore:Number,data:mongoose.Schema.Types.Mixed},{timestamps:true});
export default mongoose.models.Roadmap||mongoose.model('Roadmap',schema);
