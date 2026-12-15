# 02 Manikantan Krishnamurthy Google 亞太區開發者生態系負責人

DevFest Taipei 2026　｜　12 月 13 日　｜　15:42　｜　逐字稿第二輪校訂版

> 依前後文、現有投影片及不同辨識稿比對，疑難片段另做語音辨識。保留原語言及口語，部分句子依語意整理，未逐句核聽。時間碼為約略位置。〔〕為編註，推定內容不宜直接引用。

> 圖號依照片拍攝時間對應，並非換頁時間。圖 0201 拍於錄音前約 14 秒。

**[00:00]**　〈圖 0201〉  
Thank you. Thank you so much. And I think Harry stole a lot of the thunder from my talk. Good job, Harry. Hello, everybody. My name is Mani, and I lead the agent and developer experience programs across Google, across Asia Pacific. And I want to start my talk with a few questions. How many of you have been using any form of AI in your software development work?

**[00:30]**  
Can you raise your hands please? Okay? So now comes the other question. How many of you have not used any form of AI in your software development work the last two months? Any hand? No. That is the most important signal that I want you to take on. Every single software developer around the world is now using AI. Right? And they use it for a variety of tasks. But let's look.

**[01:05]**  
So, let's talk briefly about what all is changing with the advent of AI. We have now gone through almost three different phases with AI. When AI came, let's say three years ago, the first type of interaction software developers were having was, hey, I have this problem, help me pick up this. This is what I want to do, tell me how to do it. Right? So, it was most like, tell me how to do this.

**[01:36]**  
Tell me how to solve this. And then slowly became more like an assistant sitting next to you, writing code, small lines of code I would say. That is the middle phase, roughly one and a half two years ago. And today, when working with AI agents, we are now able to tell the AI, give me this output.

**[02:05]**　〈圖 0202〉  
Build me this website, migrate this database for me, run a full threat analysis for me. We are able to give it the outcome and see the output. And that's a very fundamental difference to all of software development. With this, there are two major changes as well. One is how you are developing. You are no longer looking at every single module of the architecture.

**[02:36]**  
How, let's say, different classes or different functions inside a particular class work. You are looking at a much higher level of abstraction. You are thinking about specifications, technical architecture reviews, etc. and not looking at the minute details. But the second side of it is, what type of experiences can come out of this? What new AI experiences a developer can build has also now evolved.

**[03:06]**  
I will speak a little more about it. Today, individuals... I will ask a question. How many of you did any shopping, e-commerce shopping in the last one week? Anybody? Anybody? Go ahead. Predominantly, you would have done this. You would have said, hey, I want to, let's say, order food. You have a list of restaurants, and then you have a list of food items.

**[03:41]**  
And then you go choose, choose. Let's say you want to buy clothes for Lunar New Year, again you would have done something with this. Do you think two years from now you will do the same thing? Go through lists of items? Or will you just say, hey Gemini, help me pick up gifts for my grandfather for Lunar New Year? What will the flow look like? There are no lists anymore. There are no selections anymore. AI will most likely

**[04:15]**　〈圖 0203〉  
Go through all that and give you all the items and then ask you to review it and then make a purchase. Everything is fundamentally changing. Look at how all these components like Harry spoke to you about MCP servers and how AI systems can talk with each other. This is how new experiences are going to be unlocked. Yesterday or this weekend, Google and Samsung announced the new eyewear. In the eyewear, there are no applications.

**[04:51]**  
There are services which just come up and go. Do the task for you and leave. So if that is the situation, there is no scrolling through apps. Think of the situation. This morning when I came here, I ordered an Uber. I said I am at this hotel. Pick me up. I need this option, etc, etc. I hope Uber tomorrow changes where I can just tell Gemini, hey, help me book a cab.

**[05:23]**  
And Gemini calls Uber, Uber then accepts this in an agentic way and then does the processing and gives back responses to Gemini. This is how end-to-end human interaction with computers is changing. We all need to adapt for it. One of the simple examples you can think is if you use Google Maps today, there is one button on top which is called Ask Maps. Why is that there? Because...

**[05:55]**  
It allows humans to do anything they want with map data. Hey, I want to drive all the way from here, I want to get coffee in between, I want to fill petrol and tell me the best route for all these things. That's a very complex query that humans cannot basically describe with just buttons and clicks. So if you want more complex interactions, more undefined conversations, this is the way to do it. Here is the next big question.

**[06:26]**  
Are you sure you’ve secured your code and systems? We are seeing more security threats every day. Airports, government systems are all being threatened very easily, much more frequently today. Do you know that it is now very common, at least in many parts of the world, for a lot of systems to be threatened easily by university students? Because they are actually prompting their way

**[06:56]**  
doing all types of surfaces and actually thinking of an attack. And these are students without any cyber security knowledge. It's much more easier today to inject prompts to hijack tools than ever before. This is happening to airports. I flew, I’ve been on a plane in the last three days. My number one worry was not about flight delays.

**[07:25]**　〈圖 0204〉  
It’s more about any of these tools getting hijacked and any compromises to happen.

The first suggestion that I tell everybody when they are thinking about security in an agentic world is think of agents as a day one intern. You don't give root password to an intern on day one. Limit their access. Limit the privileges they have.

**[07:56]**  
If they can look at user records, maybe they should not look at billing records. If they can look at billing records, they should not be looking at risks. So keep sandboxed environments for all these setups. Try to protect the access that you are giving them. Realities and economies. Again, Harry touched on this topic a little bit. One of the biggest questions today in the industry is...

**[08:26]**  
How do I ensure I don't burn tokens as I just make everything agentic? What is real sense and what is not? The most easiest way to think about it is measure cost per outcome rather than maybe cost of tokens. I'll give you an example. Again, let's say you're doing something with respect to customer service. Let's say a human customer service executive can speak

**[08:55]**  
With customers, let's say 10 customers in an hour. Then you say this is the cost of one hour’s wages divided by 12 customers and that is the cost for the outcome. How many customer calls can an AI agent handle? That is the way you should think about cost. It is not pure token cost that you should think about because what is AI doing is transforming human workflows.

**[09:26]**　〈圖 0205〉  
That's the best way to think about cost here. Again, Harry spoke about model routing. Use different models for different tasks. Using a very deep frontier model for all tasks is not the most efficient way today. I'll ask you another question. LLMs etc. are basically open and they can do a lot of things. It's your job to protect it inside a harness.

**[09:58]**  
How many of you are working for a large company? Let's say a bank, let's say a big financial organization, medical organization, health organization, anybody. The first thing they will tell you is create an audit log. Every little transaction, every little decision about every user needs to be audited. This is also true if you work for, let's say, e-commerce companies, etc. Audit logs are important.

**[10:30]**  
If in the event anything goes wrong, do you have a kill switch where you can completely say hey stop this and a human can intervene? Right? We need to now think about all these systems because there are more lines of attacks and in the early stages it is important to be careful and carefully. Again, at Google one of the unique things that we have is we have

**[11:02]**  
We build our TPUs, we have a frontier lab inside Google called Google DeepMind, who build models like Gemini 4 or the new Nano Banana 3 model, but also our Gemma models which are also Open-weight. We serve, we build on top of these models and serve them to our users like Maps users, on Search, on Photos.

**[11:31]**  
And all the other services from Google that you love. Then as developers, when you are building software, you can use Google Cloud. What is happening is, across this stack, we are able to optimize and verify and test the different conditions and scenarios and optimize for all of these. This is a real advantage that Google has. And wherever possible,

**[11:58]**　〈圖 0206〉  
We are choosing openness and interoperability by design. Today, our open models actually do really well, almost as close as our proprietary models. Our models can work with other harnesses. Let's say you're using Claude Code, let's say you're using Codex, you can use Gemini in those. Similarly,

**[12:31]**  
You can use OpenAI models on Google Cloud. So you can see that how we are interoperable by design. It's not we're saying use Antigravity, use Gemini, etc. We would love, there is huge advantage when you use the full Gemini AI stack, but we are also interoperable. Here is the last slide of my presentation. And it's a fundamental question I want to ask all of you.

**[13:01]**  
Every one of you said you are using AI. So then comes the question, what differentiates the skill in your team, let's say from the skill in your competitor’s company. Right? If everybody is using AI, then all your code quality is the same. If all of you are trying to achieve the same outcome, you are all going to hit that at the same speed. So what is your moat, what is your technical superpower then,

**[13:34]**  
compared to your competitors? And think about this. Now we are just starting to build what is called team agents. An agent dedicated to your team to work inside your workflow and make it faster suitable for you. Think of building shared knowledge inside your team, inside your company that are very specific to you.

**[14:05]**　〈圖 0207〉  
When your AI is working, it uses as much context as possible inside the company. And here is the most important thing I want to leave you with. As humans, we are still the owners. On a weekend, when there is a production issue, you are not necessarily going to rely on an AI agent. It is the human who is going to intervene and step in and solve the problem. They will use AI, but again,

**[14:37]**  
Humans are ultimately accountable today when there is an issue. So ensure you are creating clear drafts, clear technical reviews. You are mentoring junior team members and ensuring that there is shared knowledge of the team. And lastly, humans are still accountable. Agents are simply driving it. You are the person in charge. So on that note,

**[15:07]**　〈圖 0208〉  
I would say, reimagine every single workflow that you have, reimagine every single technology that you have, and yeah, try to change something as you go tomorrow into your offices. Thank you so much.

**[15:22]**  
謝謝。接下來時間交給大中華區的負責人 Eric。

**[15:34]**  
謝謝這個週日早起的各位開發〔錄音結束〕
