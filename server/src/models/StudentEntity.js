import mongoose from 'mongoose';
const schema=new mongoose.Schema({type:{type:String,required:true,index:true},entityId:{type:String,required:true},payload:{type:mongoose.Schema.Types.Mixed,required:true}},{timestamps:true});
schema.index({type:1,entityId:1},{unique:true});
export default mongoose.models.StudentEntity||mongoose.model('StudentEntity',schema);
