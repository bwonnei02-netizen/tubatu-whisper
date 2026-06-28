const admin = require("firebase-admin");

const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();
const messaging = admin.messaging();

const MESSAGES = {
  yeonjun: {
    ar: ["يونجون: أنت لست عبئاً، حتى لو ظننت أن العالم يكرهك ♡","يونجون: شعاري هو كن الوحيد، وليس الأول ♡","يونجون: أنت محاط بناس جيدين لأنك إنسان جيد ♡","يونجون: سعادتك تأتي أولاً ♡","يونجون: طالما قمت بما بوسعك، لا يوجد شيء أروع من هذا ♡","يونجون: أنت لست عبئاً، وأنت ثمينة بالنسبة لي ♡","يونجون: فقط كوني صادقة مع مشاعرك ♡","يونجون: هل أنت كهرباء؟ لأنك أنرت حياتي ♡","يونجون: لن يتغير أي شيء إذا لم تتحركي، من المهم أن تحاولي ♡","يونجون: أنتِ لستِ عبئاً على هذا العالم، من فضلك كوني سعيدة ♡","يونجون: ستعيش لمرة واحدة فقط لذا عش بدون أي ندم ♡","يونجون: الحياة لن تكون ممتعة إن كانت سهلة، دعونا نحاول الاستمتاع بأنفسنا ♡"],
    en: ["Yeonjun: You are not a burden, even if you think the world hates you ♡","Yeonjun: My motto is be the only one, not the first ♡","Yeonjun: You're surrounded by good people because you're a good person ♡","Yeonjun: Your happiness comes first ♡","Yeonjun: As long as you did your best, there's nothing greater than that ♡","Yeonjun: You are not a burden and you are precious to me ♡","Yeonjun: Just be honest with your feelings ♡","Yeonjun: Are you electricity? Because you lit up my life ♡","Yeonjun: Nothing will change if you don't move, it's important to try ♡","Yeonjun: You are not a burden to this world, please be happy ♡","Yeonjun: You only live once so live without any regrets ♡","Yeonjun: Life won't be fun if it's easy, let's try to enjoy ourselves ♡"]
  },
  soobin: {
    ar: ["سوبين: أعتقد أن تكون سعيداً هو أفضل طريقة للانتقام ♡","سوبين: شخص واحد يحبك هو كافٍ بالفعل ♡","سوبين: لا تقلق بشأن السرعة، ثابر! ♡","سوبين: لقد قمتِ بعمل جيد اليوم ♡","سوبين: سعادتكم هي سعادتي ♡","سوبين: إنه مجرد يوم سيئ وليست حياة سيئة ♡","سوبين: أؤمن بأن جهودك يوماً ما ستعود إليك ♡","سوبين: لا بأس بالبكاء، لقد عملت بجد اليوم ♡","سوبين: خيارك هو الجواب الصحيح ♡","سوبين: لنكن سعداء معاً دائماً ♡"],
    en: ["Soobin: I think being happy is the best form of revenge ♡","Soobin: One person who loves you is truly enough ♡","Soobin: Don't worry about the speed, keep going! ♡","Soobin: You did a great job today ♡","Soobin: Your happiness is my happiness ♡","Soobin: It's just a bad day, not a bad life ♡","Soobin: I believe your efforts will come back to you someday ♡","Soobin: It's okay to cry, you worked hard today ♡","Soobin: Your choice is the right answer ♡","Soobin: Let's always be happy together ♡"]
  },
  beomgyu: {
    ar: ["بومقيو: إذا تحملت الأيام الصعبة مع القليل من الصبر، سوف تبتسم وتلمع ♡","بومقيو: رجاءً كلوا كثيراً ولا تفوتوا وجبات الطعام ♡","بومقيو: إذا تمسكتم باستمرار سيظهر شيء أفضل ♡","بومقيو: جامل نفسك بأنك عملت بجد اليوم ♡","بومقيو: توقف عن البحث عن السعادة في نفس المكان الذي فقدتها فيه ♡","بومقيو: أتمنى أن تتمكني من الصمود لفترة أطول قليلاً، أحبك ♡","بومقيو: الاكتئاب ليس شيئاً تخجل منه، إنه ليس خطأك ♡","بومقيو: كل شخص لديه سرعة مختلفة، لا تستسلم ♡","بومقيو: إذا تحملتم هذه اللحظات سوف تأتي السعادة وتجدكم ♡","بومقيو: أنا هنا من أجلك ♡","بومقيو: بعد مرورك بأحلك الأوقات مع القليل من الصبر سوف تضيء مجدداً ♡"],
    en: ["Beomgyu: If you endure the hard days with a little patience, you will shine someday ♡","Beomgyu: Please eat a lot and don't skip meals ♡","Beomgyu: If you keep holding on something better will appear ♡","Beomgyu: Compliment yourself for working hard today ♡","Beomgyu: Stop looking for happiness in the same place you lost it ♡","Beomgyu: I hope you can hold on a little longer, I love you ♡","Beomgyu: Depression is nothing to be ashamed of, it's not your fault ♡","Beomgyu: Everyone has a different pace, don't give up ♡","Beomgyu: If you endure these moments happiness will come and find you ♡","Beomgyu: I'm here for you ♡","Beomgyu: After your darkest times with a little patience you will shine again ♡"]
  },
  taehyun: {
    ar: ["تايهيون: البكاء لا يعني أنكِ ضعيفة ♡","تايهيون: كل نمو له معاناته الخاصة ♡","تايهيون: أنتِ وُلِدتِ في هذا العالم وأنتِ شخص ثمين ♡","تايهيون: لا تقارن نفسك بالآخرين بل قارن نفسك بنفسك السابقة ♡","تايهيون: لا بأس بالبكاء، لا بأس بعدم كونك بخير أحياناً ♡","تايهيون: بينما يحلم الآخرون، أنت هنا تحاول جعل الحلم حقيقة ♡","تايهيون: أحياناً عندما نعتقد أننا في وضع سيئ، فهذا يعني أننا في طريقنا للتحسن ♡","تايهيون: لا يوجد شيء أكثر أهمية طالما أنا معكم ♡","تايهيون: حتى ولو كانت السماء مبلدة بالغيوم، فهناك سماء زرقاء دائماً خلف تلك الغيوم ♡","تايهيون: حتى لو لم يكن يومك جيداً لا يزال هناك غد وسيكون أفضل ♡","تايهيون: لقد ولدت في هذا العالم وأنت غالٍ، اجعل أولويتك هي السعادة ♡"],
    en: ["Taehyun: Crying doesn't mean you're weak ♡","Taehyun: Every growth has its own struggles ♡","Taehyun: You were born into this world and you are a precious person ♡","Taehyun: Don't compare yourself to others but compare yourself to your past self ♡","Taehyun: It's okay to cry, it's okay to not be okay sometimes ♡","Taehyun: While others dream, you're here trying to make the dream a reality ♡","Taehyun: Sometimes when we think we're in a bad situation, it means we're getting better ♡","Taehyun: There is nothing more important as long as I'm with you ♡","Taehyun: Even if the sky is covered with clouds there's always a blue sky behind them ♡","Taehyun: Even if today wasn't good there's still tomorrow and it will be better ♡","Taehyun: You are precious, make happiness your priority ♡"]
  },
  kai: {
    ar: ["كاي: كن واثقاً بنفسك! مجهودك لن يخونك ♡","كاي: لقد عملتم بجد ليومكم ♡","كاي: آمل أن تتحقق جميع أهدافكم ♡","كاي: لا بأس بأن لا تكون بخير ♡","كاي: لا تستسلم، ابهج نفسك وتحدث إلى شخص ما ♡","كاي: ابتهجي، الأسوأ قد انتهى وهناك أشياء كثيرة جيدة قادمة ♡","كاي: أنت عملت بجد أكثر من أي شخص آخر ♡","كاي: أنا سوف أرسل لكم السعادة مع ابتسامة من بعيد ♡","كاي: سنتخطى كل هذا، وكل شيء سيكون بخير ♡","كاي: لا تستسلم أبداً، آمن بأنك تستطيع القيام بذلك! فايتينغ! ♡"],
    en: ["Kai: Be confident in yourself! Your efforts won't betray you ♡","Kai: You've worked hard today ♡","Kai: I hope all your goals come true ♡","Kai: It's okay to not be okay ♡","Kai: Don't give up, cheer yourself up and talk to someone ♡","Kai: Cheer up, the worst is over and many good things are coming your way ♡","Kai: You worked harder than anyone else ♡","Kai: I will send you happiness with a smile from afar ♡","Kai: We'll get through all of this, and everything will be okay ♡","Kai: Never give up, believe that you can do it! Fighting! ♡"]
  }
};

const NAMES = {
  yeonjun: "Yeonjun 🦊",
  soobin: "Soobin 🐰",
  beomgyu: "Beomgyu 🐻",
  taehyun: "Taehyun 🐱",
  kai: "Kai 🐧"
};

async function sendWhispers() {
  const snapshot = await db.collection('users').get();
  if (snapshot.empty) {
    console.log('No users found.');
    return;
  }

  const now = Date.now();
  const batch = [];

  snapshot.forEach(docSnap => {
    const data = docSnap.data();
    const nextSend = data.nextSend || 0;
    if (now >= nextSend) {
      batch.push({ id: docSnap.id, data });
    }
  });

  console.log(`Found ${batch.length} users ready for a whisper.`);

  for (const user of batch) {
    const { token, member, lang } = user.data;
    if (!token || !member) continue;

    const msgs = MESSAGES[member]?.[lang];
    if (!msgs) {
      console.error(`Skipping ${user.id}: no messages for member="${member}" lang="${lang}"`);
      continue;
    }
    const msg = msgs[Math.floor(Math.random() * msgs.length)];
    const name = NAMES[member];

    try {
      await messaging.send({
        token,
        notification: { title: name, body: msg },
        webpush: {
          notification: {
            title: name,
            body: msg,
            icon: 'https://tubatus-whisper.netlify.app/icon.png',
            badge: 'https://tubatus-whisper.netlify.app/icon.png',
            tag: 'tubatu-msg',
            renotify: true
          }
        }
      });

      const daysDelay = 2 + Math.random() * 5;
      const nextSendTime = now + daysDelay * 24 * 60 * 60 * 1000;
      await db.collection('users').doc(user.id).update({ nextSend: nextSendTime });
      console.log(`Sent to ${user.id}`);

    } catch (err) {
      console.error('Error sending to', user.id, err.message);
      if (err.code === 'messaging/registration-token-not-registered') {
        await db.collection('users').doc(user.id).delete();
      }
    }
  }
}

sendWhispers().then(() => {
  console.log('Done.');
  process.exit(0);
}).catch(err => {
  console.error(err);
  process.exit(1);
});
