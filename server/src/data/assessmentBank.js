export const assessmentAreas=[
 {id:'dsa',name:'Data Structures & Algorithms'},
 {id:'core_cs',name:'Core Computer Science'},
 {id:'dev_stack',name:'Development Stack'},
 {id:'projects_git',name:'Projects & GitHub'},
 {id:'aptitude_comm',name:'Aptitude & Communication'},
 {id:'mock_interview',name:'Problem Solving & Interviewing'}
];
const q=(id,skillId,difficulty,text,options,correctIndex,explanation)=>({id,skillId,difficulty,text,options,correctIndex,explanation});
export const questionBank=[
 q('dsa-1','dsa','easy','What is the average lookup time for a key in a well-distributed hash table?',['O(1)','O(log n)','O(n)','O(n log n)'],0,'Hash tables provide expected constant-time lookup when collisions remain controlled.'),
 q('dsa-2','dsa','medium','Which structure is typically used to find the shortest path in an unweighted graph?',['Stack','Queue with BFS','Min heap with Dijkstra','Union-find'],1,'BFS explores vertices by distance in an unweighted graph.'),
 q('dsa-3','dsa','medium','What is the time complexity of merge sort in the worst case?',['O(n)','O(n log n)','O(log n)','O(n²)'],1,'Merge sort divides the input into log n levels and processes n items per level.'),
 q('core-1','core_cs','easy','Which ACID property ensures a transaction is all-or-nothing?',['Consistency','Isolation','Atomicity','Durability'],2,'Atomicity means every operation in a transaction succeeds together or is rolled back.'),
 q('core-2','core_cs','medium','What does a process context switch require the OS to do?',['Compile the process','Save and restore execution state','Flush the entire disk','Rebuild the page table every time'],1,'The scheduler saves the outgoing process state and restores the incoming one.'),
 q('core-3','core_cs','medium','Which transport protocol provides ordered, reliable byte delivery?',['UDP','IP','TCP','ARP'],2,'TCP provides reliable, ordered delivery with retransmission and sequencing.'),
 q('dev-1','dev_stack','easy','In React, what is the purpose of a key when rendering a list?',['Encrypt each element','Help reconcile items between renders','Style the element','Trigger a network request'],1,'Stable keys help React identify inserted, removed and reordered list items.'),
 q('dev-2','dev_stack','medium','In Express, which middleware signature can handle errors?',['(req,res)','(req,res,next)','(err,req,res,next)','(res,req,err)'],2,'Error middleware uses four parameters: error, request, response and next.'),
 q('dev-3','dev_stack','medium','What does a MongoDB single-field index primarily improve?',['Write durability only','Queries filtering or sorting on that field','Schema enforcement','Document size'],1,'An index can reduce documents scanned for matching filters and supported sorts.'),
 q('projects-1','projects_git','easy','Which README detail most helps another developer run a project?',['A list of favorite tools','Setup steps and required environment variables','A long personal biography','A screenshot only'],1,'Reproducible setup instructions and configuration requirements make a project usable.'),
 q('projects-2','projects_git','medium','Which Git command creates a local branch and switches to it?',['git merge -b feature','git switch -c feature','git fetch feature','git commit -b feature'],1,'git switch -c creates the branch and checks it out.'),
 q('projects-3','projects_git','medium','A strong project bullet on a resume should primarily describe:',['Every file in the repository','A problem, your contribution and a measurable outcome','Only the framework name','A list of course topics'],1,'Clear impact bullets connect the problem, contribution and outcome without overstating results.'),
 q('apt-1','aptitude_comm','easy','A task takes 6 hours at a constant pace. How long would it take at twice the pace?',['2 hours','3 hours','6 hours','12 hours'],1,'Doubling the rate halves the time: 6 divided by 2 is 3 hours.'),
 q('apt-2','aptitude_comm','medium','What is the clearest opening when explaining a technical decision?',['Start with unrelated implementation details','State the goal and the constraint you optimized for','List every alternative without a conclusion','Use unexplained acronyms'],1,'A clear explanation starts with the goal and constraints, then supports the decision.'),
 q('apt-3','aptitude_comm','medium','If 40% of 250 applicants pass a stage, how many pass?',['80','90','100','125'],2,'40% of 250 is 0.4 × 250 = 100.'),
 q('interview-1','mock_interview','easy','When you do not know an interview answer, the strongest next step is to:',['Guess confidently','Explain what you know and reason through a path','Change the subject','Stop speaking'],1,'Transparent reasoning and clarifying assumptions let an interviewer assess your approach.'),
 q('interview-2','mock_interview','medium','Before coding a solution, what is most useful to clarify?',['Only the programming language version','Input constraints, edge cases and expected behavior',"The interviewer's favorite editor",'Whether you can skip testing'],1,'Constraints and expected behavior shape the algorithm and expose edge cases.'),
 q('interview-3','mock_interview','medium','After proposing an algorithm, which step best validates it?',['Walk through an example and analyze complexity','Immediately add more features','Assume it works','Discuss unrelated technologies'],0,'A trace and complexity analysis help validate correctness and tradeoffs.')
];
