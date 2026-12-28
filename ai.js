// AI companies: id, name, colour of the strip, text colour on it, colour for text on the page, pay in the US a year, what the pay is
// Photo: put p/ai-<id>.webp in the p folder and add the id to AIPIC. The strip shows it by itself.
const AIPIC=['google','anthropic','openai','microsoft','nvidia'];
const AICO=[
['google','Google','#0031A8','#fff','#0031A8','$200,000','A new engineer at Google makes about'],
['anthropic','Anthropic','#930127','#fff','#930127','$870,000','A typical engineer at Anthropic makes about'],
['openai','OpenAI','#062F1F','#fff','#075034','$249,000','A new engineer at OpenAI makes about'],
['microsoft','Microsoft','#04163E','#fff','#0B3A8F','$161,000','A new engineer at Microsoft makes about'],
['nvidia','NVIDIA','#1F2024','#fff','#3E6A00','$186,000','A new engineer at NVIDIA makes about']];
const AISTEP=['Start here','Build things','Work like them','Get in'];
// company | step 1-4 | kind | title | what you get | link
const AIRAW=`
google|1|Course|Introduction to generative AI|About 5 hours. Google gives you a free badge.|https://www.skills.google/paths/118
google|1|Course|Machine Learning Crash Course|12 modules with videos and tasks. How machines really learn.|https://developers.google.com/machine-learning/crash-course
google|1|Course|Google's Python Class|The class Google opened to everyone, with code tasks.|https://developers.google.com/edu/python
google|2|Course|5 days of AI agents|With Kaggle. Lessons, papers and code.|https://www.kaggle.com/learn-guide/5-day-agents
google|2|Course|Generative AI for developers|12 parts. The lessons are open, some labs need credits.|https://www.skills.google/paths/183
google|2|Course|Machine learning engineer courses|From your first model to a real product.|https://cloud.google.com/learn/training/machinelearning-ai
google|2|Code|Gemini cookbook|Ready examples. Copy one and change it.|https://github.com/google-gemini/cookbook
google|3|Book|Software Engineering at Google|A whole book by Google engineers, free to read online.|https://abseil.io/resources/swe-book
google|3|Guide|How Google reviews code|The rules every change goes through.|https://google.github.io/eng-practices/
google|3|Guide|43 rules of machine learning|What Google learned from its own mistakes.|https://developers.google.com/machine-learning/guides/rules-of-ml
google|3|Guide|Google code style|How they write Python, Java, C++ and more.|https://google.github.io/styleguide/
google|3|Book|How Google keeps sites alive|The famous SRE books, free online.|https://sre.google/books/
google|4|Guide|Tech Dev Guide|Tasks picked by Google engineers, from first code to interview.|https://techdevguide.withgoogle.com/
google|4|Guide|How Google hires|Every step of the interview, explained by Google.|https://www.google.com/about/careers/applications/how-we-hire/
google|4|Jobs|Open jobs at Google|See what they ask for, then learn that.|https://www.google.com/about/careers/applications/jobs/results/
anthropic|1|Course|Claude 101|2.5 hours, badge. Use Claude for everyday work.|https://academy.claude.com/courses/claude-101
anthropic|1|Course|AI Fluency|4 hours, badge. How to think and work with AI.|https://academy.claude.com/courses/ai-fluency-framework-foundations
anthropic|1|Course|What AI can and cannot do|3.5 hours, badge.|https://academy.claude.com/courses/ai-capabilities-and-limitations
anthropic|1|Course|Claude Code 101|1.5 hours, badge. Build software by asking.|https://academy.claude.com/courses/claude-code-101
anthropic|2|Course|Building with the Claude API|9 hours, badge. The big one: tools, search, agents.|https://academy.claude.com/courses/building-with-the-claude-api
anthropic|2|Course|Claude Code in action|1 hour, badge. Long jobs with little help from you.|https://academy.claude.com/courses/claude-code-in-action
anthropic|2|Course|Introduction to MCP|1 hour, badge. Connect AI to any app.|https://academy.claude.com/courses/introduction-to-model-context-protocol
anthropic|2|Code|Prompt engineering tutorial|Learn to write prompts by doing tasks.|https://github.com/anthropics/prompt-eng-interactive-tutorial
anthropic|3|Course|Tool use|1.5 hours, badge. Make AI press the right buttons.|https://academy.claude.com/courses/tool-use-with-the-messages-api
anthropic|3|Course|Introduction to evals|1 hour, badge. Prove that your AI works.|https://academy.claude.com/courses/introduction-to-evals
anthropic|3|Course|Subagents|45 minutes. Many helpers, one task.|https://academy.claude.com/courses/introduction-to-subagents
anthropic|3|Course|Agent skills|1 hour. Teach Claude your own rules.|https://academy.claude.com/courses/introduction-to-agent-skills
anthropic|3|Course|MCP, advanced|1.5 hours, badge.|https://academy.claude.com/courses/model-context-protocol-advanced-topics
anthropic|4|Course|The AI-native playbook|1.5 hours. AI in every step of making software.|https://academy.claude.com/courses/ai-native-sdlc-playbook
anthropic|4|Code|Claude cookbooks|Working examples to build your own project from.|https://github.com/anthropics/claude-cookbooks
anthropic|4|Jobs|Open jobs at Anthropic|See what they ask for, then learn that.|https://www.anthropic.com/careers
openai|1|Course|AI Foundations|About 1 hour, badge. Start with this one.|https://academy.openai.com/public/courses/ai-foundations-dnq5w
openai|1|Course|Applied AI Foundations|1.5 hours, badge. Turn a boring task into a system.|https://academy.openai.com/pages/courses
openai|1|Course|Agents and Workflows|1.5 hours, badge. Give whole tasks to AI.|https://academy.openai.com/pages/courses
openai|2|Course|Get Started with Codex|80 minutes, badge. Code with an AI partner.|https://academy.openai.com/pages/courses
openai|2|Course|Scope AI Solutions|30 minutes, badge. Find an idea worth building.|https://academy.openai.com/pages/courses
openai|2|Course|Build with RAG|100 minutes, badge. AI that answers from your files.|https://academy.openai.com/pages/courses
openai|2|Course|Design and Build Agentic Systems|110 minutes, badge.|https://academy.openai.com/pages/courses
openai|3|Course|Evaluate AI Applications|70 minutes, badge. Find where it fails.|https://academy.openai.com/pages/courses
openai|3|Course|Optimize AI Performance|30 minutes, badge. Faster and cheaper.|https://academy.openai.com/pages/courses
openai|3|Course|Extend Codex Workflows|90 minutes, badge. For a whole team.|https://academy.openai.com/pages/courses
openai|3|Course|Scale Codex|100 minutes, badge. Many tasks at once.|https://academy.openai.com/pages/courses
openai|4|Code|OpenAI Cookbook|Working examples to build your own project from.|https://github.com/openai/openai-cookbook
openai|4|Code|Build Hours|Code from OpenAI's own live lessons.|https://github.com/openai/build-hours
openai|4|Jobs|Open jobs at OpenAI|See what they ask for, then learn that.|https://openai.com/careers/
microsoft|1|Course|AI for Beginners|12 weeks. AI from zero, with tasks.|https://github.com/microsoft/AI-For-Beginners
microsoft|1|Course|Machine Learning for Beginners|12 weeks, 26 lessons, 52 quizzes.|https://github.com/microsoft/ML-For-Beginners
microsoft|1|Course|Generative AI for Beginners|21 lessons. Learn one, build one.|https://github.com/microsoft/generative-ai-for-beginners
microsoft|2|Course|AI Agents for Beginners|18 lessons with code and videos.|https://github.com/microsoft/ai-agents-for-beginners
microsoft|2|Course|MCP for Beginners|Connect AI to apps and data.|https://github.com/microsoft/mcp-for-beginners
microsoft|3|Course|AI engineer path|The full free path on Microsoft Learn.|https://learn.microsoft.com/en-us/training/career-paths/ai-engineer
microsoft|3|Badge|Applied Skills|Do a real task in a live lab, get a free badge.|https://learn.microsoft.com/en-us/credentials/applied-skills/
microsoft|4|Jobs|Open jobs at Microsoft|See what they ask for, then learn that.|https://careers.microsoft.com/
nvidia|1|Course|Agentic AI Explained|1 hour of video, no code.|https://learn.nvidia.com/courses/course-detail?course_id=course-v1:DLI+S-FX-39+V1
nvidia|1|Course|Beginner's guide to robots|1 hour. How a robot moves by itself.|https://learn.nvidia.com/courses/course-detail?course_id=course-v1:DLI+S-OV-35+V1
nvidia|2|Course|Build 3D worlds with OpenUSD|2 hours, for beginners.|https://learn.nvidia.com/courses/course-detail?course_id=course-v1:DLI+S-OV-15+V1
nvidia|2|Course|Developing with Omniverse|2 hours. Make your own 3D tool.|https://learn.nvidia.com/courses/course-detail?course_id=course-v1:DLI+S-OV-11+V1
nvidia|3|Course|Securing AI agents|4 hours, certificate. Stop agents from doing harm.|https://learn.nvidia.com/courses/course-detail?course_id=course-v1:DLI+S-FX-43+V1
nvidia|3|Course|Test robots before they exist|2 hours. Simulation with Isaac Sim and ROS.|https://learn.nvidia.com/courses/course-detail?course_id=course-v1:DLI+S-OV-39+V1
nvidia|3|Code|Generative AI examples|Real projects from NVIDIA engineers.|https://github.com/NVIDIA/GenerativeAIExamples
nvidia|4|Course|All free NVIDIA courses|The full list. It changes often.|https://www.nvidia.com/en-us/training/find-training/?Free+Courses=Free
nvidia|4|Jobs|Open jobs at NVIDIA|See what they ask for, then learn that.|https://www.nvidia.com/en-us/about-nvidia/careers/`;
// the open library: company | kind | title | what it is | link
const AILIB=`
google|Book|How to Scale Your Model|DeepMind engineers explain how giant models run.|https://jax-ml.github.io/scaling-book/
google|Book|Building Secure and Reliable Systems|How Google builds things that do not break.|https://google.github.io/building-secure-and-reliable-systems/raw/toc.html
google|Book|Prompt engineering|A 69-page paper. The one everybody quotes.|https://www.kaggle.com/whitepaper-prompt-engineering
google|Book|Introduction to agents|What an agent is, step by step.|https://www.kaggle.com/whitepaper-introduction-to-agents
google|Book|Agents Companion|How to test and run agents.|https://www.kaggle.com/whitepaper-agent-companion
google|Book|Deep Learning Tuning Playbook|How to get the best from a model.|https://github.com/google-research/tuning_playbook
google|Book|People + AI Guidebook|How to design AI that people trust.|https://pair.withgoogle.com/guidebook/
google|Docs|Gemini API|Start here to build with Gemini.|https://ai.google.dev/gemini-api/docs
google|Docs|How to write prompts for Gemini|The official rules with examples.|https://ai.google.dev/gemini-api/docs/prompting-strategies
google|Docs|Gemini agents|Make an agent with tools.|https://ai.google.dev/gemini-api/docs/agents
google|Docs|TensorFlow tutorials|Train your first models in the browser.|https://www.tensorflow.org/tutorials
google|Docs|Google Codelabs|Hundreds of small guided projects.|https://codelabs.developers.google.com/
google|Code|Gemini CLI|The AI helper for your terminal.|https://github.com/google-gemini/gemini-cli
google|Code|Agent Development Kit|Google's own kit for agents.|https://github.com/google/adk-python
google|Code|A2A|How agents talk to each other.|https://github.com/a2aproject/A2A
google|Code|Gemma|Open models you can run at home.|https://github.com/google-deepmind/gemma
google|Code|Gemma cookbook|Ready examples for Gemma.|https://github.com/google-gemma/cookbook
google|Code|Google Cloud AI examples|Notebooks for real products.|https://github.com/GoogleCloudPlatform/generative-ai
google|Code|JAX|What Google trains models with.|https://github.com/jax-ml/jax
google|Code|AlphaFold|The AI that solved protein shapes.|https://github.com/google-deepmind/alphafold
google|Code|Google Research code|Code behind the papers.|https://github.com/google-research/google-research
google|Research|Attention Is All You Need|The paper that started ChatGPT, Claude and Gemini.|https://arxiv.org/abs/1706.03762
google|Research|Google Research papers|Everything they publish.|https://research.google/pubs/
google|Research|Google DeepMind research|New work from the lab.|https://deepmind.google/research/
google|Video|Google for Developers|Lessons and talks.|https://www.youtube.com/@GoogleDevelopers
google|Video|Google DeepMind|How the lab thinks.|https://www.youtube.com/@googledeepmind
anthropic|Course|Claude Platform 101|1.5 hours, badge. Put Claude into your app.|https://academy.claude.com/courses/claude-platform-101
anthropic|Course|Claude Cowork|2.5 hours, badge. Give Claude long tasks.|https://academy.claude.com/courses/introduction-to-claude-cowork
anthropic|Course|AI Fluency for builders|3 hours, badge. From a problem to a product.|https://academy.claude.com/courses/ai-fluency-for-builders
anthropic|Course|AI Fluency for students|3 hours, badge.|https://academy.claude.com/courses/ai-fluency-for-students
anthropic|Course|AI Fluency for creative work|5 hours, badge.|https://academy.claude.com/courses/ai-fluency-for-creative-work
anthropic|Course|AI Fluency for small business|3.5 hours, badge.|https://academy.claude.com/courses/ai-fluency-for-small-businesses
anthropic|Course|Claude with Amazon Bedrock|8 hours, badge.|https://academy.claude.com/courses/claude-with-amazon-bedrock
anthropic|Course|Claude on Google Cloud|8.5 hours, badge.|https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai
anthropic|Course|Human and agent teams|45 minutes, badge.|https://academy.claude.com/courses/building-effective-human-agent-teams
anthropic|Book|Building Effective AI Agents|A free PDF book with ready plans.|https://resources.anthropic.com/hubfs/Building%20Effective%20AI%20Agents-%20Architecture%20Patterns%20and%20Implementation%20Frameworks.pdf
anthropic|Book|Building effective agents|The short article everyone starts with.|https://www.anthropic.com/engineering/building-effective-agents
anthropic|Book|Context engineering|What to show the AI and what to hide.|https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
anthropic|Book|Writing tools for agents|Tools that an AI does not break.|https://www.anthropic.com/engineering/writing-tools-for-agents
anthropic|Book|How they built a team of agents|Inside their research system.|https://www.anthropic.com/engineering/built-multi-agent-research-system
anthropic|Book|Claude Code best practices|How they use it themselves.|https://www.anthropic.com/engineering/claude-code-best-practices
anthropic|Docs|Claude Platform|All documentation for builders.|https://platform.claude.com/docs/en/home
anthropic|Docs|How to write prompts for Claude|The official guide.|https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
anthropic|Docs|Claude Code|From install to teams.|https://code.claude.com/docs
anthropic|Docs|Model Context Protocol|Connect AI to any app.|https://modelcontextprotocol.io/
anthropic|Code|Claude Code|The coding agent.|https://github.com/anthropics/claude-code
anthropic|Code|Agent skills|Ready skills to copy.|https://github.com/anthropics/skills
anthropic|Code|Quickstarts|Small apps to start from.|https://github.com/anthropics/claude-quickstarts
anthropic|Code|Claude Agent SDK|Build your own agent in Python.|https://github.com/anthropics/claude-agent-sdk-python
anthropic|Code|MCP servers|Ready connections to apps.|https://github.com/modelcontextprotocol/servers
anthropic|Code|Course notebooks|Five lessons you run yourself.|https://github.com/anthropics/courses
anthropic|Research|Anthropic research|All papers in one place.|https://www.anthropic.com/research
anthropic|Research|Transformer Circuits|They look inside the AI's mind.|https://transformer-circuits.pub/
anthropic|Research|Claude's constitution|The rules that Claude grows up with.|https://www.anthropic.com/constitution
anthropic|Video|Anthropic|Talks from the people who build it.|https://www.youtube.com/@anthropic-ai
openai|Course|AI Leadership|3 hours, badge. Plan AI for a company.|https://academy.openai.com/pages/courses
openai|Course|AI for College Students|45 minutes, badge.|https://academy.openai.com/pages/courses
openai|Course|AI for Educators|45 minutes, badge.|https://academy.openai.com/pages/courses
openai|Book|A practical guide to building agents|34 pages, free PDF.|https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf
openai|Book|AI in the Enterprise|Lessons from seven big companies.|https://cdn.openai.com/business-guides-and-resources/ai-in-the-enterprise.pdf
openai|Book|Finding AI use cases|Where AI really helps at work.|https://cdn.openai.com/business-guides-and-resources/identifying-and-scaling-ai-use-cases.pdf
openai|Book|Spinning Up in Deep RL|How to learn reinforcement learning.|https://spinningup.openai.com/
openai|Docs|OpenAI API|All documentation for builders.|https://platform.openai.com/docs
openai|Docs|Prompt engineering|The official guide.|https://platform.openai.com/docs/guides/prompt-engineering
openai|Docs|Codex|Set up the coding agent.|https://developers.openai.com/codex
openai|Docs|Model Spec|How ChatGPT should behave.|https://model-spec.openai.com/
openai|Code|Agents SDK|Build your own agent in Python.|https://github.com/openai/openai-agents-python
openai|Code|Codex|The coding agent, open code.|https://github.com/openai/codex
openai|Code|gpt-oss|Open models you can run yourself.|https://github.com/openai/gpt-oss
openai|Code|Whisper|Turns speech into text.|https://github.com/openai/whisper
openai|Code|Evals|Test how good an AI is.|https://github.com/openai/evals
openai|Code|CLIP|How AI connects words and pictures.|https://github.com/openai/CLIP
openai|Code|tiktoken|See how AI cuts text into tokens.|https://github.com/openai/tiktoken
openai|Research|OpenAI research|Papers and reports.|https://openai.com/research/
openai|Video|OpenAI|Launches and lessons.|https://www.youtube.com/@OpenAI
microsoft|Course|Data Science for Beginners|10 weeks, 20 lessons.|https://github.com/microsoft/Data-Science-For-Beginners
microsoft|Course|Web Dev for Beginners|Build sites from zero.|https://github.com/microsoft/Web-Dev-For-Beginners
microsoft|Course|Edge AI for Beginners|AI that runs on small devices.|https://github.com/microsoft/edgeai-for-beginners
microsoft|Course|IoT for Beginners|Make smart devices.|https://github.com/microsoft/IoT-For-Beginners
microsoft|Book|Pattern Recognition and Machine Learning|The 700-page classic, free from Microsoft.|https://www.microsoft.com/en-us/research/publication/pattern-recognition-machine-learning/
microsoft|Book|Engineering playbook|How Microsoft teams write code.|https://microsoft.github.io/code-with-engineering-playbook/
microsoft|Book|Phi cookbook|Small models, big results.|https://github.com/microsoft/PhiCookBook
microsoft|Docs|Microsoft Learn|All lessons and documentation.|https://learn.microsoft.com/en-us/training/
microsoft|Docs|Microsoft Foundry|Build and run AI apps.|https://learn.microsoft.com/en-us/azure/ai-foundry/
microsoft|Docs|AI architecture|Plans of real AI systems.|https://learn.microsoft.com/en-us/azure/architecture/ai-ml/
microsoft|Docs|Agent Framework|How to build agents.|https://learn.microsoft.com/en-us/agent-framework/
microsoft|Code|Agent Framework|Their main kit for agents.|https://github.com/microsoft/agent-framework
microsoft|Code|AutoGen|Agents that work together.|https://github.com/microsoft/autogen
microsoft|Code|GraphRAG|AI that understands big documents.|https://github.com/microsoft/graphrag
microsoft|Code|MarkItDown|Turns any file into clean text.|https://github.com/microsoft/markitdown
microsoft|Code|BitNet|Large models on a normal computer.|https://github.com/microsoft/BitNet
microsoft|Code|LightGBM|Wins many data competitions.|https://github.com/microsoft/LightGBM
microsoft|Code|ONNX Runtime|Makes models run faster.|https://github.com/microsoft/onnxruntime
microsoft|Code|Recommenders|How sites guess what you like.|https://github.com/recommenders-team/recommenders
microsoft|Research|Microsoft Research|Papers, talks and tools.|https://www.microsoft.com/en-us/research/
microsoft|Video|Microsoft Developer|Full lesson series.|https://www.youtube.com/@MicrosoftDeveloper
microsoft|Video|Microsoft Research|Talks by scientists.|https://www.youtube.com/@MicrosoftResearch
nvidia|Book|GPU Gems|816 pages about graphics, free online.|https://www.nvidia.com/en-us/drivers/gpu-gems-home/
nvidia|Book|GPU Gems 3|Physics, light and fast maths on a GPU.|https://developer.nvidia.com/gpugems/gpugems3/foreword
nvidia|Book|CUDA Programming Guide|The main book about GPU code, free PDF.|https://docs.nvidia.com/cuda/cuda-programming-guide/pdf/cuda-programming-guide.pdf
nvidia|Docs|CUDA|All documentation and samples.|https://docs.nvidia.com/cuda/
nvidia|Docs|NVIDIA documentation|Everything in one place.|https://docs.nvidia.com/
nvidia|Docs|Deep learning docs|Train and run models faster.|https://docs.nvidia.com/deeplearning/
nvidia|Docs|Isaac Sim|A virtual world for robots.|https://docs.isaacsim.omniverse.nvidia.com/
nvidia|Code|Accelerated Computing Hub|Free notebooks to learn GPU code.|https://github.com/NVIDIA/accelerated-computing-hub
nvidia|Code|CUDA samples|Small programs to learn from.|https://github.com/NVIDIA/cuda-samples
nvidia|Code|Isaac Lab|Train a robot in simulation.|https://github.com/isaac-sim/IsaacLab
nvidia|Code|Isaac GR00T|An open brain for humanoid robots.|https://github.com/NVIDIA/Isaac-GR00T
nvidia|Code|NeMo|Build and train AI models.|https://github.com/NVIDIA-NeMo/NeMo
nvidia|Code|Guardrails|Keep a chatbot safe.|https://github.com/NVIDIA-NeMo/Guardrails
nvidia|Code|Megatron-LM|How giant models are trained.|https://github.com/NVIDIA/Megatron-LM
nvidia|Code|TensorRT-LLM|Make a model answer faster.|https://github.com/NVIDIA/TensorRT-LLM
nvidia|Code|RAG blueprint|AI that answers from your files.|https://github.com/NVIDIA-AI-Blueprints/rag
nvidia|Code|Warp|Fast physics in Python.|https://github.com/NVIDIA/warp
nvidia|Code|PhysicsNeMo|AI for real physics.|https://github.com/NVIDIA/physicsnemo
nvidia|Code|Cosmos|AI that imagines the real world.|https://github.com/NVIDIA/cosmos
nvidia|Code|cuDF|Big tables, many times faster.|https://github.com/rapidsai/cudf
nvidia|Research|NVIDIA Research|Papers and demos.|https://research.nvidia.com/
nvidia|Research|Technical blog|Engineers explain their work.|https://developer.nvidia.com/blog/
nvidia|Video|NVIDIA Developer|Lessons and talks.|https://www.youtube.com/@NVIDIADeveloper`.trim().split('\n').map(l=>{const[c,k,t,d,h]=l.split('|');return{c,k,t,d,h}});
const AIC=AIRAW.trim().split('\n').map((l,i)=>{const[c,s,k,t,d,h]=l.split('|');return{i,c,s:+s,k,t,d,h,key:'ai:'+c+':'+t}});
(()=>{
const q=s=>document.querySelector(s),box=q('#aiv'),un=q('#unv'),UF=q('footer .c').textContent,AF='You get the knowledge, not a job offer and not a diploma. This is an independent site and none of these companies runs it. Courses open on the official pages of the companies. Badges show that you finished a course, they are not a degree. Some need a free account, and some labs or AI use can cost money. Pay is before tax, in the US, with shares and bonus, reported by engineers on Levels.fyi in 2026. For Anthropic it is the middle of all engineers, for the others a first job. We chose the order.';
let cur=S.co&&AICO.some(a=>a[0]==S.co)?S.co:'google';
const L=()=>AIC.filter(c=>c.c==cur),co=()=>AICO.find(a=>a[0]==cur);
box.innerHTML=`<div class="ahd" id="hh"><canvas id="lx" aria-hidden="true"></canvas><div class="top"><h1 id="ah"></h1><p id="ap"></p></div><div class="as" id="as" role="tablist" aria-label="Company">${AICO.map(a=>`<button role="tab" data-co="${a[0]}" style="--k:${a[2]};--t:${a[3]}"${AIPIC.includes(a[0])?' class="pc"':''}><span class="ai">${AIPIC.includes(a[0])?`<img src="${window.AIP?AIP[a[0]]:`p/ai-${a[0]}.webp`}" alt="">`:''}<b>${a[1]}</b><small>${a[5]}<em> a year</em></small></span></button>`).join('')}</div></div><section class="ab"><div class="c" id="ad" role="tabpanel"></div></section><section class="lb2"><div class="c"><div class="hd"><h2 id="lh"></h2><p>Books, documentation, code, research and video. All of it is open.</p></div><div class="fb"><input id="aq" type="search" placeholder="Search all 5 companies: agents, robots, prompts" aria-label="Search all 5 companies"></div><div class="fk" id="af" role="group" aria-label="Type"></div><ul class="gl" id="al"></ul></div></section><div class="np"><div class="c on"><div><h2>Do not learn it alone</h2><p>Give this path to any AI. It becomes your teacher, checks your work and asks you interview questions.</p></div><button class="b" id="at">Copy for my AI teacher</button></div></div>`;
let rain=()=>{},last_=cur;
box.style.setProperty('--lg',`url(${window.LOGOS||'logos.webp'})`);
function head(){const a=co(),n=L().filter(c=>c.k!='Jobs').length+AILIB.filter(c=>c.c==cur).length,w=/^[AEIOU]/.test(a[1])&&a[1]!='NVIDIA'?'an':a[1]=='NVIDIA'?'an':'a';q('#ah').innerHTML=`<span>Train like ${w} <i style="color:${a[4]}">${a[1]} engineer.</i></span>`;q('#ap').innerHTML=`${n} free courses, books, guides and code from ${a[1]} itself. <b>$0.</b>`;box.querySelectorAll('#as button').forEach(b=>{const o=b.dataset.co==cur;b.setAttribute('aria-selected',o);b.tabIndex=o?0:-1})}
// AI Camp stays closed below the first screen until the visitor opens it with a post link
const A=()=>(S.a||0)>1,lock=()=>document.body.classList.toggle('lk',document.body.classList.contains('isai')&&!A());
// what a locked visitor sees below: same cards, but the words are mixed letters under a blur, so there is nothing to read
const mix=s=>s.replace(/[a-z]/g,()=>'aeionrstlcdmu'[Math.random()*13|0]).replace(/[A-Z]/g,()=>'ABCDEGMPRST'[Math.random()*11|0]);
const veil=(a,X)=>`<div class="dc vl" data-go role="button" tabindex="0" aria-label="Locked. Paste a post link to open"><div class="dt"><h3>${a[1]}</h3><p>${X.length} steps inside</p></div><div class="ys" aria-hidden="true">${[1,2,3,4].map(s=>`<div><h4>${s}. ${AISTEP[s-1]}</h4><ul>${X.filter(c=>c.s==s).map(c=>`<li class="it"><span class="ck"></span><span class="ln">${mix(c.t)}</span><p>${mix(c.k+'. '+c.d)}</p></li>`).join('')}</ul></div>`).join('')}</div><div class="vk"><div><span class="vi"><svg viewBox="0 0 24 24" width="38" aria-hidden="true"><rect x="4.500" y="10.500" width="15" height="10.500" rx="3" fill="currentColor"/><path d="M8 10.500V7.500a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/></svg></span><b>${ALL.filter(c=>c.c==a[0]&&c.k!='Jobs').length} free links are locked</b><p>Paste one post link to open all 5 companies.</p><span class="vb">Unlock</span></div></div></div>`;
function body(){const a=co(),X=L();let n=0;q('#ad').style.setProperty('--k',a[4]);q('#ad').innerHTML=`<div class="py"><div class="p1"><span class="lt" style="--i:${AICO.indexOf(a)}"></span><p>They pay</p><strong aria-label="${a[5]}"><span id="aipay" aria-hidden="true">${a[5]}</span></strong><small>a year, ${a[0]=='anthropic'?'typical':'new'}<br>engineer in the US</small></div><div class="p2"><i style="background:${a[2]}"></i><p>You pay</p><strong>$0</strong><button class="go" data-go>Start step 1<svg width="18" height="13" viewBox="0 0 20 14" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 7h16M12.500 1.500L18 7l-5.500 5.500"/></svg></button></div></div>${A()?`<div class="dc"><div class="dt"><h3>${a[1]}</h3><p><span id="an">${X.filter(c=>S.d[c.key]).length} of ${X.length}</span> done</p></div><div class="ys">${[1,2,3,4].map(s=>`<div><h4>${s}. ${AISTEP[s-1]}</h4><ul>${X.filter(c=>c.s==s).map(c=>`<li class="it${S.d[c.key]?' dn':''}" style="--n:${n++}"><button class="ck" data-ak="${c.i}" aria-pressed="${!!S.d[c.key]}" aria-label="Done: ${c.t}">${CK}</button><button class="ln" data-ao="${c.i}">${c.t}</button><p>${c.k}. ${c.d}</p></li>`).join('')}</ul></div>`).join('')}</div></div>`:veil(a,X)}`}
const ALL=[...AIC.filter(c=>c.k!='Jobs').map(c=>({...c,k:{Guide:'Book',Badge:'Course'}[c.k]||c.k})),...AILIB];ALL.forEach((c,i)=>c.n=i);const KS=[['','Everything'],['Course','Courses'],['Book','Books and guides'],['Docs','Documentation'],['Code','Code'],['Research','Research'],['Video','Video']];let ty='';
function lib(){if(!A()){q('#al').innerHTML='';return}const w=q('#aq').value.trim().toLowerCase(),nm=c=>AICO.find(a=>a[0]==c.c),B=ALL.filter(c=>w?w.split(/\s+/).every(z=>(c.t+' '+c.d+' '+nm(c)[1]+' '+c.k).toLowerCase().includes(z)):c.c==cur),X=B.filter(c=>!ty||c.k==ty);X.sort((a,b)=>KS.findIndex(k=>k[0]==a.k)-KS.findIndex(k=>k[0]==b.k));
 q('#lh').textContent=w?'Found in all 5 companies':'Everything open at '+co()[1];q('#af').innerHTML=KS.map(k=>[...k,k[0]?B.filter(c=>c.k==k[0]).length:B.length]).filter(k=>k[2]||k[0]==ty).map(k=>`<button data-at="${k[0]}" aria-pressed="${k[0]==ty}">${k[1]} ${k[2]}</button>`).join('');
 q('#al').innerHTML=X.map(c=>`<li><button data-al="${c.n}" style="--k:${nm(c)[4]}"><b>${c.t}</b><span class="ar" aria-hidden="true">&#8599;</span><small><em>${w?nm(c)[1]+'. ':''}${c.k}</em>. ${c.d}</small></button></li>`).join('')||'<li><button disabled><b>Nothing with this word yet</b><small>Try a shorter one.</small></button></li>'}
let ct=0;const count=()=>{const n=q('#aipay'),v=+co()[5].replace(/\D/g,''),t0=performance.now(),k=++ct;if(RM)return;const f=t=>{if(k!=ct||!n.isConnected)return;const u=Math.min(1,Math.max(0,(t-t0)/1100)),e=1-Math.pow(1-u,4);n.textContent='$'+(u<1?Math.round(v*e/1000)*1000:v).toLocaleString('en-US');if(u<1)requestAnimationFrame(f)};f(t0)};
const pick=(id,f)=>{cur=id;S.co=id;save();if(id!=last_){last_=id;rain(AICO.findIndex(a=>a[0]==id))}ty='';q('#aq').value='';head();body();count();lib();if(f)q(`[data-co=${id}]`).focus()};
const teach=()=>{const a=co();return`Be my teacher. I want to learn to work like an engineer at ${a[1]}. I use the free courses that ${a[1]} opened.

MY PATH
${[1,2,3,4].map(s=>`${s}. ${AISTEP[s-1]}\n`+L().filter(c=>c.s==s).map(c=>`- [${S.d[c.key]?'done':'to do'}] ${c.t} (${c.k.toLowerCase()}): ${c.h}`).join('\n')).join('\n')}

MORE FROM ${a[1].toUpperCase()} (use when I need it)
${AILIB.filter(c=>c.c==cur&&(c.k=='Book'||c.k=='Docs')).map(c=>`- ${c.t}: ${c.h}`).join('\n')}

HOW TO TEACH ME
1. Ask what I know, how many hours a week I have and what job I want. Then ask 5 short questions to find my level.
2. Tell me where to start and make a plan for 2 weeks with small daily steps.
3. After each lesson ask me 5 questions. Do not give the answer until I try.
4. Every week give me one small project for my portfolio and review my code like a senior engineer.
5. When I reach the last step, run a practice interview and be honest about my weak parts.
6. If you have not seen a page, say so and ask me to paste it. Check current official pages, courses change.

Start with step 1.`};
box.addEventListener('click',async e=>{const c=e.target.closest('[data-co]'),o=e.target.closest('[data-ao]'),k=e.target.closest('[data-ak]');if(c)return pick(c.dataset.co);const t=e.target.closest('[data-at]'),z=e.target.closest('[data-al]');if(t){ty=t.dataset.at;lib();q(`[data-at="${ty}"]`).focus();return}if(e.target.closest('[data-go]')){const go=()=>q('.dt').scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});return ok()?go():gate(go)}if(z)return ok()?window.open(ALL[z.dataset.al].h,'_blank','noopener'):gate();
 if(o){const h=AIC[o.dataset.ao].h;return ok()?window.open(h,'_blank','noopener'):gate()}
 if(k){if(!ok())return gate();const x=AIC[k.dataset.ak];if(S.d[x.key])delete S.d[x.key];else S.d[x.key]=1;save();const y=!!S.d[x.key];k.setAttribute('aria-pressed',y);k.closest('.it').classList.toggle('dn',y);q('#an').textContent=L().filter(z=>S.d[z.key]).length+' of '+L().length}
 if(e.target.id=='at'){if(!ok())return gate();let y=1;try{await navigator.clipboard.writeText(teach())}catch(x){const t=document.createElement('textarea');t.value=teach();box.append(t);t.select();y=document.execCommand('copy');t.remove()}e.target.textContent=y?'Copied. Paste it in any AI chat':'Copy did not work here';setTimeout(()=>e.target.textContent='Copy for my AI teacher',2600)}});
box.addEventListener('keydown',e=>{if((e.key=='Enter'||e.key==' ')&&e.target.matches('.vl')){e.preventDefault();e.target.click()}});
q('#as').addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();const i=AICO.findIndex(a=>a[0]==cur);pick(AICO[(i+d+AICO.length)%AICO.length][0],1)}});
const go=ai=>{try{HOST?history.replaceState(null,'',ai?'/ai-camp':'/'):sessionStorage.setItem('tab',ai?'ai':'')}catch(e){}},at=()=>{if(location.hash=='#ai'||/^\/ai(-camp)?\/?$/.test(location.pathname))return true;try{return !HOST&&sessionStorage.getItem('tab')=='ai'}catch(e){return false}};
const show=(ai,top)=>{document.title=ai&&HOST?'AI Camp, free.uni':'free.uni';box.hidden=!ai;un.hidden=ai;document.body.classList.toggle('isai',ai);lock();q('footer .c').textContent=ai?AF:UF;document.querySelectorAll('.tb [data-v]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.v=='ai')==ai));if(top)scrollTo({top:0,behavior:'instant'});if(!ai)dispatchEvent(new Event('resize'))};
document.querySelectorAll('.tb [data-v]').forEach(b=>b.onclick=()=>{const ai=b.dataset.v=='ai';go(ai);show(ai,1)});
addEventListener('opened',()=>{body();lib();lock()});
addEventListener('hashchange',()=>{if(location.hash=='#ai'){show(true,1);go(true)}});// small logos fall at both sides (on a phone: on top of the pictures)
if(!RM){const cv=q('#lx'),x=cv.getContext('2d'),hh=q('#hh'),im=new Image();im.src=window.LOGOS||'logos.webp';let W=0,H=0,D=1,Z=[],sz=50,cap=5,T=0,last=0,next=.5,n=0,mx=-999,my=-999,px=0,py=0;const A=[],Q=[];
 const fit=()=>{const r=hh.getBoundingClientRect(),s=q('#as').getBoundingClientRect();if(!r.width)return;D=Math.min(2,devicePixelRatio||1);W=r.width;const big=W>760,lean=big?s.height*.079:0;H=big?r.height:s.top-r.top;const g=s.left-r.left;
  if(big&&g-lean>62){const w=Math.min(g-lean-14,190);Z=[[g-lean-14-w,g-lean-10],[W-g+lean+10,W-g+lean+14+w]];Z[1][0]=W-g-lean+14;Z[1][1]=Math.min(W-6,Z[1][0]+w+lean);sz=Math.max(44,Math.min(62,w*.42));cap=w>120?6:4}else if(!big){Z=[[8,W-8]];sz=38;cap=6}else Z=[];
  cv.style.height=H+'px';cv.width=W*D;cv.height=H*D;for(let i=A.length-1;i>=0;i--)if(!Z[A[i].q])A.splice(i,1)};
 addEventListener('resize',fit);new ResizeObserver(fit).observe(hh);
 addEventListener('mousemove',e=>{const b=cv.getBoundingClientRect(),a=e.clientX-b.left,c=e.clientY-b.top;px=a-mx;py=c-my;mx=a;my=c});
 const add=k=>{if(!Z.length)return;const i=n++%Z.length,z=Z[i],s=sz*(.9+Math.random()*.2);A.push({q:i,k,s,r:s*.5,x:z[0]+s*.5+((n*.618034)%1)*Math.max(0,z[1]-z[0]-s),y:-s*(1+Math.random()),vx:(Math.random()-.5)*40,vy:60,a:(Math.random()-.5)*2,w:(Math.random()-.5)*3,o:0});const L=A.filter(p=>p.q==i&&!p.o);if(L.length>cap)L[0].o=.01};
 rain=k=>{for(let i=0;i<Math.max(2,Z.length*2);i++)Q.push(k)};
 const step=h=>{A.forEach(p=>{p.vy+=1250*h;p.x+=p.vx*h;p.y+=p.vy*h;p.a+=p.w*h;if(p.o)p.o+=h*2.6;const d=Math.hypot(p.x-mx,p.y-my);if(d<p.r+14&&d>0){p.vx+=(p.x-mx)/d*50+px*4;p.vy+=(p.y-my)/d*50+py*4;p.w+=px*.05}
   if(p.f){const t=Math.round(p.a/(Math.PI*2))*Math.PI*2;p.w+=(t-p.a)*70*h;p.w*=1-6*h}p.f=0});
  for(let c=0;c<4;c++){for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const a=A[i],b=A[j];if(a.q!=b.q)continue;const dx=b.x-a.x,dy=b.y-a.y,m=a.r+b.r+2,d=Math.hypot(dx,dy);if(d<m&&d>0){const u=dx/d,v=dy/d,o=(m-d)/2*.8;a.x-=u*o;a.y-=v*o;b.x+=u*o;b.y+=v*o;const s=(b.vx-a.vx)*u+(b.vy-a.vy)*v;if(s<0){const f=-s*.56;a.vx-=u*f;a.vy-=v*f;b.vx+=u*f;b.vy+=v*f}a.f=b.f=1}}
   A.forEach(p=>{const L=Z[p.q][0]+p.r,R=Z[p.q][1]-p.r,B=H-p.r-2;if(p.x<L){p.x=L;p.vx=Math.abs(p.vx)*.3}if(p.x>R){p.x=R;p.vx=-Math.abs(p.vx)*.3}if(p.y>B){p.y=B;p.f=1;if(p.vy>0)p.vy*=-.3;p.vx*=.9}})}
  for(let i=A.length-1;i>=0;i--)if(A[i].o>1)A.splice(i,1)};
 const tick=t=>{requestAnimationFrame(tick);const h=Math.min(.034,(t-last)/1000||0);last=t;if(box.hidden||document.hidden||!im.complete||scrollY>H+80)return;if(!W)fit();T+=h;if(T>next){const full=A.filter(p=>!p.o).length>=cap*Z.length;if(Q.length){add(Q.shift());next=T+.12}else{add(n*3%5);next=T+(full?2.6:.3)}}
  step(h/2);step(h/2);px*=.8;py*=.8;x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);A.forEach(p=>{x.save();x.globalAlpha=p.o?Math.max(0,1-p.o):1;x.translate(p.x,p.y);x.rotate(p.a);const s=p.s*1.11*(1-p.o*.4);x.shadowColor='rgba(2,27,74,.28)';x.shadowBlur=12*D;x.shadowOffsetY=5*D;x.drawImage(im,p.k*240,0,240,240,-s/2,-s/2,s,s);x.restore()})};requestAnimationFrame(tick)}
head();body();lib();q('#aq').oninput=()=>{ty='';lib()};if(at()){show(true);go(true)}else show(false);
})();
