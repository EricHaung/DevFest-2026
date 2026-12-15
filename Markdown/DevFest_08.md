# 08 Demystifying Encryption on Android Vincent

DevFest Taipei 2026　｜　12 月 13 日　｜　38:57　｜　逐字稿第二輪校訂版

> 依前後文、現有投影片及不同辨識稿比對，疑難片段另做語音辨識。保留原語言及口語，部分句子依語意整理，未逐句核聽。時間碼為約略位置。〔〕為編註，推定內容不宜直接引用。

> 圖號依照片拍攝時間對應，並非換頁時間。

**[00:00]**　〈圖 0801〉  
〔麥克風試音〕

**[00:20]**  
Hello, hello. Hi everyone. Yeah, my name is Vincent and I'm from Bangkok, Thailand. I'm currently working as a lead consultant at a company called Thoughtworks. I'm also a Google Developer Expert in the Android category in the Bangkok region. My topic is going to be about encryption on Android and how…

〔校註　圖 0801 標示講者為 Aung Kyaw Paing（Vincent），任職於 Thoughtworks（Thailand）。〕

**[00:41]**　〈圖 0802〉  
…we can store the data securely for the user on the device, and what are the best practices around storing the data securely. So let's start the talk, right? So there are three types of encryption. When we talk about encryption, the first one is symmetric encryption. We use a single key to either encrypt or decrypt the data. This is used for data at rest, which means data that's stored on the device.

**[01:10]**  
And then the second one is called asymmetric encryption. This is for the data transfer between two devices, or between the device and your backend server. And in asymmetric encryption, we use a public and private key pair. We use the public key to encrypt, and then when the message is received on the server, the server uses the private key to decrypt the value. And the last one is hybrid encryption, because if you use asymmetric encryption only, the problem is that there's a limitation in the file size.

**[01:39]**　〈圖 0803〉  
As the file gets bigger and bigger, your payload gets bigger, it becomes very slow. So in real-world applications, we don't use asymmetric encryption only. We use hybrid encryption. Basically, we use both symmetric and asymmetric encryption for the message transfer. Because we are only going to talk about storing data on Android, we are not going to talk about the other two forms of encryption. I will share a blog post later about those two, if you want to read more about asymmetric encryption and hybrid encryption.

**[02:09]**　〈圖 0804〉  
But for this talk, let's focus only on symmetric encryption, because we are only going to use a single key to encrypt and decrypt. So a little bit of history into symmetric encryption and storing data on Android. Actually, this is not something very new. It has been around since 2019, when Google released a library called Jetpack Security Crypto. We call it JetSec Crypto for short. And then in 2021, it became the first stable version.

**[02:40]**  
And then a weird thing happened in 2023. They released version 1.1.0-alpha06, but there was no more update after that. No more news, no more updates. Google just went very quiet and very silent. And then out of nowhere, last year in May, they announced that this library is deprecated, meaning they are no longer going to make any bug fixes, no patches. It's just going to be unmaintained in the future. But the problem is, if you use the latest version of Jetpack Crypto, you will see a lot of crashes happening on your device.

**[03:12]**　〈圖 0805、0806、0807〉  
And this is one of the top crashes for our application. I think number one and number two are these two crashes happening. And this is happening because of the Jetpack Crypto library. Of course we were waiting for Google to fix this bug, but they never fixed it. They said they are not going to maintain it anymore. So that means we have to do it ourselves. So right now, if you're going to fix this problem, if you're using Jetpack Crypto still in your application, there are three ways you can fix it. The first one is the community fork. This one is made by one of the

**[03:42]**　〈圖 0808〉  
GDEs, I think from Europe. And he basically made a fork of the Android Crypto library. And then he said that he was going to keep maintaining this in the future. So if you don't want to make any big changes, you can just copy this library into your code, and you can keep using this library going forward. And the second solution is, if you don't need to use SharedPreferences or a database, and if you're using only DataStore, Google released a new library called DataStore Tink.

〔校註　圖 0807 顯示社群維護的專案為 ed-george/encrypted-shared-preferences。〕

**[04:10]**　〈圖 0809〉  
I think this one was released like only two or three months ago, in version 1.3.2. So you can use DataStore Tink to also provide the encryption for the data being stored on the device. But for my particular use case in my team, we don't want to use just another library again. Because the problem with using another library is, what if Google in the next two years says, “Hey, I don't want to maintain DataStore encryption anymore”? We'll have the same problem again in the future. So we want to make a foolproof solution, right? If something happens again in the future, we want to have full control over it,

**[04:42]**　〈圖 0810〉  
so that we can go and fix it immediately or as soon as possible. So we started looking into how we can reverse engineer the code, like what's going on inside the Jetpack Crypto library. And then we want to see if we can try to reverse engineer it and see what's happening in there. So if you look inside the Jetpack Crypto code, Jetpack Crypto is actually a wrapper on top of a library called Tink. Tink is also another cryptography library made by Google. But Tink is more for Java, and Jetpack Crypto is more for Android.

**[05:15]**  
And if you look inside Tink, Tink is also a wrapper on another library called Java Security Package. We call it JSP〔沿用講者圖 0817 的縮寫〕 for short. So JSP is a part of the core Java API. So if you're using either JSP or Tink, you can use it across any JVM, right? Not just Android. You can use it for Spring Boot, or you can use it for a Kotlin backend, Ktor as well. So let's take a look inside what Tink is doing. Oh, actually, Tink is not just for Java.

**[05:46]**　〈圖 0811、0812〉  
Tink also supports other libraries like C++, like Go. And if you have backend developers in here, it also supports stuff like AWS Key Manager, Google Cloud Key Manager as well. And the foundation of Tink is actually built on Tink primitives. You can think of a primitive as the algorithm that you're using to either do encryption or decryption. You can read more about the key concepts later in this link, but for our use case, for storing data on Android, we only care about these two values.

**[06:22]**　〈圖 0813、0814〉  
The first one is authenticated encryption with associated data, called AEAD. And then there's a deterministic version of it called deterministic AEAD. We don't need to use other things like streaming, hybrid here. They are more about message transfer between two devices. For our use case, we are only going to use these two keys. So what's the difference between these two AEAD algorithms, right? The first one, the default version, is non-deterministic encryption. So in non-deterministic encryption,

**[06:54]**　〈圖 0815〉  
every time we encrypt a plaintext, the same plaintext will always give a different cipher result. But if you decrypt the cipher value, you get the same plaintext again. The opposite of that is deterministic encryption. In deterministic encryption, every time you encrypt the plaintext… Sorry, in deterministic encryption, the opposite is that every time you encrypt the plaintext, it will always give you the same cipher result. And most of the time we don't want to use deterministic encryption because

**[07:37]**  
if it produces the same result all the time, right, the attacker can basically do pattern recognition. If they look at the database and the same value is used across multiple places, they can figure out what these values are. So for example, right, in my database, if I have a column for a Boolean value, true or false, if I can figure out the true value, I can easily figure out what false is, because the same cipher is going to be repeated in my database. But in non-deterministic encryption, they prevent this problem

**[08:08]**  
by basically using something called a nonce. It's like a random value generated along with the plaintext, and the same plaintext can never be encrypted again with the same random value. If you try to do it again, the algorithm will throw an error.

**[08:24]**  
So by doing this, you get a different cipher all the time. Every time you encrypt, you get a different ciphertext. So it's very impossible for an attacker to guess your value. But of course, this doesn't mean that deterministic encryption is not useful.

**[08:41]**  
If you have a table in your database and that's going to be queried by plaintext, for example, right, if I'm a user, I search for, like, Alice. I need to make sure that Alice always has the same value in the database. Otherwise, I won't be able to query that value anymore.

**[08:56]**  
So every time you see a key, a key like a primary key or like a query key in your database, you need to make sure that it's encrypted with deterministic encryption. So in short, these are the two things you need to remember. The first thing is, if it's for the query,

**[09:11]**  
then you can use deterministic encryption. For everything else, you can use non-deterministic encryption. And it's very important that you don't share the key for these two encryption methods, because it's very easy to predict the key for deterministic encryption. So even if the key for deterministic encryption is leaked, your other data is still safe by using a different key for that. So we don't want to share the key, and we want to store two different keys. Right, so let's look at the codebase of Tink.

**[09:43]**　〈圖 0816〉  
So if you want to use Tink in Android, right, the first thing you have to call is AeadConfig.register(). Most of the time this will be called in Application.onCreate() here. And then if you're using Tink, there's an extension library called Tink Android that you can use, which has this very easy builder pattern. So here, the first thing is that we're going to use a key template. For deterministic, sorry, non-deterministic encryption, the algorithm that we're going to use is AES-256 with GCM mode.

〔校註　圖 0816 的範例用了 AndroidKeysetManager.Builder() 和 AeadKeyTemplates.AES256_GCM。〕

**[10:13]**  
AES is the key algorithm, and then 256 is the size of the key. The key size is going to be 256 bits. And then GCM is kind of like an operation mode that you can use for non-deterministic encryption. I'm not going to go into details here because it will take a lot of time to explain what this algorithm does and what the mode does. But you can remember that this is kind of like a standard encryption algorithm that you use for non-deterministic encryption. The main thing is this here, where I'm saying, “Hey,

**[10:44]**  
after you generate the key, I want to store the key in a file called keyset_pref, under the name keyset_name.” And then you generate the KeysetHandle. After that, you can just call getPrimitive, and you can get an instance of the AEAD encryption algorithm. Same thing you can do for deterministic encryption. You call deterministic AEAD instead of normal AEAD. But for the algorithm for the deterministic one, we're going to use AES-256, but this time it's SIV mode, which stands for

**[11:14]**  
Synthetic Initialization Vector. Basically, SIV is what we call “nonce misuse-proof,” which means that it allows the same random value to be used over and over and over again. So this basically makes sure that the same cipher is produced for the same plaintext. But the important thing here is, because we don't want to share the key, we are giving a different name for the deterministic key here. But you can still save it in the same file, because this is essentially a preference file.

**[11:47]**  
After that, you can call encrypt and decrypt anywhere in your Android app. So if you want non-deterministic encryption, you call aead.encrypt or decrypt. If you want deterministic encryption, you can call deterministicAead.encryptDeterministically or decryptDeterministically. And if you look at the code here, there's a second parameter called AAD. So AAD stands for additional authentication data. So what this AAD does is, when you encrypt a value, you provide a plaintext

**[12:16]**  
plus this authentication data. You want to receive the ciphertext. But if the same cipher is decrypted again with a different authentication ID, sorry, data, it will throw an error. I think it will throw a java.security error, so your app will basically crash. Oops, sorry. So this is very useful if you are storing the data associated with a user, because after you log in to the account, you can get the user ID, a unique ID, and then you can tie that unique ID to your data. So if somehow the data leaks,

**[12:46]**  
it is still safe because there's no way for other people to figure out this unique ID being used here. It is also very useful if your app is in a multi-user environment, meaning, like, many users can log in at the same time. In that case, you save this one piece of data with one ID, other data with another ID. So there can never be a case where this data is being leaked to one another in the app. Right, so then the question is, where are these crashes coming from, right? Seems like the code is very simple, straightforward, only ten lines of code.

**[13:20]**  
What's going on here? Why is Jetpack Crypto crashing with a lot of these errors? And if you really look at the crash log in more detail, that crash actually comes from something called MasterKey, right? You can see here that it's coming from readMasterkeyDecryptAndParseKeyset in AndroidKeysetManager. And for the second crash, you can see that it's coming from MasterKeys.generateKey. So it seems like it's not really related to Tink. So what's going on here? What is MasterKey?

**[13:48]**  
The previous example I showed earlier is a very straightforward way to do encryption on Android. The problem, or more like the drawback of this solution, is that the key for Tink is being stored as plaintext inside SharedPreferences. So there might be a concern that if this key is somehow leaked, then it's very easy to decrypt information. So in Google's approach, they go one step further in the Jetpack Crypto library. Instead of storing the Tink key as plaintext,

**[14:18]**  
they encrypt this Tink key again with the Android master key. So this Android master key is what we call a hardware-backed key, which means it comes from the hardware, from the security chip. In Pixel, you have, like, Titan M2. In Samsung, I think it's called Knox Vault. The idea is, most modern devices have this hardware security chip. So the way this works is that every encryption that happens in the hardware chip is isolated in the chip.

**[14:49]**  
So basically this is never loaded into your memory or onto your CPU. Nothing is loaded into your runtime. It all happens inside here, and it only gives you the output after it's finished. So this means it's impossible for a hacker to attack unless they pull the chip out of the hardware itself, right? So by using this master key, they encrypt the Tink key with the hardware key, and then they store the encrypted key in the app. So they don't store that key as plaintext.

**[15:19]**  
And if we want to replicate this function for our application, it's also very straightforward. This is the code to generate a key from the master keystore. The first thing is the key alias. You have to give a name to your key. And don't worry about this key being reused in different applications. So for example, right, if I say my key name is ABC in my app, if another person has another app using ABC, it's fine, because this key is only unique to your application.

**[15:49]**  
So even if you share the same name across different applications, the key is not being shared. You just need to make it unique inside your application. And then this is from the Java Security API, the JSP package. So you call KeyGenParameterSpec, you give the name here, and then because we are using symmetric encryption, we want to use the key for both decryption and encryption. If you're doing asymmetric encryption, you generate a public key with only the encrypt purpose, and you generate a private key with the decrypt purpose.

**[16:19]**  
But because we're using symmetric encryption, we're going to do both decryption and encryption. Same thing here. I'm telling it I want to use GCM, key size 256, no padding. And then I'm telling it that the algorithm is going to be AES. Same thing, right? AES-256-GCM. And then the important thing here is this one. So this is the provider name for the cryptography library.

**[16:42]**  
So for Android, Android already bundles something called Android Keystore, which is the hardware key that I mentioned earlier. So I'm telling it, “Hey, I want to get a key for AES encryption, 256-GCM, but get it from the hardware keystore.” After that, I just do the initialization with the parameter, generate the key, and that's it. You get a key from the Android master keychain. And the second time we launch the app, we need to make sure that we don't regenerate the key. So we can check like this. If the key already exists, we skip it.

**[17:10]**  
Otherwise, we can call the code from earlier to generate a new key for us. After that, to integrate that with the Tink library, Tink has this very useful function called master key URI. So you can just pass in Android Keystore and then the key name here. And that's it. Tink will automatically handle encrypting the Tink key with the master key, given the URI that you give it, and then it will store the encrypted key in the preferences. So if we go back to that crash earlier, right, that crash actually comes from this place.

**[17:44]**  
This has nothing to do with Tink. It's coming from the Android master key itself. But the problem is that all of this code is a part of the Android API, so we cannot go and fix anything in the code, because we don't have any control over what's going on in here. Especially, we don't have any control over this Android Keystore. So then we started asking questions in my team, like, “Hey, why do we even use that master key, right? What is the risk if we don't use it?” And the funny thing is, if you look at the Tink documentation for AndroidKeysetManager,

**[18:16]**  
they actually said, “Don't use the Android Keystore because it's unreliable and it can crash.” So this is like classic Google behavior, right? The Google Android team is doing one thing differently, and then the Google Tink team is doing it differently. And they even go on to explain to you why this is pretty much safe to do, because starting from 2020, most of the devices running the Android OS already support encryption by the OS.

**[18:42]**  
So it's very impossible for a hacker to access the key, even if the key is stored as plaintext. So how does Android OS give us an out-of-the-box solution for encryption? So starting with Android 4.0, I think 4.0 was like 15 years ago, a very long time ago, they had an encryption method called full-disk encryption. So in FDE, all of your app's internal storage is encrypted with a single key provided by the OS. This is very risky because if that key is leaked somehow

**[19:14]**  
by another app, they can use that key to decrypt your entire application, any application on your phone. So in Android 7.0, they switched to something called file-based encryption. And in file-based encryption, you can imagine it like every application has its own unique key. So if another app leaks the key somehow, your app is still safe. You're not going to be affected by another developer or another app. And starting from Android 10.0,

**[19:43]**  
Android now enforces FBE to be supported across all the forks of the Android OS. So if you're using Samsung, Huawei, it doesn't matter. FBE has to be supported in Android OS now. So really, you don't really need your own encryption, actually. You just need to update the minimum SDK to target Android 10, because we know for sure that starting from Android 10, the OS will enforce encryption on the internal storage of the app directories.

**[20:15]**  
And you don't have to worry about other applications accessing the information as well, because Android apps function in an environment called a sandbox. So every app has its own little environment. Unless you explicitly expose that information through the Content Provider API, it's impossible for someone to access the data. Like, another app cannot access the data at all. So in reality, we don't really actually need all this code. You can just delete this code from here. So, the Jetpack Crypto…

**[20:43]**  
And we don't need to provide this master key URI as well. We can just do the key template, SharedPreferences, and then we can save it as plaintext, right? We don't need to rely on the master key, assuming that we target a minimum SDK of Android 10. And the cool thing about DataStore Tink is, when I actually looked into it to see if it had the same issue, the difference with Jetpack Crypto is that in the Jetpack Crypto library, Google wrote it in a way that you have no control over the key generation. It all happens under the hood, like, inside the library.

**[21:15]**  
But DataStore Tink is not like that. It basically only accepts an AEAD inside Tink, sorry, inside DataStore. All the key creation is manually done by the developer. So we can still use DataStore Tink without that master keystore encryption to support encryption, but without the crash happening.

**[21:31]**  
So my recommendation is that if you really think you need encryption, you can use Google's DataStore Tink without the master key creation, because the master key can be very flaky. It can be unreliable.

〔校註　圖 0817 和錄音都提到「without Master Key creation」。這是講者在 20:43 所述前提下的建議。〕

**[21:47]**　〈圖 0817〉  
Or if you're using a database like a SQL database, SharedPreferences, or any other kind of storage method like file storage, you can use either Tink without the master key, with the code I shared earlier, or you can use the Java Security API, the JSP API〔圖 0817 原文為 Java Security API (JSP)〕, directly. Right, so let's go back to this problem, right? So when I presented this solution to my team members, one of the two questions I got, the most common questions that I got…

**[22:19]**  
So the first question is that if I store it in plaintext, right, even though I'm saying that there's Android OS encryption and all of this, if hackers somehow get root access to the device, right, they can access all the internal directories, they can decrypt the internal directory and see all the information. So doesn't it mean it's risky, right? Because if they can access the plaintext key, they can decrypt our app easily. But two things with that. The first thing is that for a hacker to get root access, the first thing they need to do is to unlock the bootloader in your Android OS.

**[22:50]**  
And if they unlock the bootloader, Android OS automatically deletes all of the internal directories. All the app information, all the app data will be deleted. And yes, of course, there are some edge cases. For example, LineageOS is a very popular fork of Android. They require an unlocked bootloader to function. So in that case, there's nothing really we can do, because if a user uses some very power-user features on LineageOS, they should already be aware of the risks that come with this OS.

**[23:16]**  
And then we also talked about using root detection. Like, can we detect root in that case? And if we detect that the device is rooted, can we just delete all the data ourselves? And for me, I don't really like this kind of root detection because I'm a believer in owning your hardware. If you buy a phone, I feel like you should own your phone a hundred percent. So I feel like root detection is going against that principle. So for me, I wouldn't really recommend using root detection. Sometimes it will even brick the user's device.

**[23:45]**  
And the problem, I really like this quote as well, from one of the blog posts, is that the problem with God mode is that they are God, right?〔引述按語意整理〕 If the hacker gains God mode, which is root access, then they can just tell this detection that, “Oh, I'm not using root,” and there's nothing we can do about it, because they have full control over the device. And the second question that I also get when I present this solution is that, okay, if we're storing it in plaintext, and if somehow they still get access to it, then…

**[24:14]**  
they can decrypt the app. So why are we even doing encryption at that point, right? It doesn't make sense to do encryption anymore. And I think the short answer to that is yes, we don't need encryption for data storage on the device. What I mean by encryption is that we don't need to provide our own solution for encryption for the data at rest. I think what Google also realized in the process is that the existence of the Jetpack Crypto library, DataStore Tink, all of these encryption libraries, implies that Android was not secure, right? But as we learned earlier, it's not really true.

〔校註　這裡談的是 app 是否需要另做一層靜態資料加密。講者在 20:43 提到前提是最低支援 Android 10，25:18 又補充了受法規限制的情況。〕

**[24:46]**  
Because starting from Android 10, the OS enforces encryption on the internal app directory. So there's actually no security flaw in the Android OS system. And the second problem, which is even worse, is that people start to assume that, “Oh, if I use this Tink library, if I use the Jetpack Crypto library, my data is secure.” So what they do is, they start storing more and more user information on the device. So this is not something that we want, because the more sensitive information is stored on the device, the more risky it is for someone to lose their information.

**[25:18]**  
But of course, I understand that some of the sectors, like the financial sector, for me, I'm working in the flight sector, so these sectors still have legal reasons, legal requirements. So in that case, it makes sense for you to still provide your own encryption out of the box, because there's nothing really you can do about the legal requirements. So in that case, maybe just do that Tink encryption I showed earlier, just to comply with the legal requirements. But of course,

**[25:46]**  
I got some other recommendations as well. Instead of doing encryption and wasting time on this, what I recommend instead is these three things. The first thing is to think in a way that, okay, can I make my system in a way that I don't need to store any sensitive information on the device? Can I store it on the backend instead? Because the backend is something that's fully in our control. If something happens, we can go and patch it really quickly. But on the front end, it's in the user's control.

**[26:14]**  
So there's very little that we can do to make our data secure. But if for some reason you cannot avoid storing sensitive data on the device, try to have a short lifespan, right? Don't just store the data and leave it forever. Maybe give it a few weeks, or maybe a month at most, and then you can use something like a worker to periodically clean the data. Like maybe every 24 hours, you're trying to clean the data. And you can also clean the data if you think it's no longer necessary, right? For example, if the user logs out, it doesn't really make sense for us to store the data anymore.

**[26:45]**  
So we can clean the data that's no longer relevant in that case. The third feature, another very useful feature that you can develop, is a remote wipe. You might see this in a platform like Netflix, Spotify, or any other media application. You can log in to the web console and you can say, “Hey, I lost my device. This is not me anymore. Can I sign out from here?” By doing this, if my device has an internet connection, it will automatically receive the message and it will delete the information in the app. So features like this, like cleaning with a worker and a remote wipe feature,

**[27:18]**  
they are more useful and they are more secure than doing the encryption on the device.

I think I got some time for questions and answers. Otherwise I'll wrap up my talk. Any questions? No questions? It's okay, I'll finish my talk. Give me a second.

〔主持人〕有人有任何問題要詢問的嗎？好，那我們再次感謝講者帶來的精彩議程。〔掌聲〕

〔Vincent〕Sorry, so let me wrap up really quick. If you want to see the code that I shared in the slides, you can scan the QR code and go to the GitHub page.

**[28:05]**  
In this example, I have three ways to do this. The first way is Tink encryption. The second way is Tink with a master key. And the third way is to do it without Tink, like with a raw, very low-level Java API. And the second one is, if you're interested in more about the end-to-end exchange between the Android device and your backend server, I have a blog post written here. This also uses Java's security provider, JSP, to implement this in Android.

**[28:36]**  
And the last key takeaway is, always remember that security on the front end is a security flaw. Because the front end is an environment that we cannot trust, we should never think that our security should be on the front end. Our security features should always be on the backend. And try to store data on the backend instead of storing it on the front end. I think I still got ten minutes, so I can go to the codebase and give you more technical details.

**[29:02]**  
All right, so this is the GitHub page that I shared earlier. And if you want to do this without Tink, this will be very technical, so please bear with me. So this is encryption that I implemented with the Java Security API without using any library. So this means you can use it across any Android OS. You have no dependency on any third-party library. So in here, to generate a key without using Tink, you can do it through this API. The first thing here I'm telling it is that I want to add a provider called Conscrypt.

**[29:30]**  
So Conscrypt is the Android-provided security provider. We used to use something called Bouncy Castle. I think from Android 12, Bouncy Castle is deprecated, and now we have to use a new one called Conscrypt. So Conscrypt is more optimized for Android OS. So you can only use this Conscrypt for Android OS, not for other JVMs. But Bouncy Castle, you can use it across any other Java virtual machine.

**[29:57]**  
And then the key creation happens here. So the same thing as you've seen before, we call the KeyGenerator with the instance and the algorithm here, with the provider name. So what is the algorithm that we are using here? Same thing, as before. You see, we're using AES, and the key size is going to be 256. For the non-deterministic key, I'm using AES-256, sorry, 256-GCM with no padding here.

**[30:23]**  
And this is the authentication tag size, which is for the additional authentication data that I mentioned earlier. So all that additional authentication data will be compressed to 128 bits in our cipher value. And because of GCM, you have to use an initialization vector, which is the nonce that I mentioned earlier. This is a random value that is going to be used for non-deterministic encryption. So we always use 12 bytes for the IV because…

**[30:51]**  
there are some cryptographic reasons why it's done this way. If you're interested, you can check this Stack Exchange for more detail in here. But the idea is that if you use 12 bytes, it's a lot more performant. It's a lot faster to do it with 12 bytes. And for deterministic encryption, I'm using GCM with SIV, which I mentioned earlier stands for Synthetic Initialization Vector. And the idea is that with SIV, it will combine, it will generate the IV by using the key plus your plaintext.

**[31:20]**  
So it will always be the same IV being used in this algorithm. Right, so let's scroll down to how the encryption works. So if you want to encrypt, oh, sorry, for the key generation, yeah, this is all the key generation happening here. I'm using 256 as the key size, and then I'm storing the key in a file. Instead of storing it in SharedPreferences, I'm storing it as a file inside the app directory. And for the encryption itself, this is how we do encryption. We call Cipher. This is from the Java API again. And then we use this transformation that I mentioned earlier,

**[31:52]**  
the algorithm AES-256-GCM, and the provider is going to be Conscrypt. The first thing is, we randomly generate a set of data in the size of 12 bytes, as I mentioned earlier, 12 bytes for the IV. So we basically populate that with random bytes here. And it's very important to use SecureRandom. There are two kinds of random in the Java API, normal Random and SecureRandom. Because we're dealing with encryption, we have to use SecureRandom.

**[32:23]**  
All right, and then you generate a parameter spec. We call this the auth tag size in bytes, which is 12, sorry, one second, sorry, I forgot. 128 bits, which I mentioned earlier, the auth tag. So I'm telling it, “Hey, for the authentication tag, I'll use 128 bits, and then I'll put the initialization vector here.” And then because we're doing encrypt, we call it ENCRYPT_MODE. And then that's it. If you have AAD, you can also call updateAAD and provide this additional authentication data into the cipher as well.

〔校註　講者在這裡改口。前面說的 12 bytes 是 IV 的長度，這裡說的 128 bits 是 authentication tag 的長度。〕

**[32:52]**  
After that, you call doFinal, and it will produce the cipher for you. And for storage, we always prepend, or we can prefix or suffix the cipher with the IV, the random IV that I generated earlier. For decryption, the same thing happens. We call the Cipher instance here again, and the first thing we do is that we pull the initialization vector, the random IV that I generated earlier, from the ciphertext. After that, you copy the range for the cipher value itself,

**[33:24]**  
and then you do the decrypt here. Same thing again, we do updateAAD here. But for deterministic encryption, we don't need to generate the random key. So we can just pass this byte array and the algorithm itself will automatically generate it under the hood for us. So same thing here. We don't need to do random byte generation. We just pass the byte array as an empty array, and it will automatically populate it for us. And for the EncryptedSharedPreferences itself, this is how it actually works. Let me scroll to the top.

**[33:58]**  
So the first thing is, because when we store the cipher value, the cipher value is always going to be in a byte array, we need to understand what the data type is. Otherwise, we don't know what data this cipher value needs to be decrypted into. So we declare an enum called DataType, because we support all the primitive types. We have integer, float, long, Boolean, string and string set. But it's very straightforward for Boolean, float and integer. You just put an integer in the ByteBuffer.

**[34:27]**  
We pass the ID of the data type as the first value, and then we put either one or zero. Same thing for float and integer, right? We always put the data type first, and then we follow with the actual value afterward in our cipher.

And the unique thing here is the string set. Because it's a list of strings, we also need to understand how much length each string has. Because it will produce a very long cipher for the entire list, we need to know where to cut the cipher off. So to do that, we have the total bytes calculated here. Basically, the total bytes here is the data type,

**[34:59]**  
plus the length of the data, and then the actual string data afterward, cipher afterward.

Right, and then this is how you can decrypt the value again. I'm going to skip this. This is very straightforward, one line of code. Sorry, let me go here. So to put the encrypted value, we just do encryption, and then we pass the value into the array, and then we pass the file name here, and that's it. And because we need to store a string in the file, we can't just store it as byte information. So we also encode it with Base64 as well.

**[35:42]**  
And the magic actually happens at decrypt, as you can see here, right? The first thing we do is that we decode it again with Base64, and we get the cipher bytes afterward. And then we call decrypt on this function here, and then we wrap this buffer. And the first thing we get is the data type. What's the data type of this cipher value? And depending on the buffer, if it's integer, float, long, Boolean, very easy, you just parse the data like this. But for a string set, again, because we need to slice the information

**[36:12]**  
from the very long ciphertext, we get the integer for the string length, and then we use the string length to slice our ByteBuffer. Only then do you get the actual value. After that, you get that value by decoding it into a UTF-8 string, and then you add that into the list of strings. And that's it. So that's how all that code works under the hood. If you have some time, please scan the QR code and check it out later. It might be very useful for you to understand how it actually works under the hood. So yeah, that's it for my talk. Thank you very much.

**[36:43–37:08]** 〔掌聲，接著是現場走動和收拾物品的聲音。〕

**[37:08]**  
下一場議程將在 3 點 20 分的時候開始。

**[37:11]**  
〔演講已結束，餘下為場內交談與走動聲。〕
