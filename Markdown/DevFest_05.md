# 05 What's new in AI Audio Thor 雷神 Schaeff

DevFest Taipei 2026　｜　12 月 13 日　｜　43:09　｜　逐字稿第二輪校訂版

> 依前後文、現有投影片及不同辨識稿比對，疑難片段另做語音辨識。保留原語言及口語，部分句子依語意整理，未逐句核聽。時間碼為約略位置。〔〕為編註，推定內容不宜直接引用。

> 另見 0500.pdf，共 31 頁，無拍攝時間。

**[00:05]**  
〔試音〕Perfect. Hello. One, two. Okay. Hello, Taipei.

**[00:36]**  
大家好嗎？我非常非常開心，回來台灣。我是雷神，我是住在美國的德國人，不好意思，我的中文還不好，所以我用 Gemini 幫我。

**[01:04]**  
〔語音示範〕超開心今天來到 DevFest Taipei 跟大家見面，我是雷神。今天要帶大家看看 Gemini Audio 和語音 AI 的最新突破。我們開始吧！

**[01:16]**  
〔語音示範〕(AI 生成的音樂)

**[01:29]**  
Yeah, all right. Does anyone know what model I used to generate the speech and the music? Any ideas? Gemini. Gemini is a good answer in most cases.

**[01:54]**  
In this case it's not. No, you're right. So for the speech, it's Gemini TTS, text to speech. And for the music, Lyria. Well, you must know. Have you tried Lyria before for generating music? No? Okay. It's great. It's good I'm here.

**[02:25]**  
Yes, so this is me. This image was actually edited with Nano Banana 3. So Nano Banana 3 now can natively insert QR codes into your image. So you can see on the hammer, Nano Banana added the QR code of my website. So you can go to my website, it's thorweb.dev. I actually...

**[02:55]**  
Just this morning I had Antigravity added my Threads account. So I'm using Antigravity remote control on my phone. Because I figured out how to go viral on Threads. And it's simple because you just say nice things about Taiwan.

**[03:23]**  
Yesterday I posted this, right? And I woke up this morning. It's, uh, yes. So, when you say nice things about Taiwan, you go viral. Even this one here, you know, I like this unsweetened soy milk. And the tea egg, of course. Yeah, 1.1k. So, all my tech

**[03:51]**  
Threads don't work, but you know anytime I'm in Taiwan so you can see here, DevFest, 10 likes. Soy milk, 1000. Gemini Transcribe 1, 13 likes. Nano Banana, 3 likes. Hiking and Taiwanese food, 4.4 thousand. Okay, so I might...

**[04:22]**  
I might just move to Taiwan and just become a food influencer. We'll see. Maybe that works out. But yeah, so you're very welcome to follow me. This is my X account as well. But I'll try to keep up on Threads as well and practice my Mandarin. Okay, so. Thanks again. Gemini Audio.

**[04:49]**  
This is what I like to call the Gemini Audio Universe. I had Nano Banana translate this for me because, unfortunately, 我看不懂。 But so actually one thing we can do, so we have Gemini Live Translate. And so I built an application, well, Antigravity built an application.

**[05:16]**  
To live translate my talks. So what I can do here is I can, you know, set an event ID and then I can select the languages that I want to translate to. And I'm sorry, I'm using the wrong flag here. I'm gonna tell Antigravity to update that. But do we have any other languages in the room? So I'm originally from Germany, so I'll just add some German in there just for fun.

**[05:45]**  
Any other languages you speak? Just shout it out. Hokkien. What's that? Hokkien. Hokkien, yeah. So... The model can speak some Hokkien, but it's not officially supported. So unfortunately, yes, 台語, Hokkien. Not yet. 等一下， Any Hindi languages? Hindi?

**[06:17]**  
Okay, nice. We can do Indonesian. Yes. Anyone else? Yes, Japanese. Actually, Gemini Audio is really good in Japanese. When we launched the Gemini speech generation model, the Japanese community was generating all these local accents like Osaka auntie and they were loving it.

**[06:44]**  
Okay, we can start with this. So now what I can do is I can create this live translation session and I enable my microphone here. And so now my microphone will be streaming to this application. And so you can use your phone to scan the QR code and then you can use your headphones. So if you have headphones with you.

**[07:13]**  
You can use your headphones and you can listen to the live translation by Gemini Live Translate. So Gemini Live Translate is our model for real-time speech-to-speech translation.

**[07:28]**  
And I see we have a couple folks listening in in Traditional Chinese. How does it sound? Can you hear anything in Chinese? Thumbs up? No? Okay, I see one thumbs up from there. That's good. How do I sound in Mandarin Chinese? Do I sound good?

**[07:52]**  
I'm hope you hear the correct traditional . Does it do that? Okay, yeah. Fantastic. Okay, so I'm going to leave this running. You're welcome to either listen to me live or listen to the live translate directly. And we're going to go through this

**[08:15]**  
Gemini Audio Universe. Gemini is really good at multi-modality. Gemini is really good at understanding different modalities. Understanding text, obviously, but also images. You can give Gemini images, you can give Gemini audio, and Gemini can understand and reason

**[08:46]**  
Gemini is really good at understanding video as well. We can understand the audio in the video, we can understand the physics in the video, the time and space sequence. So all these different modalities, for example if we're working with robotics as well, we really need to understand time and space. Gemini is really good at that.

**[09:15]**  
They work on a lot of the audio models. So this is kind of my universe. And I'm going to take you through some of the new features that we've shipped in Gemini Audio that maybe are helpful for you as you're building your applications for Taiwan and for the whole world. So starting off with Translate. We've done that already. So if you want to

**[09:46]**  
Copy that application. You can find the source code on GitHub. The application was built by myself and Antigravity, mostly Antigravity. You can clone it on GitHub, so it's open source on GitHub. You could use it yourself for your own events. You can deploy it to Google Cloud. There are guides there as well.

**[10:14]**  
So this is really useful if you're building real-time global experiences. So I've built this for my talks and events and we're actually using it kind of internally at Google for different events as well. So the foundation of everything audio is understanding audio. So our mission kind of within Google DeepMind is to build models that deeply comprehend

**[10:45]**  
Richly transcribe and robustly reason through audio. And we want this to work seamlessly in any language, in any kind of mix of different languages, different dialects, different accents, modalities. And we want this to work anywhere and always. If there's background noise, if you're somewhere on an airplane and you're trying to speak to Gemini, all these things.

**[11:14]**  
We're trying to make Gemini Audio, Audio Understanding work anywhere in any language. So this is our mission. And so the foundation kind of, you know, the Audio Understanding Foundation is actually built into every Gemini model. So if you're using, you know, Gemini Neon, Hydrogen, kind of all these Gemini models can understand audio. So you can put audio in.

**[11:44]**  
And you can reason over it. Now, we've recently launched Gemini Transcribe, Gemini Transcribe 1. And so this is exciting because it is a Gemini-based transcription model. So what that means is we have the audio understanding and reasoning capabilities of Gemini built to a dedicated transcription model. And so we also have this available

**[12:15]**  
On the Gemini Live API, we can integrate live transcription into our applications. I want to give you a demo here that actually one of my colleagues, Vamzi, built. You can scan this here. This was vibe coded in Google AI Studio. You can remix it in AI Studio. Let's actually go and...

**[12:44]**  
So I have this here, let me see if it comes a little bit. Let me just quickly refresh, just make sure it's all working. So yeah, in AI Studio. And so we can compare here the verbatim transcription to the smart transcription. Okay, so let's try this out. Anytime I order bubble tea, it's a nightmare because I can never decide.

**[13:15]**  
So I'm like, 〔語音輸入〕hello, I would like to have a large bubble tea, please, with green tea. No, sorry, actually I want black tea. And I want a lot of ice, please. No, sorry, actually I want a hot one. And I want boba in it as well as 燕麥. Okay〔語音輸入結束〕, so what you can see here is, I was rambling, I couldn't decide what I want.

**[13:48]**  
So we have the Smart Transcription feature and so we can say, you know, in Smart Transcription it actually crossed out everything that I couldn't decide and so in the end we were like, hello, I would like to have a large bubble tea please with black tea and I want a hot one, right? Now the cooler thing is we can actually edit this with our voice. 〔語音輸入〕Change the black tea to green tea〔語音輸入結束〕. And so what you can see now is

**[14:23]**  
On the left side, that are basically we see the “change the black tea to green tea.” But here you can see we were actually editing the black tea to green tea in place. So using our voice, Gemini understood that we were trying to edit this. Now what we can do as well is 〔語音輸入〕translate this to Taiwanese Mandarin〔語音輸入結束〕. So we can use our voice as a mechanism to edit what we were saying. And so if you see me

**[14:57]**  
on Threads, that's actually just me rambling into my phone in English and then I say translate this to Taiwanese Mandarin. And so this is really helpful. If you have a Pixel phone, so right now it is a thing that Pixel can... Sorry, this is... So if you have a Pixel phone, I think currently we support...

**[15:36]**  
Pixel 10 onwards, so Pixel 10, Pixel 11. And you have the Gboard app. So this model is baked into the Gboard app on the Pixel phone. And so you can literally just talk into your phone and it will clean up, it will give you a clean transcript of what you're saying. So this is really, really powerful. It is also available in the Gemini MacOS app, but actually I'm not sure now if it's available in Taiwan.

**[16:06]**  
If you download the Gemini macOS app, you can just hold the FN key and you can talk to Gemini and it will give you a clean transcript in any application you're working in. So this is really, really powerful using Gemini to understand speech, to understand audio. Great. Don't worry, I'll share all the slides with you later.

**[16:35]**  
So in the slides you'll have all the links and everything. So you don't need to scan all the QR codes, just at the end I'll give you the QR code for the slides. Okay. Has anyone heard of the Gemini Decisions API? I see some nodding. One person. Okay. Everyone else ? Yeah, well, so the Gemini Decisions API is really cool. If you've heard of Jeff, it's kind of a classifier model.

**[17:10]**  
So it's really cool again because it is multimodal. So we can actually feed in text, but we can also feed in images as well as audio or even video. And we can answer questions. So there's these different types of questions that we can answer. So yes, no questions, right? Is there a spill, for example? Multiple choice questions.

**[17:39]**  
We can get a scale of what is most likely to apply or a score of, for example, an emotional score is somewhat very sad, very angry. So we can have a scale. And the really cool thing is that we don't get billed for any output tokens because the output is just that answer to our question.

**[18:08]**  
What's really cool now is that this works across audio, right? So Gemini understands audio really, really well. So what we can do is, and actually we're going to go to this demo later, we can ingest the audio and in real time we can answer questions about this audio. So let's have a look here. So right now I'm just ingesting three second clips and

**[18:36]**  
Obviously I need to start my application. So this is running locally. There we go. Okay, I'm going to need to refresh this. There we go. Localhost. Yes, localhost is awake now. And so now what I'm doing is I'm taking the speech that is coming in in real time from the audio and I'm asking these seven questions. You know, I'm asking, is this human speech?

**[19:06]**  
What language is this? Give me a score. What vocal profile? Is this masculine, feminine? Is there one speaker or multiple speakers? How is the sentiment? Are they sad or are they angry? Zum Beispiel, wenn ich jetzt auf Deutsch spreche, und dann auf Deutsch ist das ja alles ganz blöd oder bin ich ganz verärgert. So you can see now, angry German, right?

**[19:36]**  
As I was speaking, what I'm doing is I'm ingesting a sliding window of three seconds of my audio into the Decisions API. The Decisions API is able to answer questions here. You can see the milliseconds. In split seconds, Gemini Decisions API can answer questions about the audio. It goes well beyond just text, right?

**[20:06]**  
We can answer questions here like, is this human speech? Is this a single speaker? If I'm laughing now, ha ha ha ha ha, ha ha ha, you can see it's laughter. Or if I’m 〔咳嗽示範〕, you can see it’s coughing. So there's a lot of things that you can understand in the audio that goes well beyond just speech. Okay, great. So the Decisions API, and you know, because I was thinking, okay, we can...

**[20:38]**  
We can answer questions, you know, beyond speech. So I built this little applet, which I call Wild Call. And so what this does is to imitate the animal sound. What you can see now is not only were we asking, okay, what animal does this sound like, right? We were also asking how much energy

**[21:20]**  
What was I putting into this? So we can see playful or energetic. So with the front mic. I can skip and see. I'm stopping. But you get the gist, right? So we can answer these questions about the audio, which is really fun. So we can build some really cool experiences with that. Again, you can remix this app in AI Studio if you wish to.

**[22:22]**  
Okay, so now that we have audio understanding, so we can deeply understand what is the speech, what does the audio sound like, the next step is to generate. And so this is really cool because we recently launched Gemini 3.8 Flash TTS. I know it's a bit of a mouthful, but TTS just means text to speech. This model is really, really cool because we can now

**[22:57]**  
We will design our voices purely from a text prompt. So I have a little sizzle video here.

〔影片示範〕I need to make a promo video for our new text to speech model. Let's start with the voiceover. Introducing text to speech. No, more like this. Introducing, da da da da, text to speech. Transforms simple prompts into consistent expressive voice outputs on-demand. Okay, now let's add in another voice for this dialogue scene.

**[23:30]**  
〔影片示範〕Choose from over a thousand ready-to-go voices. Okay, but if we had that voice a little bit deeper, and change it however you want. And perfect. And let's drop your voices into the dialogue scene. You can take and drop your favorite saved voices, and you can direct them in a multi-speaker.

**[23:50]**  
〔影片示範〕Maybe 〔聽不清〕 should be my voice. The lighthouse keeper watched the silver horizon as the morning fog 〔聽不清〕. Recreate your own voice, safely protected by a quick verbal identity check. 〔聽不清〕 with Gemini Audio.

**[24:04]**  
Yeah, so this is really cool.

**[24:07]**  
Because you can design your own voices, you can replicate your own voice as well. And it can speak in over 100 plus different languages. So the easiest way for you to try this out is in Google AI Studio. So if you go to AI Studio, you can try this out. And so I tried a prompt here. Let's see this one.

**[24:34]**  
So I said, you know, friendly Taiwanese auntie, local Taipei accent, presenting all the yummy Taiwanese dishes. So let's see. I haven't listened to this myself, so we'll judge together.

**[24:47]**  
〔語音示範〕啊，這間牛肉麵，我跟你講，它是三十幾年的老店了，湯頭濃得不得了，喝一口就停不下來，真的沒騙你。

**[24:58]**  
Let's see the second one, maybe.

**[25:04]**  
〔語音示範 2〕哎呦，真是〔某個奇怪的台語〕吼，你都在這裡吃什麼啊？台北最好玩的就是美食街啦，最近才去〔中間幾個字不清〕，天啊，這個夜市，什麼都... 〔講者中斷〕我不懂

〔講者〕Does that sound like Taipei? Kind of? Okay, let's see, maybe the third one?

〔語音示範 3〕哎呀，台北好吃的真的太多了啦！首先呢，一定要去那個牛肉麵，

**[25:34]**  
〔語音示範〕湯頭濃郁，麵條又 Q 彈，吃完那個全身暖呼呼的。接下來別忘了去吃個芒果冰。

**[25:42]**  
What do you think？ Which one？ First one？ First one. 〔重播〕啊，這間牛肉麵，我跟你講，它是三十幾年的老店了。〔講者〕I mean, sounds good to me, but in the end, you are the judges. So we'll go with the first one. And then once we've, you know, chosen our perfect voice, what we can do is

**[26:05]**  
We can copy this voice ID and we can then use it on the Gemini API to generate speech. We can also remix the voice. So if we were to say like, yeah, this is almost there, but I want to change maybe the tone to be a bit deeper, right? So we can actually go in and we can prompt and remix this voice as well. So if you haven't tried a Gemini TTS,

**[26:33]**  
Really, really cool. You can try it in AI Studio. You can design your own voices. If you speak Japanese, apparently the model is really good in Japanese as well. So do try that out. Really, really cool. Okay. And then lastly, so we have the audio understanding and we have the speech generation. And obviously we have all this multi-modal understanding as well. So now what we can do is we can put this into

**[27:03]**  
Native audio, real-time conversational voice agents. And so we recently launched Gemini 4 Live. And Gemini 4 Live Translate, you've listened to earlier. But so Gemini 4 Live is the model that's powering Gemini Live. So if you've talked to Gemini in the Gemini app, this is the underlying model that is powering this experience.

**[27:32]**  
The great thing for you as developers, this model is available as well on the Gemini Live API. So the Live API is a stateful WebSocket API where you can send in real time, you can send text, you can send chunks of audio as well as video frames to the model. The model can reason over it in real time and then respond back.

**[28:01]**  
And now what's really cool as well is that, actually I haven't updated the slides, I need to update this, but we can now actually orchestrate the model with a background reasoning model. So the problem with native audio models often is that the more reasoning that you put into the audio model itself, the slower it gets.

**[28:30]**  
And so you have this trade-off where you need to decide how much reasoning you're baking into the audio model itself versus orchestrating it with a text-based reasoning model in the background. And maybe let me show you this in the demo. So I think I need to stop this application. I have this running somewhere else.

**[29:02]**  
There we are. Okay, cool. So here in this application now we can connect to Gemini 4 Live here. And so we're going to start off with minimal thinking. So minimal thinking is just the native audio model doing the reasoning. But that means we don't have that much reasoning. So what we can do is...

**[29:40]**  
〔講者〕Can you change the background color to the blue of the Taiwanese flag?

〔模型〕I've updated the background color to the dark blue of the Taiwanese flag.

〔講者〕Actually, can you change it to the red of the Taiwanese flag?

〔模型〕No problem. I've switched the background to the red from the Taiwanese flag.

〔講者〕Okay, can you change it back to white, please?

〔模型〕The background has been changed back to white for you.

〔講者〕And now, can you draw an SVG of a bubble tea?

〔模型〕Here's a drawing of bubble tea.

**[30:16]**  
So what you can see here is the model is very quick, right? So things that don't require that much reasoning, you know, change the background color, just respond kind of very quickly, is very quick, right? Even drawing the SVG here, super fast. But, you know, to draw an SVG, you actually need quite a bit of reasoning. So as you can see, the SVG, not so good.

**[30:47]**  
So what we can do now is we can actually increase the reasoning effort, say to medium, and we can reconnect. And so now what we can do is... So what is happening now is that the audio model will actually see, oh, do I need more reasoning for complex tasks? And what it will do is it will then hand off

**[31:18]**  
that task to a text-based background reasoning model. And so what we can see now is, hey, can you draw an SVG of a bubble tea, please?

〔模型〕I can certainly help you generate that SVG graphic for you.

〔講者〕So what you can see now is, it responded immediately, but it responded... So in the background now, it handed off that SVG creation.

**[32:05]**  
〔講者〕You're allowed to clap.

〔模型，依另一份辨識稿補錄，與講者聲音交疊〕… SVG of a bubble tea cup with milk tea, tapioca pearls, ice cubes, a pink straw and a little smiling face. Let me know if you'd like any changes to the colors or style.

〔講者〕So this took a little while to create that SVG. So the SVG was being generated in the background by a background reasoning model. But in the real time, the native audio model was able to keep the conversation going.

**[32:38]**  
… and kind of narrate as it was doing that higher reasoning task in the background. And now we can see that this is actually a pretty nice bubble milk tea. So this is really, really cool Gemini 4 Live. Do try it out if you haven't. And obviously you can try it out here in AI Studio as well. And you can talk to it. You can share the camera. You can share your screen.

**[33:06]**  
It's really, really cool. Okay. Yeah. AI Audio Studio Specialized. So, this example app that I showed you with the tool calling for changing the background color, changing the SVG, that's also available on GitHub. So you can find it there. And then we also have coding agent skills. So no matter if you're using Antigravity or if you're using

**[33:36]**  
What else? Other coding agents. You can install these coding agent skills and it'll help your agents integrate the Live API, for example. Okay, finally, music. We heard a little bit of Lyria in the beginning already. We're going to skip this because I want to get to one more demo. So we have two music generation models. Lyria 3 Clip.

**[34:06]**  
The preview model for short 30 second clips. And then Lyria 3.5 is full length music generation. And so I have one more demo for you, which is the Live Jukebox DJ. And this is one of my favorite demos. So let's try this out one second. So this is Gemini Live orchestrated with the Gemini API to generate

**[34:37]**  
〔模型試者講些什麼後被中斷〕Wait, sorry, actually, we're here in Taipei. Can you please speak Taiwanese Mandarin to me while I speak English to you?

〔模型〕Oh, Taipei! Brilliant! 沒問題，我馬上換成台語。那你今天想聽什麼歌？有沒有特別的曲風還是歌詞想加進去的？趕快跟我說！

〔講者〕Yeah, can we get, like…

**[35:04]**  
〔講者〕… Taiwanese ’80s pop song style song about all the awesome AI builders in Taiwan?

〔模型〕哦，’80s pop Taiwanese style，讚喔！那個時代的感覺最棒了！你有沒有特別想提到哪幾位 AI 大神？還是特定的公司啊？

〔講者〕Just surprise us!

〔模型〕既然你都叫我驚喜了，那我就準備一首包你滿意的 80 年代台語 pop 舞曲，敬請期待

**[35:36]**  
馬上就要播出來囉

**[35:39]**  
Okay, so this is Gemini Live, which has a tool call to call the Gemini API to generate this song. So this is using Lyria 3.5, so it takes a bit longer, but it'll generate kind of full length.

**[36:02]**  
〔歌曲示範〕

**[36:21]**  
〔歌曲示範〕

**[36:40]**  
Yes, so, um, 謝謝你們 that was all from me. Thanks so much for having me. And yes, so this QR code is for the slides. So in the slides you can click on any QR code as well and it will take you to that link. So yeah, hopefully this was helpful and yeah, thanks for joining today. 謝謝

**[37:12]**  
接下來是 QA 時間，歡迎舉手提問

**[37:33]**  
Anyone has question? Otherwise, you know, if you don't want to ask the question at the whole audience, you can scan the QR code on the hammer. Yes, thanks for sitting somewhat in front. so doesn't have to run so far. Thank you.

**[37:56]**  
〔觀眾〕I was wondering, if there are several speakers in the audio, is the Decisions API able to tell which sentence belongs to which speaker?

〔講者〕Yeah, so there's different ways. Yes, I haven't tried this specific case, but Gemini audio understanding can differentiate

**[38:26]**  
between different speakers. So, what you can do is, so there's two ways. You could use Gemini Transcribe. So Transcribe actually has speaker diarization as well. So with the Decisions API, you kind of need to sort of decide which speaker is which. But the problem is that you can't really have reference audio

**[39:03]**  
on the Decisions API. So it would be able to say how many different speakers, for example. Is there one speaker, is there two speakers, three, four, more than four, kind of something like that. But I don't think, yeah, otherwise you would need to use Gemini Transcribe for speaker diarization. What's your use case exactly?

〔觀眾〕I don't know, just, I think…

**[39:38]**  
I don't know. I just think that would be a good idea.

〔講者〕Do try it out. I might try it out as well. But you might just need to see how you can set it up with multiple choice questions. Cool. Thanks.

〔觀眾〕I have a question. Does Gemini have the ability to cover a song?

〔講者〕No. So Unfortunately...Fortunately , it depends.

**[40:15]**  
Gemini API has quite a good amount of safety and copyright filters. So actually if you were to say, you know, create a song like Taylor Swift's style, even if you just reference a known artist, it might actually give you an error because of a safety policy. So, no,

**[40:44]**  
is the short answer. So you wouldn’t be able to closely replicate a cover of a copyrighted song. If you have uncopyrighted classical music, that works.

**[41:04]**  
Do we have time for one more? Who was first? I don't know. Yeah, you grab the one in the back first. Then you have more stairs.

**[41:20]**  
〔觀眾〕Hi, I'm just wondering, 〔聽不清〕 be able to detect if 〔疑指同一句話中混用不同語言〕, because, like, I guess when I use 〔產品名不清〕, they do that, like when they record meetings. I guess Gemini 〔聽不清〕 the Gemini notes, like the thing that transcribes Google Meet, is that…

**[41:45]**  
〔講者〕Gemini Transcribe in Google Meet itself, I'm not entirely sure which model that is using. So you're saying it's not working as well in Google Meet. Intermixing, gotcha. Yeah, I would need to check with the Google Meet team what exact model they're using. So I don't know exactly, but thank you for the feedback.

**[42:26–42:36]** 〔此段未辨識出文字〕

**[42:36]**  
Follow up if you send me a message on LinkedIn. Do we have time for 〔後半不清〕? No time? Okay, you can find me on X, Threads, LinkedIn. Just send me a message. I try my best to reply. Enjoy the rest of DevFest. Thank you.

**[43:02–43:09]** 〔此段未辨識出文字〕
