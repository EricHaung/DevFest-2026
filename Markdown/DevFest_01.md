# 01 林書平 Harry Lin Google Cloud 臺灣技術總經理

DevFest Taipei 2026　｜　12 月 13 日　｜　24:05　｜　逐字稿第二輪校訂版

> 依前後文、現有投影片及不同辨識稿比對，疑難片段另做語音辨識。保留原語言及口語，部分句子依語意整理，未逐句核聽。時間碼為約略位置。〔〕為編註，推定內容不宜直接引用。

> 圖號依照片拍攝時間對應，並非換頁時間。

**[00:00]**  
好，我們下一個分享是來自 Google Cloud 臺灣技術總經理 Harry。對，那我請 Harry 慢慢移動上台。對，那工作人員請回到原來工作崗位，謝謝。那我們掌聲歡迎 Harry。

我是 Google Cloud 的 Harry 林書平。那今天早上其實非常高興可以跟大家來分享一下 Google 在現在的 era

**[00:36]**　〈圖 0101〉  
我們看 developer 未來的發展。那今天早上我走在這個椰林大道過來。其實讓我回想到大概 20 多年前，自己在學校求學的過程。那非常有這個感覺。就是說，我們可以看到我們的 Developer Engineer 大家這個活力跟朝氣。那禮拜天呢，其實這麼踴躍參加我們這個社群的活動。那其實剛剛聽了分享一個

**[01:06]**　〈圖 0102〉  
Google 在臺灣，一個所謂全棧式的 Google 的公司，我們投資在臺灣。那其實我接下來想跟大家分享的就是說從技術的角度的話，在所謂的 Agentic Era 時代，我們整個技術的這個全棧式的堆疊是怎麼來發展的。那首先想跟大家先分享一下，其實在臺灣呢，因為我是負責在 Google Cloud 這邊整個台灣市場的技術團隊。

**[01:32]**  
那可以看到，目前有 57% 的台灣企業已經開始在企業環境裡面，把第一個 agent 放到 production。不論是企業內部自己的流程、自己的 workflow，甚至是對外服務客戶，比如金融業的客服系統。比如說像這個

**[02:00]**  
在製造業，他們對於 partner 的這種 workflow 的系統，其實我們都看到有 production agent 在實際執行。我們跟大部分的 CIO、CEO 在對談的時候，可以感受到，他們開始部署 agent之後，對未來蠻有信心。61% 的 executives 認為，Agent 這樣的一個時代，可以幫助他們整個公司的 productivity

〔校註　圖 0102 的 67% 指預期 AI 投資報酬超過三倍。口述此處談的是生產力，兩者不能直接對應。〕

**[02:29]**　〈圖 0103〉  
可以往上提升的。所以我們可以看到是說，現在大家在討論已經不是說，LLM 是不是可以回答我問題。而是說呢，我 Build Up 這樣的一個 agent，是不是可以幫助我們很 reliable 的在我的 production 環境中運行。而為了要達到一個我們講說提升的過程當中，其實在這幾年，大概在兩年多的過程當中，我們也看到就是說在過往

**[02:56]**  
我們有一些 roadblocks 比如說呢，在過去的時代常常看到是說，很多時候用 AI 它可能把它當成一個 conversational agent，對話式，Q&A，一個 single-turn 的來回，一問一答就結束。那包含的是說呢，很多，不管是開發的環境，或企業的環境，其實有非常多它的，我們不要說 legacy，而是說它過往，

**[03:22]**  
而堆疊而成的一些 tool，或是他開發的環境。怎麼去做一些整合。這都需要非常大的一些 effort。那還有很多其他的，包含安全性、identity 的整合。還有你怎麼去驗證，現在這個 AI 迭代得這麼快。那你所開發的 agent 怎麼去 validate，去 verify 說你的這個正確性跟他的效果。那所以呢，我們看到在所謂

**[03:49]**　〈圖 0104〉  
有一個比較全堆疊式的一個環境之後，可以看到包含是說，我們可以把這整個 agent 這樣的一個處理的機制變成一個 autonomous loop 的方式再透過不同的 subagent 去做處理。包含是說，有更多 open 的 protocol 來去幫這些不同的環境、tool 或不同 agent 之間的溝通，可以把它整合起來。也包含的是說，等一下可能稍微提到 Zero Trust 的一個 identity 的一個架構。

**[04:17]**　〈圖 0105〉  
還有就是說一個所謂 eval 的 process。那 Google 我們是怎麼去協助剛剛提到就是說這所謂全棧式的一個方式呢？其實在這邊大家可以看到我覺得大家可以回想一下其實這可能不要說老王賣瓜、自賣自誇，而是說我覺得這真的是一個蠻 unique 的一個在 Google 在這方面的一個價值是現在全世界可以看到大部分 Google 可能是唯一一個

**[04:46]**  
可以提供這種全棧式堆疊的一個在 AI 時代的公司。如果我們從最底層往上看的話，包含第一個，整個 AI Infrastructure。AI Infrastructure 其實就是所謂的 AI 的加速器。包含我們自己有我們 Develop 的這個 TPU。那可能大家如果在新聞上有看到的話，這個 TPU 的 v8。那同時我們其實已經在明年後年開始規劃 v9、v10 這樣的一個版本。

**[05:12]**  
同時間，GPU 這種比較 common accelerator 也可以執行在我們 Google 和 Google Cloud 的環境裡面。再往上看，就是整個 model 的 platform。我們自己所謂的 first-party model，Gemini，做所謂的 SOTA model，大部分往 commercial 的方向走。但是我們知道，open source 社群是非常重要的。

**[05:42]**  
所以我們有開放一個所謂的 Model Garden。在上面你可以看到大部分你所使用的，或比較 popular 的 model，包含從 OpenAI、從 Anthropic，這些其實都可以在所謂的模型花園上面去使用。同時間，要支援 open source 的 community，我們也把我們的 Gemini，我相信大家剛剛有聽到，就是 Gemma，是我們在 open source 的一個 model 的版本。

**[06:11]**  
隨著我們 model 的演進，Gemma 也跟著去做演進，像這種 open-weight 的 model。所以這在第二個 Layer，在 Model 的這個 Platform 的 Layer，不只有我們自己所開發 SOTA 的 Model 包含 Open WEIGHT，包含其他 Third Party 的 Model，其實讓 Developer 有更 Open 更多的一個選擇。再往上看的話呢，其實從開發的角度來講，我們不是只是在做開發而已，而是說你需要一個完整的 Platform，來幫你去

**[06:39]**  
今天這個主題，除了開發建置之外，你還要去 Secure。我會舉個案例，為什麼 Secure 其實非常重要。最後，你可以想像，其實在 Google 前一陣子，我們 CEO 也講的一件事情是說，現在大家在做 Agent 可能是從自己的角度出發。或可能有 Personal Agent，可能有幾個互相 Arbitrate 合作的 Agent，那可能 Skill 就是在幾十，頂多幾百。但你可以想像就是說，

**[07:09]**  
在 Google 的 Scale，如果我們想要 Build up 整個 Agent 環境。Overall 來講，你需要數萬或數十萬的 Agent 的時候，你該怎麼 Scale？這是完全在另外一個維度的問題。所以這個是我們在整個 Agent 的 Platform，等會兒跟大家細談一下這幾個部分。那最後，提供給 Developer，我們整個 Surface 的部分包含 IDE，剛剛提到的這個 Antigravity 2.0，還有這個 ADK 提供 Developer 開發的 Tool

**[07:38]**　〈圖 0106〉  
在右手邊大家可以看到橫跨這整個 platform 其實就是非常重要。Security 的一環。怎麼透過所謂包含 Agent Identity，還有我們一直講到 Agent 要做 Governance 做 Control。其實這在整個 Full-Stack 的每一層都有一定的一個 solution 來支援我這個 developer 開發的環境。所以講第一個橫跨我們來看一下，就是說剛剛提到的 AI Infra platform 這一層。其實

**[08:08]**  
我們在去年 announce TPU v8。那也因為呢，我們看到其實，大家知道，training 跟 inference 這兩種 workload 的不同。我們在未來呢，也把這個我們自己 TPU 的 Accelerator 分成 Training，就是你可以看到 TPU 8t 做 training，TPU 8i 做 inference。但後續啊，我們有根據不同的 workload 也做了另外一個 ts。那是 Integrated Training 跟 Inferencing，一個比較密的這個 Usage。

**[08:37]**  
那有這樣的一個 accelerator 之後的話呢，往上就是我剛剛跟大家提到的這個 model 這一層。所以呢，大家可以在應該這幾個月嘛，可以看到 Google 我們 release 的一系列，其實以週期表元素命名的這種最新 Gemini 4 的 model。從一開始， Argon 之後呢，就開始轉換成所謂元素週期表，從 Carbon 到 Hydrogen 到 Neon。

**[09:05]**  
其實在背後有一個很重要的因素。除了我們想提供各式各樣不同的 model，從 cost 的角度、從 performance 的角度、從所謂 deep thinking 的角度，有不一樣的 capability 之外，大家在開發的時候可能不一定會想到一件事情，就是我們經常提到的 token economics。你可以想像，如果今天做任何事情，你都把

**[09:34]**  
你的 request 送到最前沿、最 advanced 的 model，那個 cost 其實非常高。所以 token economics 講的是，你怎麼讓各式各樣不同的 task 適用於不同的 model。我舉個很簡單的例子，我們在做 planning 的時候，可以把 planning 這種複雜、不需要邏輯思考的工作交由像 Carbon、Neon 一樣的 model。

**[10:01]**  
而在你拆分出後續的 execution task 之後，他可以交由比如說 cost 比較低一點的 Model，像是 Hydrogen，來幫你去做 Execution。這只是一個非常淺顯易懂的例子。所以大家如果套用在未來，你各式開發的這個環境裡面，你可以想到這樣子的 Leverage 可以幫助你，在所謂的 Token 的使用效率上，會有更大的一個幫助。

**[10:28]**　〈圖 0107〉  
再往上的話，我們看到同時間在 Antigravity 所開發這個 tool 裡面的話，我們也整合了更多在 Antigravity 2.0 這樣的一個 tool，幫助開發者在使用 IDE 的時候，可以更容易地去做使用。那整合的包含是說，你有些 IDE 的 extension，你各式開發工具的整合，以及你在做這個

**[10:54]**  
尤其是當你在 enterprise 裡面要開發 agent 的 service，你怎麼整合企業內部的 identity、security system，包含各式各樣不同的 database 或 storage system？這個在 Antigravity 裡面，其實有非常好的 IDE 整合，提供給我們的開發者社群。同時間，如果你需要做一個非常客製化的 agent 開發的話，

**[11:22]**　〈圖 0108〉  
我們會 Release ADK 這樣的一個 Tool 裡面幫你把大部分一個比較完整的架構把它 develop 好，包含就是你可以透過像，因為我們知道 Agent 開發有非常多種 pattern。你可以 in parallel 你可以用 fan out 的 pattern 去做，但 overall 來講，你必須要有一個類似像 Event Loop 的方式去 Control 這整個 Agent 的 flow。那我們也把這樣的方式變成一個 graph-based 的方式，讓你可以更容易的

**[11:51]**  
去使用、去理解。你在整個 agent 開發的過程當中，甚至如果你要導入 human-in-the-loop 的 process，你在這樣一個 web-based 的 ADK 開發過程當中，可以更容易地把它呈現出來。那當然還有各式各樣剛剛提到的，怎麼跟 subagent 去做 abstraction 的合作，這樣的 design 架構跟 pattern，也都整合在 ADK 裡面，你可以去呼叫跟使用。

**[12:20]**　〈圖 0109〉  
有了這些 tool，跟 ADK 之後最後我想講剛剛提到的就是 Agent Platform 的部分。其實這個平台呢，簡單講我們看就是四個部分。Build、Scale、Govern 跟 Optimize。其實這個在未來 Agent 的開發是非常重要的。其實我想從 Engineer、Developer 的角度來講的話，大家對 Build 這一塊應該都非常的熟悉了。我覺得這絕對是沒有問題的。那你可以想像的是，我剛剛提到幾個點。未來這些 Agent 呢，

**[12:49]**  
它都是需要被 deploy 的。不管是你今天個人用，慢慢成功之後，要把它擴展到全世界的使用者，或者今天你是在企業裡面開發 agent，這個 agent deploy 到企業內部，甚至給企業的 end user 或 business partner 使用，那你考量的可能不只是把 agent 開發出來就好。

**[13:15]**  
你考量的可能也不只是這個 agent 要夠正確。第一個，我剛提到 scale。如果未來要給企業裡面數萬人、數十萬人使用，它該怎麼 scale？第二個維度是 agent 本身的數量。當 agent 的數量開始持續擴展到數萬、數十萬，甚至數百萬的時候，你有什麼樣的一個 platform

**[13:42]**  
來去幫你 scale 這樣的一個 resource。而這只是其中一部分的 scale 的問題。我們再繼續往下想。當你的這個 scale 到達到這樣的一個程度的時候，你該怎麼去管理？你該怎麼去 monitor？這其實都是會非常大的一個問題。所以就往第三個項目，我們講 Govern。這邊包含就是說，你怎麼去控制所有這個，我舉一些例子包含說，你 agent 跟 agent 的溝通。

**[14:10]**  
Agent 也會需要跟 MCP 溝通，MCP 跟 MCP 之間也需要溝通。這中間，agent 怎麼透過像 Agent Builder 的方式去做 governance？還有 identity 的部分，包含 agent 本身的 identity control，以及 agent 會被不同的使用者使用。你怎麼把 user identity pass 到 agent，讓它可以 access 到它應該可以 access 的資料？舉個例子，在企業內部的話，

**[14:39]**  
CEO 可以 access 的資料絕對跟一個比如說我們講 CFO 可以 access 完全不一樣。所以這樣的一個 Governance Identity Control 可以怎麼在這樣的一個平台上面去做到。最後 Optimize 其實往往有時候大家會忽略的一塊。 Optimize 指的是說你可以想像今天的 agent 一旦 deploy 上去之後。其實他是需要一直一直一直演進。

**[15:06]**  
那你該怎麼去 iterate、演進？也就是說，你需要去收集這個 agent 跟 user 互動的 prompt、response、log，才有辦法進一步去 optimize。可能是它的 accuracy，可能是未來把這些資料收集在你的 context 裡面，透過整個 session 的 memory 跟 context，improve agent 對於這個 service，或企業裡某個維度所需 context 的 understanding。

**[15:36]**  
那透過這樣的方式，你才有辦法去增強你這個 Agent 本身對你所提供的服務，或者是 End User 他所需要這樣的一個 Quality 跟 Understanding。所以 Overall 的話，這是一個我們講的，一個飛輪的機制。從剛剛提到的整個 Process 。你 Build 接下來怎麼去 Scale, Governance, Optimize。Optimize 的這個結果，怎麼在 Feedback Loop 回到你。

**[16:02]**　〈圖 0110〉  
往下一個或這個 Agent 要去做更進一步 version 的這個 development。所以這個是非常重要的一個 Agent 的 platform 來去 support 未來我們的整個 developer 在這邊 Agent 的開發。下面我想用一個例子跟大家分享，就是說這個是我們合作的客戶。其實 Foxconn，我想 Foxconn 大家應該在臺灣應該都非常熟悉嘛。它其實這個

**[16:26]**  
非常傳統的一個製造業。但實際上呢，我不應該說傳統這個詞。因為他們現在也在做自己的 transformation。他們要往 AI 跟 agent 方向走。所以這是一個非常典型非常好的例子。我們怎麼從大家所認知非常非常傳統的製造業，讓他們自己的流程轉化到 AI 和 Agents 的這個時代。那我這邊想開始提的是說，其實主要在 security 上面。

**[16:52]**  
最近這一兩個月，我相信大家應該對於 security 的事件不陌生。有非常多林林總總的，不管是企業內部的，甚至還有很多在討論說，加解密的是不是已經從此就被破解了。所以就討論到所謂的 post-quantum，就是在後量子電腦時代，該做哪些事情。那 AI 怎麼在這邊做輔助。

**[17:20]**  
所以我常常在講就是說，其實現在的確非常多的 Attacker 他們已經在用 AI 透過 Agent 的方式去自動化，去整個 Framework 攻擊的這個手法。所以如果今天呢，當你的敵人已經在用魔法的時候，你還拿著木棍跟刀槍來跟他打的時候，這是不可能的，你絕對打不贏他。所以我們怎麼去用？

**[17:44]**  
Agent AI 的方式去抵擋 security 這部分的攻擊跟 development 是非常重要的。所以我今天就是用 Foxconn 這個例子，就是我們在去年開始跟 Foxconn 也合作了一年多，幫他們尤其在 security 這一塊，怎麼透過 agent 化的方式。第一個，幫他們透過 agent 自動化的去 triage 他的 potential risk。potential risk 什麼意思呢？如果在座有 security 的 agent AI 或是有什麼呢？

**[18:13]**  
或者 IT 的話，我相信你一定有非常痛苦的經驗是什麼？Log，那個 warning非常多。但是呢，有 95% 是所謂的 false positive。95% 都是，它好像自己是攻擊，但最後你花了整天的時間去看，最後發現不是，它是一個 false positive。它其實不是真的是一個攻擊。

**[18:36]**  
所以今天的話，你如果沒有透過 AI 自動方式幫你去做所謂的 triage 的話，再加上攻擊者已經用這麼多的自動化的 Tool 跟 AI 來做，你是完全沒辦法。你會被淹沒在那一堆資料跟所謂的 false positive 的 warning 裡面。所以呢，我們跟 Foxconn 合作的 build up security 這樣的一個 Agent 來幫助他們去做一個 triage 的 Agent 加速這個所謂的 Log 的判斷跟分析那這個呢，幫助他們就是說

**[19:05]**  
因為其實在 Foxconn，他們現在已經往全球化的方向走，所以他們也是駭客攻擊的目標。每天他們接收到的是兩億八千萬這樣的攻擊。大家可以想想看，兩億八千萬的攻擊，加上它產生的 log。而他們內部，我可能不方便講內部的 IT security 人數，但遠遠會比你想的還要來得少。

〔校註　現場口誤。講者兩次都說「兩億八千萬」，圖 0110 標示的數字是每天 3.8 億次（380M）。〕

**[19:32]**  
在這樣的情況下，你覺得有可能再透過人力的方式去做，這是不可能的。就算你有現在一些 security 的 software 跟 tool，它也沒辦法那麼快的自動化幫你去做到整個所有，從 triage 之後，如果是 positive，你該怎麼再去做進一步的分析。瞭解，它可能是哪一個 potential 的 CVE,CVE 來去做這個所謂的 patch，後續的 post-action 的動作。所以這一些的話呢，我們跟

**[20:00]**  
Foxconn 合作，把一開始的 detect、Triage Agent 以及 Malware Agent，去收集網路上更多的 intelligence。跟新型化的攻擊來去 make sure，有些變化型的攻擊，這個 agent 也可以持續 learning，了解他們攻擊的 pattern。最後再去做一個 decision，決定接下來要 take 什麼樣的 action。而且 agent 在這個過程當中，

**[20:28]**　〈圖 0111〉  
還可以幫他判斷出來的這個 attack 去做一系列的分析，讓這個，即使你不是 secure 的專家，你可能知道這是一個什麼樣的 potential attack。那它的攻擊手法是從哪些 Log 分析、串起來的。所以接下來下一步，你要做什麼樣的 next step，來 mitigate 這樣的一個 risk。所以 overall 的話，我們看到一個蠻好的一個結果是說呢，其實在 80% 的 alert

**[20:56]**  
他們其實都可以透過 agent 的方式幫他們自動 filter 而且處理掉。那，真正 security IT 的團隊只需要 20% 的這個處理量。那，而這個時間的話，大家都知道，因為是 AI agent 嘛，所以他可以持續工作 24 小時。所以呢，在這整個去分析的這個時間呢，從幾個小時，完全降低到幾分鐘，降了一個 scale。那，就像我剛剛講的，24 乘 7。

〔校註　圖 0111 的 80% 指由 AI 自動分流的高風險警報，並標示 24/7。〕

**[21:23]**  
他們的這個 agent 呢是可以一直 持續的幫他們做 detection，而不用團隊的晚上這個時間來去做休息的。所以 overall 的話呢，我想這是一個在 security 上面，我們在臺灣這邊看到一個非常好的一個例子。從我們講非常傳統的一個製造業，那怎麼轉型成 layer agent 這樣的 development，尤其是幫助他們在 security 的部分做到一個非常好的 improvement。

**[21:50]**　〈圖 0112〉  
好，這是我最後一個，最後一張 slide。想跟大家總結。其實剛剛講了非常多，platform，技術，全棧式的這些，我們看到的，你可以用的這種 Service，Solution。包含 Antigravity，ADK 2.0、Agent Platform。但我想用最後一個跟大家分享，其實這些都是在 solution 技術上的演進。但是呢，其實在 Agentic Era 時代，我覺得

**[22:17]**  
從 developer 的角度，我們自己也要想，怎麼讓自己做一個 transform。讓我們不只看到所謂的 developer 跟 build up 這一塊而已，而是透過 AI 的 tool，讓大家可以不是走 Tool 全棧而已。以前我們就有所謂 full-stack 的 developer，但未來這個 full-stack 的 AI service 跟 agent developer，他看的可能更多，包含剛剛提到的，

**[22:43]**  
除了 Build、開發之外，你怎麼考量 scale、未來的 deployment，包含你的 security，你怎麼去做 Govern？以及未來這個 agent，你該怎麼把 Optimize，也就是持續 iterate、improve 的機制整合進去？這樣子才能真的做到，在未來 AI 時代，不只有 agent autonomous〔語句未完〕

**[23:07]**  
Agent 的這個 development 的自動化。對於我們 developer 來講，也可以在這樣的 process 裡面，equip 更多 AI 的 technology 跟 capability。好，那我想這次以上，今天想跟大家分享。謝謝大家。

好，感謝 Harry 這樣扎實的分享。也順便把我們等一下的 Panel 想要帶給大家一些蠻重要的精神跟概念已經先講過了。那等一下我們其實就是要聊

**[23:39]**  
Build，如何 build 東西。Build 出來之後，security 到底怎麼顧。然後，如何再 scale 給大家。那剛剛 Harry 完成了很深的很深的鋪墊。對，就蠻多技術細節應該都講到了。那我們接下來要歡迎的是 Google 的開發者生態系的負責人，Mani。對，那可以看到這個職稱有沒有很酷啊？他叫 Agents and Developers。對，就是我們現在開發者生態系，連 Agents 要顧。那我們掌聲歡迎 Mani。
