export const publication = {
  title: "THE GOOD NEWSROOM",
  headline: "The Good News is right at your doorstep",
  edition: "PRAYER & FASTING · 10 DAYS",
  date: "NOV 30 – DEC 11",
  tagline: "A TEN-DAY DEVOTIONAL JOURNEY"
};

export const images = {
  hero: `${import.meta.env.BASE_URL}newsroom-cover.jpeg`,
  heroAlt: "A reader holding a copy of The Good Newsroom newspaper"
};

export const introduction = `
*“It’s the most wonderful time of the year”*.

For many, Christmas is a season filled with warmth, joy, and anticipation, as we gather with loved ones and celebrate the year that has passed.

Yet, amidst all the merriment and celebration, not everyone experiences Christmas the same way. While the world around us comes alive with festivities and picture-perfect moments, some may find themselves feeling a little more alone. The contrast between the joy we see around us and the realities we carry within can make the season feel a little less magical. For some, what is meant to be the most wonderful time of the year can instead feel like one of the loneliest.

**But this is where the Good News comes in.**

In Luke 2:10–11, the angel proclaimed the birth of Jesus as “good news that will cause great joy for **all** the people.” Not just for some, but for all. This is the heart of Christmas: that God chose to come near to us through Jesus, our Saviour and Messiah. God is close even to those who feel the furthest away from Him.

As we journey through these 10 days of prayer and fasting, let us rediscover the heart behind Christmas and remember that no one is beyond the reach of God's love, including those beyond the walls of the church.

As one body, let us set aside our lunch each day to fast, spend time with God, and pray for the different groups of people highlighted throughout this devotional. May we grow in God's heart for them and that they too may encounter the Good News of Jesus this Christmas.
`;

// Each reading falls on a weekday. The date is shown in the day tabs
// and at the top of each daily reading page.
const schedule = [
  "MON 30 NOV",
  "TUE 1 DEC",
  "WED 2 DEC",
  "THU 3 DEC",
  "FRI 4 DEC",
  "MON 7 DEC",
  "TUE 8 DEC",
  "WED 9 DEC",
  "THU 10 DEC",
  "FRI 11 DEC"
];

// Template for each devotional day.
// The second argument is the reading title shown in the week tabs.
// Add a third argument to fill in that day's full reading content.
const createDay = (number, title, content = {}) => ({
  id: `day-${number}`,
  number,
  day: `DAY ${number}`,
  date: content.date ?? schedule[number - 1],
  title,
  verse: content.verse ?? "Insert your main Bible verse here.",
  reference: content.reference ?? "Bible reference (NIV)",
  passage: content.passage ?? "Insert Bible passage reference",
  passageLink:
    content.passageLink ?? "https://www.biblegateway.com/",
  reflection:
    content.reflection ?? "Write your devotional reflection here.",
  questions: content.questions ?? [
    "What does this passage reveal to you about God's character?",
    "How does this passage speak into your life today?",
    "What is one way you can respond to what God has shown you?"
  ],
  song: content.song ?? "Song title — Artist",
  songLink: content.songLink ?? ""
});

// Example of a completed day:
// createDay(1, "The shepherds' surprise", {
//   verse: "Today in the town of David a Savior has been born to you...",
//   reference: "Luke 2:11 (NIV)",
//   passage: "Luke 2:8–20",
//   passageLink: "https://www.biblegateway.com/passage/?search=Luke+2%3A8-20&version=NIV",
//   reflection: "Write your devotional reflection here...",
//   questions: ["Question one?", "Question two?", "Question three?"],
//   song: "Living Hope — Phil Wickham",
//   songLink: "https://example.com/song"
// })

export const weeks = [
  {
    id: 1,
    days: [
      createDay(1, "God is close to the Anxious", {
        verse:
          "Rejoice in the Lord always; again I will say, rejoice. Let your reasonableness be known to everyone. **The Lord is at hand**; do not be anxious about anything, but in everything by prayer and supplication with thanksgiving let your requests be made known to God. And the peace of God, which surpasses all understanding, will guard your hearts and your minds in Christ Jesus.",
        reference: "Philippians 4:4-7 (ESV)",
        passage: "1 Kings 19:1-13",
        passageLink:
          "https://www.biblegateway.com/passage/?search=1%20Kings%2019%3A1-13&version=ESV",
        reflection: `Even in the joy of the festive season, anxiety can creep into our lives. It may come from big things, like work deadlines, school submissions or waiting for exam results. It may also come from small things, like choosing presents for family and friends. Daily decisions and unexpected happenings can quietly rob us of our peace and leave us worried, even overwhelmed.

In the middle of Paul's call not to be anxious is a short phrase that is easy to miss: **"The Lord is at hand."** Paul's reason for not worrying is not that our problems will disappear. It is that the Lord is near. Peace was never simply the absence of the things that make us anxious, because those things will always be part of life. God's peace is His presence with us in the middle of them.

We see this in the prophet Elijah. He had just seen God win a great victory over the prophets of Baal on Mount Carmel. But when Queen Jezebel threatened to kill him, he was overcome by fear and ran into the wilderness to hide. There, God drew near. He sent an angel to give Elijah food and rest, and then spoke to him in a gentle whisper, a voice you can only hear when you are close. The Lord was at hand.

**While God’s awesome power and might may cause us to feel far away from Him, God chooses to reveal Himself personally when He draws near to us.**

This is why Paul can say, *"in everything by prayer… let your requests be made known to God."* We pray not to a God who is distant, but to One who is near and already listening. As we bring Him our worries with thanksgiving, His peace, which surpasses all understanding, stands guard over our hearts and minds.

So step out of your cave, come out of hiding and bring your anxious heart to Him. You do not have to face your worries alone.`,
        questions: [
          "**Bring it to Him.** When anxiety comes, we can be tempted to run, just as Elijah did. Is there something you are running from that you need to entrust to God? Name it, and give it to the Lord in prayer.",
          "**Give thanks.** Gratitude shifts our focus from our anxiety to what God has done and is still doing. Write down three things you are grateful for and why you want to thank God for each one."
        ],
        song: "The Table — Jonathan Traylor",
        songLink: "https://youtu.be/H0J6mRE9jZI"
      }),
      createDay(2, "God is close to those who feel Unseen", {
        verse:
          "*Thereafter, Hagar used another name to refer to the Lord, who had spoken to her. She said, “You are the God who sees me.” She also said, “Have I truly seen the One who sees me?”*",
        reference: "Genesis 16:13 (NLT)",
        passage: "Genesis 16:1-14",
        passageLink:
          "https://www.biblegateway.com/passage/?search=Genesis%2016%3A1-14&version=NLT",
        reflection: `Have you ever felt so unworthy, so unrecognized, and so unseen by the world?

You do what you’re told to do, you try your best in whatever task has been handed to you, and you even try your best to hold it together without breaking or falling apart—yet somehow, it feels like nobody notices. You keep up the effort, but there are struggles and hardships you still silently endure, and you feel alone. At times, maybe you just want to run away from it all.

In today's passage, we read the story of Hagar, Sarai's Egyptian servant. When Sarai was unable to conceive, she gave Hagar to Abram so that she could bear a child on her behalf. But after Hagar became pregnant, tensions arose between the two women. Sarai treated Hagar so harshly that eventually, Hagar could no longer bear it and ran away into the wilderness.

In that era, whatever servants owned also belonged to their master, including children. They had very little personal power or choice, and are legally under full authority and control of their master. This meant that a childless wife like Sarai could give Hagar, her female servant, to her husband, Abram, to bear a child on her behalf.

As a servant, Hagar had very little power or control over her own circumstances. Her life and even her ability to make decisions were largely subject to her master's authority. She did not choose to be placed in this situation, nor did she have much say in what happened to her. She was caught in circumstances beyond her control, mistreated by the people she was supposed to serve, and left with seemingly nowhere to turn.

But guess who found her?

It was not Sarai, her master, who went after her even though she mistreated her. Nor was it Abram, the father of her child, that looked for her. It was the angel of the LORD.

The Lord found her in the wilderness where she was at. He asked her where she came from, and where she was going, and He listened to her. He heard her story, acknowledged her circumstances, and spoke to her about her future and the future of her son. In a moment when she had seemingly lost all control over her life, God met her right where she was.

Hagar’s encounter with the Lord was so profound that she gave Him a name “El-Roi”. She called Him “the God who sees me”.

**In a world where her voice was overlooked, her choices were taken away, and her struggles went unnoticed, there was a God who saw her. He knew her name, heard her cries, met her in the middle of the wilderness.**

Perhaps, like Hagar, you find yourself in a season where you feel overlooked, unappreciated, or forgotten. Maybe you’ve been quietly carrying burdens that nobody knows about, wondering if anyone notices how hard you’re trying.

This is the good news of the God that we worship today—even when the world fails to see you, God does. You don’t have to prove your worth, hold everything together, or make yourself visible to earn His attention.

There is a God that draws close to those who feel unseen. His name is Jesus, and you are seen by the God who sees you.`,
        questions: [
          "**Know you are seen.** Hagar met the God who saw her in the middle of her wilderness. Is there an area of your life where you feel unseen, overlooked or alone? Bring it to Him in prayer. Then ask how you can live today in the truth that you are seen, known and cared for by Him.",
          "**See someone else.** Is there someone in your life who might be feeling unseen, forgotten or alone? Take a moment to pray for them by name, then show them your love in a practical way today."
        ],
        song: "What A God (Extended Version) — SEU Worship",
        songLink: "https://www.youtube.com/watch?v=9fksCHvqyuU"
      }),
      createDay(3, "God is close to the Brokenhearted", {
        verse:
          "The Lord is near to the brokenhearted and saves the crushed in spirit.",
        reference: "Psalms 34:18 (ESV)",
        passage: "Psalm 34:15-22",
        passageLink:
          "https://www.biblegateway.com/passage/?search=Psalm%2034%3A15-22&version=ESV",
        reflection: `Christmas season sometimes has a way of making the empty seat at the table feel a little emptier.

Maybe this is your first Christmas without someone you love. Maybe a relationship ended this year, a friendship quietly drifted, or a dream you held onto just didn't work out. Everyone around you is counting down to the celebrations, but you're just trying to get through the week.

Psalm 34 was written by David at one of the lowest points of his life. He was on the run from King Saul, who wanted him dead. With nowhere left to go, he fled to the land of the Philistines, Israel's enemies, and ended up pretending to be insane in front of their king just to escape with his life (read 1 Samuel 21:10-15). This was the man who had been anointed as Israel's future king, now drooling down his beard (1 Samuel 21:13) just to survive.

Out of that place, David wrote this psalm.

In today's passage, David doesn't pretend life is easy. Verse 19 says it plainly: "Many are the afflictions of the righteous." Being close to God doesn't mean we won't get hurt. But the verse doesn't end there: "but the Lord delivers him out of them all." God hears the cry of His people (v.17), His eyes are on them (v.15), and when their hearts are broken, He doesn't keep His distance. He comes near (v.18).

Brokenness can do things to us. Sometimes it makes us quieter. Sometimes it makes us harder, more guarded, quicker to snap, slower to trust. We put up walls so we don't get hurt again and again, and the people around us may only see the walls.

But God sees past all of that.

**He looks beyond the hard exterior to the wounded heart underneath, and that's exactly where He draws close.**

You don't have to have it all together for Him to come near. The crushed in spirit are the very ones He saves.

This is the heart of Christmas. God didn't just watch our brokenness, He stepped right into it. Jesus came as a baby into a hurting world so He could be close to us in the middle of it, and later He would be broken Himself so that we could be made whole.

So you don't have to pretend you're okay this season. You can come to Him honestly, cracks and all.

There is a God who draws close to the brokenhearted. He sees past the walls, He hears your cry, and He will carry you through.`,
        questions: [
          "**Bring your hurt to God.** Is there a hurt you've been carrying, or a wall you've built around your heart this year? Take a moment to bring it honestly to God. How can you respond to the truth that He draws near to you, not away from you, in your brokenness?",
          "**Look past the walls.** Is there someone in your life whose hurt shows up as coldness, bitterness, or distance? Take a moment to pray for them, and ask God to help you see past the walls to their heart. Think of one simple way you can show them they are seen this week, even just a kind word or a loving gesture."
        ],
        song: "Even When It Hurts — Hillsong United",
        songLink: "https://www.youtube.com/watch?v=hrSJwO5dJXg"
      }),
      createDay(4, "God is close to the Lonely", {
        verse:
          "Where can I go from your Spirit? Where can I flee from your presence?",
        reference: "Psalm 139:7–10 (NIV)",
        passage: "Psalm 139:1-18",
        passageLink:
          "https://www.biblegateway.com/passage/?search=Psalm%20139%3A1-18&version=NIV",
        reflection: `Everyone has experienced loneliness before. Sometimes, even when we are surrounded by people, we may still feel unseen or unheard.

David knew loneliness well. He spent years on the run from King Saul, hiding in caves and wilderness away from his home and friends. Even in Psalms 139, he mentions enemies against him. Yet, in this passage, David reflects how God was with him through it all.

**God knew him completely.** David begins by saying God has "searched" him and knows him: when he sits, when he rises, even his words before he speaks them (vv. 1–4). Much of our loneliness comes from feeling that no one really understands what's going on inside us. But God knows every thought and every hidden struggle, and He doesn't pull away. To be fully known and still loved is the opposite of being alone.

**God was everywhere he went.** David tries to imagine somewhere he could go to get away from God: the heavens above, the depths below, the farthest edge of the sea (vv. 8–9). Every time, God is already there. Wherever loneliness takes us, it can never take us beyond God's reach. And He isn't just present; His hand guides us and holds us fast (v. 10). When we have no strength to hold on, He holds on to us.

Often, God's closeness also reaches us through people. "God sets the lonely in families" (Psalm 68:6). He gives us friends, our Life Group and a church family to remind us that we are never truly alone.

So perhaps loneliness is not only a feeling but also an invitation: to draw near to the God who is already here, and to appreciate the people He has placed around us.`,
        questions: [
          "**Notice your community.** When you feel lonely, who are the people God has placed in your life to help you draw closer to Him? Thank God for them by name.",
          "**Be the reminder.** Now it's our turn: text someone an encouragement that the Lord is close to them!"
        ],
        song:
          "Communion (feat. Steffany Gretzinger & Brandon Lake from Bethel Music) — Maverick City | TRIBL",
        songLink: "https://youtu.be/91hHw1YPqxE"
      }),
      createDay(5, "God is close to the Weary", {
        verse:
          "Because of the Lord’s great love we are not consumed, for his compassions never fail.",
        reference: "Lamentations 3:22–23 (NIV)",
        passage: "Lamentations 3:19-33",
        passageLink:
          "https://www.biblegateway.com/passage/?search=Lamentations%203%3A19-33&version=NIV",
        reflection: `What's a thought you haven't been able to let go of lately? How have your prayers been?

When we grow tired, or when others seem fine while we are not, we can put our guard up and keep everything bottled up. It's like using your phone at 3% battery: dimming the screen, closing apps and pushing on in our own strength.

The writer of Lamentations knew that feeling. Jerusalem had just been destroyed, and he was honest about his pain: *"I remember my affliction and my wandering… my soul is downcast within me"* (vv. 19–20). Maybe you've felt the same lately: numbed and worn out.

Yet in the middle of his grief, he remembers something: *"Because of the Lord's great love we are not consumed."* He had every reason to be crushed, but he wasn't, because God had not left. His people were still standing because God was still near, holding them up when they had nothing left. We are not consumed because God is close.

*"His compassions never fail. They are new every morning."* Just as your phone recharges overnight and starts the day full, God meets us fresh each morning. Yesterday's failures don't use up today's grace. He doesn't wait for us to recover before He comes near. In our weariness, He is right beside us. That's why the writer can say, "it is good to wait quietly for the salvation of the Lord" (v. 26).

Jesus makes the same invitation: *"Come to me, all you who are weary and burdened, and I will give you rest" (Matthew 11:28)*. So slow down today and sit in His presence. You don't need the right words or a brave face. Be honest with Him, and let Him refresh you once again.`,
        questions: [
          "**Name what's draining you.** What has been wearing you down lately? Write it down, then pray over it: \"Lord, Your mercies are new this morning. I give this to You.\"",
          "**Remember His faithfulness.** Write down one way God has carried you through a tired season before. Let it remind you that He is still close today."
        ],
        song: "Speak — Hope Global Worship",
        songLink: "https://www.youtube.com/watch?v=FsRw9Tw4N8Q"
      })
    ]
  },
  {
    id: 2,
    days: [
      createDay(6, "God is close in Seasons of Uncertainty", {
        verse:
          "The Lord himself goes before you and will be with you; he will never leave you nor forsake you. Do not be afraid; do not be discouraged.”",
        reference: "Deuteronomy 31:8 (NIV)",
        passage: "Deuteronomy 31:1-8",
        passageLink:
          "https://www.biblegateway.com/passage/?search=Deuteronomy%2031%3A1-8&version=NIV",
        reflection: `Put yourself in Joshua’s shoes. For forty years, Moses had led Israel through the wilderness. Now Moses is 120 years old, and God has told him he will not cross the Jordan River into the Promised Land. In front of the whole nation, Moses turns to Joshua: you are the one who will lead them in. Imagine having to take on such a big role, something that you yourself aren't even sure you are ready for. Yet, the Lord has already brought you there.

Maybe, just like Joshua, the Lord has placed you in a season that doesn't feel very secure, where there are so many questions running through your mind: What if? What now? What am I even doing here?

Joshua probably had the same questions. But one thing was certain: he was called, and he was placed there for a reason. God doesn't do things anyhow. He is intentional with every season we go through, even the ones we didn't choose.

Think of hiking a dark trail at night with a guide. You can only see the few metres your torch lights up, but the guide has walked this path many times and is a few steps ahead, calling back, "This way. Watch the root here." You don't need to see the whole trail. You only need to stay close to the one who knows it.

That's the promise Moses gave Joshua: **"The Lord himself goes before you and will be with you."** God is ahead of you, already in the places you're worried about, and beside you, never leaving you alone on the path. That's why Moses could say, "Do not be afraid; do not be discouraged." Joshua's courage didn't come from knowing what lay ahead. It came from knowing who went ahead.

So if you're in a season of uncertainty, hold on to this one promise: the Lord goes before you, and He has not left you. You may not know what lies ahead, but you can trust the One who does.`,
        questions: [
          "**Name your \"what ifs.\"** What uncertainties or \"what ifs\" are you holding on to right now? Write them down, and hand each one to God in prayer.",
          "**Hold on to the promise.** Read Deuteronomy 31:8 again slowly. How does knowing that God goes before you and stays with you change the way you see these uncertainties? Think of someone else walking through an uncertain season, and send them this verse today."
        ],
        song:
          "The More I Seek You (Chapel Sessions) | feat. Jessie Harris — Gateway Worship",
        songLink: "https://youtu.be/mEWDr_bfp60"
      }),
      createDay(7, "God is close to the Unworthy", {
        verse:
          "And when Jesus came to the place, he looked up and said to him, “Zacchaeus, hurry and come down, for I must stay at your house today.”",
        reference: "Luke 19:5 (ESV)",
        passage: "Luke 19:1-10",
        passageLink:
          "https://www.biblegateway.com/passage/?search=Luke%2019%3A1-10&version=ESV",
        reflection: `Have you ever felt like you don't deserve to be loved? Maybe it's a mistake you can't stop replaying or a habit you keep falling back into.

In today's passage, we meet Zacchaeus. Luke calls him a "chief tax collector", and he's the only person in the whole Bible given that title. He wasn't just a tax collector, he was the boss of the tax collectors. But to his own people, tax collectors were traitors. They worked for the Roman government that ruled over Israel, and many of them charged more than they should and kept the extra for themselves. Zacchaeus had money and position, but he was probably one of the most disliked men in Jericho.

Word had been going around about Jesus. Just before this, He had healed a blind beggar on the way into the city (read Luke 18:35-43). Now crowds were lining the streets to see Him, and Zacchaeus wanted to see Him too. But he was short, and the crowd wasn't about to make way for someone like him. A grown, wealthy man scrambling up a tree like a kid. Maybe it was curiosity, maybe it was desperation, maybe it was a bit of both.

And then Jesus stopped.

Out of the whole crowd, He stopped right under that tree, looked up and called him by name: "Zacchaeus."

**He saw past the crowd, past the job of Zacchaeus that everyone despised, past the reputation, and saw a man who longed to be known and loved.**

And Jesus didn't call him out to shame him. He called him down to come close: "I must stay at your house today." In that culture, sharing a meal in someone’s house means accepting them. The crowd grumbled (v.7), but Jesus didn't change His mind. Jesus didn't wait for Zacchaeus to clean up his act before drawing near. He saw him and welcomed him first, and it was that encounter that changed Zacchaeus’ heart (v.8).

Perhaps, like Zacchaeus, you feel unworthy this season. You may feel you have too much history or too many failures. But Jesus doesn’t draw close because we’ve earned it. He draws close because He loves us. You don't have to climb higher or try harder to deserve Him.

The same Jesus who was born in a humble manger is the One who invites Himself to the house everyone else avoids. There is a God who draws close to the unworthy. He calls you by name and says, "I want to be with you today."`,
        questions: [
          "**Let Him in.** Is there something that makes you feel unworthy of God's love: a mistake, a habit or a part of your past? Bring it honestly to Jesus. How does it feel to hear Him say, \"I must stay at your house today\"?",
          "**Make room for someone.** Who in your life might feel unworthy or written off this Christmas? Pray for them, and think of one way to welcome them, just as Jesus welcomed Zacchaeus."
        ],
        song: "You know my name — Housefires",
        songLink: "https://www.youtube.com/watch?v=_a6AnF6Olqs"
      }),
      createDay(8, "God is close to the Lost", {
        verse:
          "What man of you, having a hundred sheep, if he has lost one of them, does not leave the ninety-nine in the open country, and go after the one that is lost, until he finds it? And when he has found it, he lays it on his shoulders, rejoicing.",
        reference: "Luke 15:4-5 (ESV)",
        passage: "Luke 15:1–7",
        passageLink:
          "https://www.biblegateway.com/passage/?search=Luke%2015%3A1-7&version=ESV",
        reflection: `In the season of Christmas, we can get so caught up in inviting our friends. We all have such big hearts and want to see our friends and loved ones saved. But somewhere along the way, we can lose sight of things and start to burn out.

Jesus told this parable because the religious leaders were grumbling that He welcomed sinners (vv. 1–2). A shepherd has a hundred sheep and loses one. He doesn't say, "Ninety-nine is good enough." He goes after the one "until he finds it," then lays it on his shoulders, rejoicing, and carries it home. Notice who does the searching and the carrying: the Shepherd, not the sheep.

Before we were the ones inviting, we were the ones being found. And the Shepherd's searching is often quieter than we expect. God has been so intentional in directing you every single day of your life, and we often lose sight of that. It's in the flowers at your block, reminding you what beauty is. It's in that drop of rain that sent you back home and redirected your whole day's plan. Don't think that God has withheld from you. What more will He give to the children He loves so dear? Even the small details can be the Shepherd gently leading His sheep.

So take some time today to look out for your friends who don't yet know Him. If a friend feels lost, let them be guided by God's love, just as you have been. You don't have to carry them home yourself; that's the Shepherd's job. Invite them, love them and pray for them, then let God take the wheel.

And don't let one another go astray either. God has truly blessed us with this community, so watch out for your brothers and sisters in Christ. Sometimes the one who has wandered is sitting right beside you in church.

The Shepherd goes before you. So don't worry or be discouraged. Rest in the One who found you, and join Him as He looks for the one.`,
        questions: [
          "**Notice His leading.** What's a small detail you may have missed today that could have been God's redirection? What does that show you about God's character?",
          "**Look for the one.** How can you share God's love with your loved ones today? Pray for one friend by name, and take one simple step toward them, whether that's a message, a meal or an invitation to The Good Newsroom."
        ],
        song: "So Will I (100Billion X) — Hillsong Worship, TAYA",
        songLink:
          "https://open.spotify.com/track/1dnNDM04yKaJl0tQ34TUXd?si=aknqtp61TIO4monIvKH6cA"
      }),
      createDay(9, "God is close to the Rejected", {
        verse:
          "He was despised and rejected by men, a man of sorrows and acquainted with grief; and as one from whom men hide their faces he was despised, and we esteemed him not.",
        reference: "Isaiah 53:3 (ESV)",
        passage: "Isaiah 53:3–5",
        passageLink:
          "https://www.biblegateway.com/passage/?search=Isaiah%2053%3A3-5&version=ESV",
        reflection: `Have you ever been rejected by a group of friends, for a job, or for an opportunity you really wanted? Maybe it left you wondering whether you were good enough, or whether something was wrong with you.

Isaiah wrote about a coming Servant who would be "despised and rejected by men." Hundreds of years later, that was Jesus. His rejection began at Christmas, when there was no room for Him at the inn. His hometown rejected Him, His closest friends abandoned Him, and the crowds who once cheered Him shouted for Him to be crucified. Jesus doesn't understand rejection from a distance. He has felt it Himself.

That's why we can bring our rejection to Him. He's not the God who looks away; He's the "man of sorrows," acquainted with grief. When you feel shut out, you are not alone. You are walking a road Jesus has already walked.

Jesus even prepared His followers for this. "If the world hates you, know that it has hated me before it hated you" (John 15:18). Sometimes we are left out precisely because we follow Him. But He reminds us why: "I chose you out of the world" (v. 19). Others may turn us away, but we have already been chosen by Him.

So whenever a door closes, it doesn't mean you lack worth. Your value was settled when Jesus chose you, and no rejection can change that. Sometimes a "no" turns out to be a "wait" or a redirection. Other times we may never understand why. Either way, we can trust that the One who was rejected for us will never reject us. As He promised, "whoever comes to me I will never cast out" (John 6:37).`,
        questions: [
          "**Bring it to Him.** Is there a rejection you've been carrying this year? Tell Jesus about it honestly. How does knowing He was rejected too change the way you see it?",
          "**Hold on to His promise.** Read John 6:37 again. How can you trust that you are chosen and accepted by Him, even when doors close? Who else might be feeling rejected this Christmas, and how can you show them they are wanted?"
        ],
        song: "Always On Time (Bella Cordero) — Elevation Worship",
        songLink: "https://youtu.be/H1L6zv_ilzY"
      }),
      createDay(10, "God is close: God is with Us", {
        verse:
          "The virgin will conceive and give birth to a son, and they will call him Immanuel (which means “God with us”).",
        reference: "Matthew 1:23 (NIV)",
        passage: "Luke 2:8-18",
        passageLink:
          "https://www.biblegateway.com/passage/?search=Luke%202%3A8-18&version=NIV",
        reflection: `Have you ever believed in Santa Claus before? Maybe for some of us, as kids, our parents used to tell us that Santa existed—that those on the good list would receive presents, while those on the naughty list wouldn't. We'd stay up waiting for Santa, hoping that we were on the good list, and check for presents from him the next morning.

While some of us may be familiar with waiting for gifts, the Jews in the past were waiting for someone they called the "Messiah". This person was the promised Saviour who would come from the line of King David, and God promised, "I will establish the throne of his kingdom forever" (read 2 Samuel 7:12–16).

In today's passage, we read about the good news of the arrival of the Messiah. We see that the first people God revealed this good news to were shepherds — ordinary people simply going about their everyday work, who held a humble position in society. The news of the Messiah's arrival, whom everyone had been waiting and hoping for, could have been announced to the religious leaders or people of high authority first. Yet, God chose ordinary shepherds to be among the first to hear it.

These shepherds witnessed angels singing and celebrating the birth of the Messiah—and when they went to see what it was all about, the Messiah that they found was a baby, lying humbly in a manger. This is what "Immanuel" means: God with us. The God of heaven came close enough to be held.

The past two weeks have shown us how God has always been the one to make the first move, drawing close to us and reconciling us back to Him. Whether we are broken, unseen, rejected, lost, or hurting—whatever we may be going through in this very moment, God's love never discriminates. It has never been about what we could achieve or who we are, but about His love and desire to be near us.

While Santa keeps track of who is on the good and naughty list, God's gift exists for us all.

So this Christmas, let us come and celebrate the good news of our Lord: God draws close to us, and God is with us.`,
        questions: [
          "**Receive His love.** What does this passage reveal to you about God's character and His desire to draw close to us? How can you respond to His love today?",
          "**Share the good news.** God's love is for everyone, regardless of who they are or what they carry. Who is someone in your life you can share this good news with today? How might you extend God's love to them?"
        ],
        song: "Show Me Your Face — Upperroom",
        songLink: "https://www.youtube.com/watch?v=zVwH8OxzaPw"
      })
    ]
  }
];

export const days = weeks.flatMap(week => week.days);
