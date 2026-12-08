export const roles = ['Software Developer (SDE)','Full-Stack Web Developer','Data & Analytics Engineer','QA & Automation Engineer'];
export const tiers = ['Service / Mass Recruiter','Mid-Size Product / Startup','Tier-1 Product'];
export const skills = [
  {id:'dsa',name:'Data Structures & Algorithms',shortName:'DSA',description:'Patterns, complexity and coding practice'},
  {id:'core_cs',name:'Core CS (OS, DBMS, CN, OOP)',shortName:'Core CS',description:'Operating systems, databases, networks and OOP'},
  {id:'dev_stack',name:'Role Technical Stack',shortName:'Technical stack',description:'Tools and concepts for your selected role'},
  {id:'projects_git',name:'Projects, System Design & GitHub',shortName:'Projects & GitHub',description:'Portfolio quality, version control and design'},
  {id:'aptitude_comm',name:'Quantitative Aptitude & Communication',shortName:'Aptitude & communication',description:'Quantitative reasoning and clear communication'},
  {id:'mock_interview',name:'Problem Solving & Mock Interviews',shortName:'Mock interviews',description:'Explaining solutions under interview conditions'}
];
const targets={
 'Software Developer (SDE)':[[6,6,6,5,5,5],[8,7,7,7,6,7],[9,8,8,8,6,8]],
 'Full-Stack Web Developer':[[5,5,6,5,5,5],[7,6,8,7,6,6],[8,7,9,8,6,7]],
 'Data & Analytics Engineer':[[5,5,6,5,6,5],[7,7,8,7,7,6],[8,8,9,8,7,7]],
 'QA & Automation Engineer':[[5,5,6,5,5,5],[6,6,8,6,6,6],[7,7,9,7,6,7]]
};
const weights={
 'Software Developer (SDE)':[[.25,.2,.15,.12,.13,.15],[.27,.2,.16,.14,.08,.15],[.3,.2,.16,.14,.06,.14]],
 'Full-Stack Web Developer':[[.18,.16,.25,.17,.12,.12],[.2,.15,.26,.18,.08,.13],[.22,.16,.26,.18,.06,.12]],
 'Data & Analytics Engineer':[[.15,.18,.25,.15,.15,.12],[.17,.2,.25,.16,.1,.12],[.18,.2,.26,.16,.08,.12]],
 'QA & Automation Engineer':[[.14,.18,.25,.16,.13,.14],[.15,.18,.27,.17,.09,.14],[.16,.19,.28,.17,.07,.13]]
};
const hours={
 'Software Developer (SDE)':[5,4,5,4,3,4],
 'Full-Stack Web Developer':[4,4,5,5,3,4],
 'Data & Analytics Engineer':[4,4,5,4,3,4],
 'QA & Automation Engineer':[4,4,5,4,3,4]
};
export const benchmarks=Object.fromEntries(roles.flatMap((role,ri)=>tiers.map((tier,ti)=>[`${role}|${tier}`,skills.map((skill,i)=>({skillId:skill.id,target:targets[role][ti][i],weight:weights[role][ti][i],hoursPerPoint:hours[role][i]}))])));
export function getBenchmark(role,tier){return benchmarks[`${role}|${tier}`]||null;}
export const presets=[
 {id:'sde-drive',name:'Final-Year SDE — 6 Weeks to Product Drive',role:roles[0],tier:tiers[1],weeklyHours:15,weeks:6,ratings:{dsa:4,core_cs:5,dev_stack:5,projects_git:6,aptitude_comm:6,mock_interview:3}},
 {id:'fullstack-intern',name:'Full-Stack Intern Prep — 10 Weeks',role:roles[1],tier:tiers[0],weeklyHours:12,weeks:10,ratings:{dsa:4,core_cs:4,dev_stack:5,projects_git:4,aptitude_comm:6,mock_interview:3}},
 {id:'data-sprint',name:'Data Analyst Sprint — 4 Weeks',role:roles[2],tier:tiers[1],weeklyHours:20,weeks:4,ratings:{dsa:4,core_cs:5,dev_stack:4,projects_git:5,aptitude_comm:6,mock_interview:4}}
];
