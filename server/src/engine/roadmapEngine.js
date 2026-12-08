import {roles,tiers,skills,getBenchmark} from '../data/benchmarks.js';
const DAY=86400000;
export function validateRoadmapRequest(input){
 const errors={}; const add=(k,m)=>errors[k]=m;
 if(!input||typeof input!=='object'||Array.isArray(input)) return {valid:false,errors:{body:'Request body must be an object.'}};
 if(!roles.includes(input.role))add('role',`Choose one of: ${roles.join(', ')}.`);
 if(!tiers.includes(input.tier))add('tier',`Choose one of: ${tiers.join(', ')}.`);
 if(!input.ratings||typeof input.ratings!=='object'||Array.isArray(input.ratings))add('ratings','Ratings for all six skills are required.');
 else { for(const s of skills){const v=input.ratings[s.id];if(typeof v!=='number'||!Number.isFinite(v)||v<0||v>10)add(`ratings.${s.id}`,`${s.name} must be a finite number from 0 to 10.`);} }
 if(typeof input.weeklyHours!=='number'||!Number.isFinite(input.weeklyHours)||input.weeklyHours<1||input.weeklyHours>80)add('weeklyHours','Weekly hours must be a finite number from 1 to 80.');
 if(typeof input.targetDate!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(input.targetDate)||Number.isNaN(Date.parse(`${input.targetDate}T00:00:00Z`))||new Date(`${input.targetDate}T00:00:00Z`).toISOString().slice(0,10)!==input.targetDate)add('targetDate','Target date must be a valid YYYY-MM-DD date.');
 if(input.completedSkillIds!==undefined&&(!Array.isArray(input.completedSkillIds)||input.completedSkillIds.some(id=>!skills.some(s=>s.id===id))))add('completedSkillIds','Completed skills must be an array of valid skill IDs.');
 else if(Array.isArray(input.completedSkillIds)&&new Set(input.completedSkillIds).size!==input.completedSkillIds.length)add('completedSkillIds','Completed skill IDs cannot contain duplicates.');
 return {valid:Object.keys(errors).length===0,errors};
}
const round=(n,d=1)=>Number(n.toFixed(d));
export function generateRoadmap(input,{now=new Date()}={}){
 const validation=validateRoadmapRequest(input);if(!validation.valid){const e=new Error('Please correct the highlighted fields.');e.status=400;e.details=validation.errors;throw e;}
 const benchmark=getBenchmark(input.role,input.tier);if(!benchmark||benchmark.length!==skills.length)throw new Error('Benchmark configuration is unavailable.');
 benchmark.forEach(b=>{if(!Number.isInteger(b.target)||b.target<1||b.target>10||!(b.weight>0)||!(b.hoursPerPoint>0))throw new Error('Invalid benchmark configuration.');});
 const weightSum=benchmark.reduce((a,b)=>a+b.weight,0);if(Math.abs(weightSum-1)>1e-6)throw new Error('Benchmark weights must sum to 1.');
 const today=new Date(now);today.setUTCHours(0,0,0,0);const target=new Date(`${input.targetDate}T00:00:00Z`);const pastOrTodayTargetDate=target<=today;
 const availableWeeks=Math.max(1,Math.ceil((target-today)/(7*DAY)));
 const completed=new Set(input.completedSkillIds||[]);
 const skillRows=skills.map((s,index)=>{const b=benchmark[index],current=input.ratings[s.id],effectiveLevel=completed.has(s.id)?Math.max(current,b.target):current,gap=round(Math.max(0,b.target-effectiveLevel)),hoursNeeded=round(gap*b.hoursPerPoint),priorityScore=gap===0?0:round(b.weight*gap*100/Math.max(1,hoursNeeded),2);return {...s,current,target:b.target,effectiveLevel,weight:b.weight,hoursPerPoint:b.hoursPerPoint,gap,hoursNeeded,priorityScore,simulatedComplete:completed.has(s.id)};});
 const prioritySkills=skillRows.filter(s=>s.gap>0).sort((a,b)=>b.priorityScore-a.priorityScore||b.hoursNeeded-a.hoursNeeded||skills.findIndex(x=>x.id===a.id)-skills.findIndex(x=>x.id===b.id));
 const readinessScore=round(skillRows.reduce((sum,s)=>sum+s.weight*Math.min(1,Math.max(0,s.effectiveLevel/s.target)),0)*100,1);
 const totalHoursNeeded=round(skillRows.reduce((sum,s)=>sum+s.hoursNeeded,0));const totalCapacityHours=round(availableWeeks*input.weeklyHours);const hoursShortfall=round(Math.max(0,totalHoursNeeded-totalCapacityHours));const fitsWithinTimeline=hoursShortfall===0;const requiredWeeklyHours=Math.ceil(totalHoursNeeded/availableWeeks);
 let remaining=prioritySkills.map(s=>({...s,remaining:s.hoursNeeded}));const weeks=[];
 for(let w=0;w<availableWeeks;w++){let capacity=round(input.weeklyHours),allocated=0;const tasks=[];for(const s of remaining){if(capacity<=0)break;if(s.remaining<=0)continue;const amt=round(Math.min(capacity,s.remaining));if(amt<=0)continue;tasks.push({skillId:s.id,skillName:s.name,allocatedHours:amt,milestoneTitle:`Build ${s.name.toLowerCase()} toward level ${s.target}`,deliverable:deliverable(s.id),overflowUnscheduled:false});s.remaining=round(s.remaining-amt);capacity=round(capacity-amt);allocated=round(allocated+amt);}weeks.push({week:`Week ${w+1}`,capacityHours:round(input.weeklyHours),allocatedHours:allocated,remainingCapacity:round(Math.max(0,input.weeklyHours-allocated)),tasks});}
 const overflowTasks=remaining.filter(s=>s.remaining>0).map(s=>({skillId:s.id,skillName:s.name,allocatedHours:round(s.remaining),milestoneTitle:`Unscheduled: continue ${s.name.toLowerCase()}`,deliverable:deliverable(s.id),overflowUnscheduled:true}));
 const timelineTradeoffAdvice=fitsWithinTimeline?`Your estimated ${totalHoursNeeded} study hours fit within ${availableWeeks} week${availableWeeks===1?'':'s'} at ${input.weeklyHours} hours per week.`:`You are short by ${hoursShortfall} hours. Add ${Math.max(0,requiredWeeklyHours-input.weeklyHours)} study hours per week (about ${requiredWeeklyHours} total), extend the timeline, or defer lower-priority topics after the first ${prioritySkills.slice(0,3).map(s=>s.shortName).join(', ')}.`;
 return {role:input.role,tier:input.tier,targetDate:input.targetDate,weeklyHours:input.weeklyHours,completedSkillIds:[...completed],readinessScore,isReady:readinessScore>=85,skills:skillRows,prioritySkills,totalHoursNeeded,availableWeeks,totalCapacityHours,hoursShortfall,fitsWithinTimeline,pastOrTodayTargetDate,requiredWeeklyHours,timelineTradeoffAdvice,weeks,overflowTasks,createdAt:new Date(now).toISOString()};
}
function deliverable(id){return ({dsa:'Solve and explain a focused set of coding problems; record patterns and complexity.',core_cs:'Write concise concept notes and answer a short retrieval quiz.',dev_stack:'Build a small role-relevant feature and document key choices.',projects_git:'Ship a portfolio improvement with a clear README and clean commits.',aptitude_comm:'Complete a timed practice set and explain one solution aloud.',mock_interview:'Complete a recorded mock and write a short reflection.'})[id];}
