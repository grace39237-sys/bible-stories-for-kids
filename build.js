const fs = require('fs');
const path = require('path');

// DEPRECATED (2026-12-02, v38 review): this generator is STALE — it writes
// dist/story.html at the root and a manifest start_url of /biblestory.php,
// but the live dist/ uses dist/story/story.html and /bible/biblestory.php
// (plus story1/, stories-data.js, self-hosted fonts). DO NOT RUN node
// build.js: it would overwrite the live layout with the old one.
// dist/ is the source of truth now. Rebuilding this generator to match
// dist/ is a separate job, only if Won asks for it.

// Story data - 38 Bible stories with simple retellings
const stories = [
  {
    id: 1,
    title: "Creation of the World",
    reference: "Genesis 1-2",
    testament: "old",
    text: "In the beginning, God made everything. He made light and dark, sky and sea, land and plants. He made the sun, moon, and stars. He made fish, birds, and animals. Last, He made people — a man and a woman. God looked at all He made and said it was very good. Then He rested on the seventh day.",
    quiz: [
      { q: "What did God make first?", options: ["Light", "People", "Animals", "Plants"], answer: 0 },
      { q: "What did God say about His creation?", options: ["It was okay", "It was very good", "It was bad", "It was small"], answer: 1 },
      { q: "What did God do on the seventh day?", options: ["Made more animals", "Rested", "Made the stars", "Made people"], answer: 1 }
    ]
  },
  {
    id: 2,
    title: "Adam and Eve",
    reference: "Genesis 2-3",
    testament: "old",
    text: "God put Adam and Eve in a beautiful garden. They could eat from any tree except one. A sneaky snake told Eve to eat the forbidden fruit. She ate it and gave some to Adam. They disobeyed God and had to leave the garden. But God still loved them and promised to send a Savior one day.",
    quiz: [
      { q: "What was the one rule in the garden?", options: ["Don't talk to animals", "Don't eat from one tree", "Don't swim in the river", "Don't pick flowers"], answer: 1 },
      { q: "Who told Eve to eat the fruit?", options: ["Adam", "God", "A snake", "A bird"], answer: 2 },
      { q: "What did God promise after they left?", options: ["A new garden", "To send a Savior", "More fruit", "A new home"], answer: 1 }
    ]
  },
  {
    id: 3,
    title: "Noah's Ark",
    reference: "Genesis 6-9",
    testament: "old",
    text: "People were doing bad things, but Noah loved God. God told Noah to build a big boat called an ark. Noah put two of every animal inside. Rain fell for 40 days and 40 nights. The ark floated safely. When the water went down, God put a rainbow in the sky as a promise never to flood the whole earth again.",
    quiz: [
      { q: "How long did it rain?", options: ["10 days", "40 days", "7 days", "100 days"], answer: 1 },
      { q: "How many of each animal went on the ark?", options: ["One", "Two", "Three", "Four"], answer: 1 },
      { q: "What did God put in the sky as a promise?", options: ["A star", "A rainbow", "A cloud", "The sun"], answer: 1 }
    ]
  },
  {
    id: 4,
    title: "Abraham is Called by God",
    reference: "Genesis 12",
    testament: "old",
    text: "God told Abraham to leave his home and go to a new land. God promised to bless him and make his family very big. Abraham trusted God and obeyed. He took his wife Sarah and his nephew Lot. They traveled to the land God showed them. God kept His promises to Abraham.",
    quiz: [
      { q: "What did God ask Abraham to do?", options: ["Build a boat", "Leave his home", "Climb a mountain", "Plant a garden"], answer: 1 },
      { q: "What did God promise Abraham?", options: ["A new name", "A big family", "A crown", "A horse"], answer: 1 },
      { q: "Who went with Abraham?", options: ["His brother", "His wife Sarah and nephew Lot", "His parents", "His friends"], answer: 1 }
    ]
  },
  {
    id: 5,
    title: "Abraham and Isaac",
    reference: "Genesis 22",
    testament: "old",
    text: "God gave Abraham a son named Isaac when he was very old. One day God tested Abraham. He asked Abraham to give Isaac back to Him. Abraham trusted God and obeyed. But just in time, God stopped him and gave a ram instead. God saw Abraham's faith and blessed him even more.",
    quiz: [
      { q: "What was Abraham's son's name?", options: ["Jacob", "Isaac", "Joseph", "David"], answer: 1 },
      { q: "What did God ask Abraham to do?", options: ["Give Isaac back to Him", "Build an altar", "Move away", "Pray more"], answer: 0 },
      { q: "What did God provide instead of Isaac?", options: ["A lamb", "A ram", "A goat", "A bull"], answer: 1 }
    ]
  },
  {
    id: 6,
    title: "Joseph and the Coat of Many Colors",
    reference: "Genesis 37, 39-45",
    testament: "old",
    text: "Jacob loved his son Joseph best and gave him a colorful coat. Joseph's brothers were jealous and sold him to traders. Joseph went to Egypt and worked hard. God helped him understand dreams. He became a ruler in Egypt. When his brothers came for food, Joseph forgave them. God turned their bad choices into good.",
    quiz: [
      { q: "What special gift did Jacob give Joseph?", options: ["A horse", "A colorful coat", "A ring", "A sword"], answer: 1 },
      { q: "Where did Joseph end up?", options: ["Egypt", "Israel", "Babylon", "Canaan"], answer: 0 },
      { q: "What did Joseph do when his brothers came for food?", options: ["Sent them away", "Forgave them", "Put them in jail", "Made them slaves"], answer: 1 }
    ]
  },
  {
    id: 7,
    title: "The Plagues of Egypt",
    reference: "Exodus 7-12",
    testament: "old",
    text: "God's people were slaves in Egypt. God sent Moses to tell Pharaoh to let them go. Pharaoh said no. So God sent ten plagues: water turned to blood, frogs, bugs, flies, sick animals, sores, hail, locusts, darkness, and the worst — the firstborn sons died. Finally Pharaoh let God's people go.",
    quiz: [
      { q: "Who was the leader of Egypt?", options: ["Pharaoh", "King", "Emperor", "Caesar"], answer: 0 },
      { q: "How many plagues did God send?", options: ["Five", "Ten", "Seven", "Twelve"], answer: 1 },
      { q: "What was the last plague?", options: ["Darkness", "Locusts", "Firstborn sons died", "Hail"], answer: 2 }
    ]
  },
  {
    id: 8,
    title: "Moses and the Burning Bush",
    reference: "Exodus 3",
    testament: "old",
    text: "Moses was taking care of sheep when he saw a bush on fire but not burning up. God spoke from the bush! God told Moses to go save His people from Egypt. Moses was scared but God promised to be with him. God said His name is 'I AM.' Moses obeyed and went to Pharaoh.",
    quiz: [
      { q: "What was special about the bush?", options: ["It was very big", "It was on fire but did not burn up", "It had fruit", "It glowed"], answer: 1 },
      { q: "What did God tell Moses to do?", options: ["Build a boat", "Save His people from Egypt", "Climb a mountain", "Write a book"], answer: 1 },
      { q: "What name did God give for Himself?", options: ["Lord", "I AM", "King", "Father"], answer: 1 }
    ]
  },
  {
    id: 9,
    title: "Moses and the 10 Commandments",
    reference: "Exodus 20",
    testament: "old",
    text: "God's people camped at Mount Sinai. God called Moses up the mountain. There God gave him ten good rules for living. They were written on stone tablets. The rules said: love God, don't make idols, respect God's name, keep a rest day, honor parents, don't hurt others, keep promises, don't steal, don't lie, don't be jealous.",
    quiz: [
      { q: "Where did God give the commandments?", options: ["Mount Sinai", "Mount Everest", "Mount Olympus", "Mount Ararat"], answer: 0 },
      { q: "What were the commandments written on?", options: ["Paper", "Stone tablets", "Wood", "Clay"], answer: 1 },
      { q: "How many commandments were there?", options: ["Five", "Ten", "Twelve", "Seven"], answer: 1 }
    ]
  },
  {
    id: 10,
    title: "The Parting of the Red Sea",
    reference: "Exodus 14",
    testament: "old",
    text: "God's people left Egypt but Pharaoh chased them with his army. They were trapped by the Red Sea. God told Moses to stretch out his hand. A strong wind blew all night and split the sea! The people walked through on dry ground. When the army followed, the water crashed back. God saved His people!",
    quiz: [
      { q: "What was in front of God's people?", options: ["A mountain", "The Red Sea", "A desert", "A river"], answer: 1 },
      { q: "Who chased them?", options: ["Pharaoh's army", "Wild animals", "Thieves", "Giant waves"], answer: 0 },
      { q: "How did they cross the sea?", options: ["On a boat", "Swam", "Walked on dry ground", "On a bridge"], answer: 2 }
    ]
  },
  {
    id: 11,
    title: "The Walls of Jericho",
    reference: "Joshua 6",
    testament: "old",
    text: "God's people came to the city of Jericho. It had big, strong walls. God told Joshua to march around the city once a day for six days. On the seventh day, march seven times. Then the priests blew trumpets and everyone shouted. The walls fell down flat! God gave them the city without a fight.",
    quiz: [
      { q: "How many days did they march once around?", options: ["Three", "Six", "Seven", "Ten"], answer: 1 },
      { q: "What happened on the seventh day?", options: ["They marched seven times", "They rested", "They fought", "They prayed"], answer: 0 },
      { q: "What made the walls fall down?", options: ["A earthquake", "God's power when they shouted", "A big wind", "Fire"], answer: 1 }
    ]
  },
  {
    id: 12,
    title: "Samson and Delilah",
    reference: "Judges 13-16",
    testament: "old",
    text: "God made Samson very strong to help His people. Samson fell in love with Delilah. She asked him the secret of his strength. After three wrong answers, he told her: his hair had never been cut. While he slept, she cut his hair. He lost his strength and was caught. But his hair grew back. He prayed and God gave him strength one last time.",
    quiz: [
      { q: "What made Samson strong?", options: ["His muscles", "His hair", "His food", "His sword"], answer: 1 },
      { q: "Who cut Samson's hair?", options: ["His father", "Delilah", "A barber", "An enemy"], answer: 1 },
      { q: "What happened when Samson's hair grew back?", options: ["He got stronger", "God gave him strength again", "Nothing changed", "He cut it again"], answer: 1 }
    ]
  },
  {
    id: 13,
    title: "Ruth",
    reference: "Ruth 1-4",
    testament: "old",
    text: "Naomi's husband and sons died. She told her daughters-in-law to go home. But Ruth said, 'Where you go, I will go. Your people will be my people.' Ruth worked hard in the fields gathering grain. A kind man named Boaz noticed her. He married Ruth. They had a baby who became King David's grandfather. God blessed their faithfulness.",
    quiz: [
      { q: "What did Ruth say to Naomi?", options: ["Goodbye", "Where you go, I will go", "I'm staying here", "Come with me"], answer: 1 },
      { q: "Who did Ruth marry?", options: ["Boaz", "David", "Samuel", "Eli"], answer: 0 },
      { q: "Who was their baby's famous grandson?", options: ["Solomon", "King David", "Moses", "Abraham"], answer: 1 }
    ]
  },
  {
    id: 14,
    title: "Samuel is Called by God",
    reference: "1 Samuel 3",
    testament: "old",
    text: "Little Samuel lived at the temple with Eli the priest. One night he heard a voice calling his name. He ran to Eli, but Eli hadn't called. This happened three times. Then Eli knew it was God. He told Samuel to say, 'Speak, Lord, your servant is listening.' God spoke to Samuel and he grew up to be a great prophet.",
    quiz: [
      { q: "Where did Samuel live?", options: ["At home", "At the temple", "In a palace", "In a tent"], answer: 1 },
      { q: "How many times did God call Samuel?", options: ["Two", "Three", "Four", "Five"], answer: 1 },
      { q: "What did Eli tell Samuel to say?", options: ["Here I am", "Speak, Lord, your servant is listening", "Who is this?", "Go away"], answer: 1 }
    ]
  },
  {
    id: 15,
    title: "David and Goliath",
    reference: "1 Samuel 17",
    testament: "old",
    text: "A giant named Goliath scared God's army. He was over nine feet tall! Young David brought food to his brothers. He saw Goliath mocking God. David said, 'I'll fight him!' He took five smooth stones and his sling. Goliath laughed. David swung a stone — it hit Goliath's forehead! The giant fell. David won because he trusted God.",
    quiz: [
      { q: "How tall was Goliath?", options: ["Six feet", "Over nine feet", "Seven feet", "Ten feet"], answer: 1 },
      { q: "What weapon did David use?", options: ["A sword", "A spear", "A sling and stone", "A bow"], answer: 2 },
      { q: "Why did David win?", options: ["He was stronger", "He was faster", "He trusted God", "He had armor"], answer: 2 }
    ]
  },
  {
    id: 16,
    title: "Elijah",
    reference: "1 Kings 17-19",
    testament: "old",
    text: "Elijah was a prophet who loved God. He told a bad king there would be no rain. God fed him by a brook with ravens bringing bread. Later God sent him to a widow who shared her last flour and oil — it never ran out! On a mountain, God showed Elijah He wasn't in wind, earthquake, or fire, but in a gentle whisper.",
    quiz: [
      { q: "What did God use to feed Elijah?", options: ["Angels", "Ravens", "Doves", "Eagles"], answer: 1 },
      { q: "What happened to the widow's flour and oil?", options: ["It ran out", "It never ran out", "It spoiled", "She sold it"], answer: 1 },
      { q: "How did God speak to Elijah on the mountain?", options: ["In a loud voice", "In a gentle whisper", "In thunder", "In fire"], answer: 1 }
    ]
  },
  {
    id: 17,
    title: "Daniel and the Lions' Den",
    reference: "Daniel 6",
    testament: "old",
    text: "Daniel loved God and prayed three times a day. Jealous men tricked the king into making a law: no praying to anyone but the king. Daniel kept praying to God. The king had to throw him into a den of lions. But God sent an angel to shut the lions' mouths! Daniel was safe. The king praised God.",
    quiz: [
      { q: "How often did Daniel pray?", options: ["Once a day", "Two times a day", "Three times a day", "All day"], answer: 2 },
      { q: "Where was Daniel thrown?", options: ["A pit", "A river", "A lions' den", "A fire"], answer: 2 },
      { q: "What did God send to protect Daniel?", options: ["A shield", "An angel", "A sword", "A wall"], answer: 1 }
    ]
  },
  {
    id: 18,
    title: "Esther",
    reference: "Esther",
    testament: "old",
    text: "Esther was a Jewish girl who became queen. A bad man named Haman wanted to hurt all Jewish people. Esther's cousin Mordecai told her to help. She was scared but fasted and prayed. Then she went to the king without being called — risky! The king listened. Haman's plan failed. Esther saved her people because she was brave.",
    quiz: [
      { q: "What was Esther's secret?", options: ["She was a princess", "She was Jewish", "She was a prophet", "She was rich"], answer: 1 },
      { q: "Who wanted to hurt the Jewish people?", options: ["The king", "Haman", "Mordecai", "Esther"], answer: 1 },
      { q: "What did Esther do to save her people?", options: ["Ran away", "Went to the king", "Wrote a letter", "Prayed only"], answer: 1 }
    ]
  },
  {
    id: 19,
    title: "Nehemiah and Ezra",
    reference: "Ezra, Nehemiah 8",
    testament: "old",
    text: "God's people came back to Jerusalem but the walls were broken. Nehemiah prayed and asked the king for help. He led the people to rebuild the walls — they worked with a tool in one hand and a sword in the other! Then Ezra read God's Word to everyone. The people listened, understood, and celebrated. God helped them rebuild their home.",
    quiz: [
      { q: "What was broken in Jerusalem?", options: ["The temple", "The walls", "The gates", "The roads"], answer: 1 },
      { q: "How did the people work?", options: ["With tools only", "With a tool in one hand and sword in the other", "At night only", "With machines"], answer: 1 },
      { q: "What did Ezra do after the walls were built?", options: ["Prayed", "Read God's Word", "Built a house", "Left"], answer: 1 }
    ]
  },
  {
    id: 20,
    title: "The Birth of Jesus Christ",
    reference: "Luke 2",
    testament: "new",
    text: "God sent His Son Jesus to be born as a baby. Mary and Joseph went to Bethlehem. There was no room in the inn, so Jesus was born in a stable. He slept in a manger. Angels told shepherds the good news. They came to see the baby. Wise men followed a star and brought gifts. God's greatest gift had arrived!",
    quiz: [
      { q: "Where was Jesus born?", options: ["In a palace", "In a stable", "In a house", "In a tent"], answer: 1 },
      { q: "Who did angels tell about Jesus' birth?", options: ["Kings", "Shepherds", "Priests", "Soldiers"], answer: 1 },
      { q: "What did the wise men follow?", options: ["A map", "A star", "A dream", "A bird"], answer: 1 }
    ]
  },
  {
    id: 21,
    title: "The Baptism of Jesus Christ",
    reference: "Matthew 3",
    testament: "new",
    text: "Jesus went to the Jordan River to see His cousin John. John was baptizing people who wanted to turn to God. Jesus asked to be baptized too. When He came up from the water, the sky opened! The Holy Spirit came down like a dove. God's voice said, 'This is My Son, and I love Him. I am very pleased with Him.'",
    quiz: [
      { q: "Where was Jesus baptized?", options: ["In a pool", "In the Jordan River", "In the Sea of Galilee", "In a lake"], answer: 1 },
      { q: "Who baptized Jesus?", options: ["Peter", "John", "James", "Andrew"], answer: 1 },
      { q: "What came down like a dove?", options: ["A bird", "The Holy Spirit", "A cloud", "An angel"], answer: 1 }
    ]
  },
  {
    id: 22,
    title: "Jesus' Temptation in the Desert",
    reference: "Matthew 4",
    testament: "new",
    text: "The Holy Spirit led Jesus into the desert. He didn't eat for 40 days. The devil came to tempt Him. 'Turn stones to bread!' Jesus said, 'People need God's Word more than bread.' 'Jump off the temple!' Jesus said, 'Don't test God.' 'Worship me and get the world!' Jesus said, 'Worship only God!' The devil left. Angels cared for Jesus.",
    quiz: [
      { q: "How long was Jesus in the desert?", options: ["10 days", "40 days", "7 days", "30 days"], answer: 1 },
      { q: "What was the first temptation?", options: ["Jump off the temple", "Turn stones to bread", "Worship the devil", "Become a king"], answer: 1 },
      { q: "What did Jesus use to answer each temptation?", options: ["His own words", "God's Word", "Prayer", "Miracles"], answer: 1 }
    ]
  },
  {
    id: 23,
    title: "The Sermon on the Mount",
    reference: "Matthew 5-7",
    testament: "new",
    text: "Jesus went up a mountain and taught a big crowd. He said: Blessed are the poor in spirit, the sad, the gentle, the hungry for right, the kind, the pure, the peacemakers. He taught them to love enemies, pray simply, not worry, not judge. He said to build life on His words like a house on rock. Everyone was amazed.",
    quiz: [
      { q: "Where did Jesus teach this sermon?", options: ["In a boat", "On a mountain", "In the temple", "In a house"], answer: 1 },
      { q: "What did Jesus say about enemies?", options: ["Fight them", "Ignore them", "Love them", "Run from them"], answer: 2 },
      { q: "What is a wise person like?", options: ["A house on sand", "A house on rock", "A bird", "A tree"], answer: 1 }
    ]
  },
  {
    id: 24,
    title: "Jesus Healing a Paralyzed Man",
    reference: "Mark 2",
    testament: "new",
    text: "Four friends carried a paralyzed man to Jesus. The house was too full to get in. So they climbed on the roof, made a hole, and lowered him down! Jesus saw their faith. He said, 'Your sins are forgiven.' Some leaders thought, 'Only God can forgive!' Jesus said, 'Get up, take your mat, and walk.' The man stood up and walked home!",
    quiz: [
      { q: "How did the friends get the man to Jesus?", options: ["Through the door", "Through a window", "Through the roof", "They waited outside"], answer: 2 },
      { q: "What did Jesus say first?", options: ["Walk", "Your sins are forgiven", "Be healed", "Stand up"], answer: 1 },
      { q: "What did the man do after Jesus spoke?", options: ["Slept", "Walked home", "Cried", "Ran away"], answer: 1 }
    ]
  },
  {
    id: 25,
    title: "Jesus Casting Out Evil Spirits",
    reference: "Mark 5",
    testament: "new",
    text: "A man lived in caves, screaming and hurting himself. Evil spirits controlled him. No chains could hold him. When he saw Jesus, he ran and bowed down. Jesus commanded the spirits to leave. They begged to go into a herd of pigs. Jesus said yes. The pigs ran into the lake. The man sat calm and clothed, in his right mind.",
    quiz: [
      { q: "Where did the man live?", options: ["In a house", "In caves", "In the temple", "In a boat"], answer: 1 },
      { q: "What did the spirits ask to enter?", options: ["Sheep", "Goats", "Pigs", "Cows"], answer: 2 },
      { q: "What happened to the man after?", options: ["Ran away", "Stayed the same", "Sat calm and clothed", "Disappeared"], answer: 2 }
    ]
  },
  {
    id: 26,
    title: "Jesus Healing a Sick Girl",
    reference: "Mark 5",
    testament: "new",
    text: "A leader named Jairus begged Jesus to heal his dying daughter. On the way, a woman touched Jesus' clothes and was healed. Then came news: 'Your daughter died.' Jesus said, 'Don't be afraid, just believe.' At the house, people were crying. Jesus said, 'She's not dead, just sleeping.' He took her hand: 'Little girl, get up!' She stood up and walked!",
    quiz: [
      { q: "Who asked Jesus to heal his daughter?", options: ["Peter", "Jairus", "John", "James"], answer: 1 },
      { q: "What happened on the way to the house?", options: ["Jesus got tired", "A woman was healed", "It started to rain", "Jesus prayed"], answer: 1 },
      { q: "What did Jesus say to the girl?", options: ["Sleep well", "Little girl, get up!", "Be quiet", "Go home"], answer: 1 }
    ]
  },
  {
    id: 27,
    title: "Jesus Feeding the 5000",
    reference: "Matthew 14",
    testament: "new",
    text: "A huge crowd followed Jesus to hear Him teach. It got late and they were hungry. The disciples had only five loaves and two fish. Jesus said, 'Bring them here.' He thanked God, broke the bread, and gave it to the disciples. Everyone ate until full! There were 12 baskets of leftovers. Jesus cared for their bodies and souls.",
    quiz: [
      { q: "How many loaves and fish did they have?", options: ["2 loaves, 5 fish", "5 loaves, 2 fish", "7 loaves, 3 fish", "3 loaves, 7 fish"], answer: 1 },
      { q: "How many people ate?", options: ["500", "5000 men plus women and children", "1000", "2000"], answer: 1 },
      { q: "How many baskets of leftovers?", options: ["5", "7", "12", "10"], answer: 2 }
    ]
  },
  {
    id: 28,
    title: "The Prodigal Son",
    reference: "Luke 15",
    testament: "new",
    text: "A young son asked his father for his share of money. He left and wasted it all on foolish things. A famine came. He was so hungry he wanted to eat pig food! He decided to go home and say sorry. His father saw him far away and ran to hug him! He threw a big party. The older brother was jealous, but the father said, 'Your brother was lost and is found!'",
    quiz: [
      { q: "What did the son do with his money?", options: ["Saved it", "Wasted it", "Gave it away", "Invested it"], answer: 1 },
      { q: "What job did he end up doing?", options: ["Farmer", "Feeding pigs", "Shepherd", "Builder"], answer: 1 },
      { q: "How did the father react?", options: ["Was angry", "Ran to hug him", "Ignored him", "Scolded him"], answer: 1 }
    ]
  },
  {
    id: 29,
    title: "Palm Sunday",
    reference: "Matthew 21",
    testament: "new",
    text: "Jesus rode a donkey into Jerusalem. People spread coats and palm branches on the road. They shouted, 'Hosanna! Blessed is He who comes in the Lord's name!' They thought He would be their king. But Jesus came to be a different kind of King — a Servant King. He went to the temple and healed people. The children kept shouting praise!",
    quiz: [
      { q: "What animal did Jesus ride?", options: ["A horse", "A donkey", "A camel", "A mule"], answer: 1 },
      { q: "What did people spread on the road?", options: ["Flowers", "Coats and palm branches", "Rugs", "Leaves"], answer: 1 },
      { q: "What did they shout?", options: ["Hosanna!", "Hello!", "King Jesus!", "Welcome!"], answer: 0 }
    ]
  },
  {
    id: 30,
    title: "The Last Supper",
    reference: "Matthew 26",
    testament: "new",
    text: "Jesus ate a special meal with His disciples. He took bread, thanked God, broke it, and said, 'This is My body, given for you.' He took a cup and said, 'This is My blood, poured out for you.' He told them to remember Him when they do this. Then He washed their feet to show how to serve. He said one would betray Him.",
    quiz: [
      { q: "What did Jesus do with the bread?", options: ["Ate it all", "Broke it and shared it", "Gave it to Judas", "Threw it away"], answer: 1 },
      { q: "What did the cup represent?", options: ["Wine", "His blood", "Water", "Juice"], answer: 1 },
      { q: "What did Jesus do to show how to serve?", options: ["Cooked", "Washed their feet", "Cleaned the room", "Sang"], answer: 1 }
    ]
  },
  {
    id: 31,
    title: "Jesus on the Cross",
    reference: "Matthew 27",
    testament: "new",
    text: "Jesus was arrested and put on a cross. He didn't do anything wrong. People mocked Him. He prayed, 'Father, forgive them.' The sky turned dark at noon. Jesus said, 'It is finished,' and died. The ground shook. A soldier said, 'Truly this was God's Son!' Jesus died to take the punishment for our sins because He loves us.",
    quiz: [
      { q: "What did Jesus pray on the cross?", options: ["Help Me", "Father, forgive them", "Why Me", "Save Me"], answer: 1 },
      { q: "What happened at noon?", options: ["It got bright", "The sky turned dark", "It rained", "An earthquake"], answer: 1 },
      { q: "Why did Jesus die?", options: ["He was sick", "To take punishment for our sins", "He was old", "It was an accident"], answer: 1 }
    ]
  },
  {
    id: 32,
    title: "The Empty Tomb",
    reference: "Matthew 28",
    testament: "new",
    text: "Women went to Jesus' tomb early Sunday. The stone was rolled away! An angel said, 'He's not here — He's risen!' They ran to tell the disciples. Jesus met them and said, 'Don't be afraid.' The disciples saw Him alive! He ate with them and showed His hands. Jesus beat death! He told them to go tell everyone the good news.",
    quiz: [
      { q: "What day did the women go to the tomb?", options: ["Friday", "Saturday", "Sunday", "Monday"], answer: 2 },
      { q: "What did the angel say?", options: ["He's here", "He's not here — He's risen!", "He's sleeping", "He's gone"], answer: 1 },
      { q: "What did Jesus tell His friends to do?", options: ["Go home", "Go tell everyone", "Stay hidden", "Build a church"], answer: 1 }
    ]
  },
  {
    id: 33,
    title: "Jesus' Ascension",
    reference: "Acts 1",
    testament: "new",
    text: "For 40 days after rising, Jesus appeared to His friends. He taught them about God's kingdom. One day on a hill, He blessed them. Then He went up into the sky — a cloud hid Him! Two angels said, 'Why look up? Jesus will come back the same way.' The friends worshiped and went to Jerusalem to wait for the Holy Spirit, just as Jesus promised.",
    quiz: [
      { q: "How long did Jesus stay after rising?", options: ["10 days", "40 days", "7 days", "30 days"], answer: 1 },
      { q: "How did Jesus go up?", options: ["On a cloud", "On a chariot", "Flew like a bird", "Walked up stairs"], answer: 0 },
      { q: "What did the angels promise?", options: ["Jesus will come back", "Jesus is gone forever", "Jesus will send a letter", "Jesus will visit in dreams"], answer: 0 }
    ]
  },
  {
    id: 34,
    title: "The Holy Spirit Comes",
    reference: "Acts 2",
    testament: "new",
    text: "Jesus' friends were together praying. Suddenly a sound like a rushing wind filled the house! Little flames appeared on each person. They were all filled with the Holy Spirit. They started speaking in languages they didn't know! People from many countries heard them praising God in their own languages. Peter preached and 3000 people believed that day!",
    quiz: [
      { q: "What sound did they hear?", options: ["Thunder", "A rushing wind", "Music", "A bell"], answer: 1 },
      { q: "What appeared on each person?", options: ["A crown", "Little flames", "A dove", "A star"], answer: 1 },
      { q: "How many people believed after Peter preached?", options: ["300", "3000", "30000", "30"], answer: 1 }
    ]
  },
  {
    id: 35,
    title: "The Disciples Healing a Crippled Man",
    reference: "Acts 3",
    testament: "new",
    text: "Peter and John went to the temple to pray. A man who couldn't walk sat at the gate begging. He asked for money. Peter said, 'I don't have silver or gold, but I'll give you what I have. In Jesus' name, walk!' He took the man's hand and pulled him up. The man's feet and ankles got strong instantly! He walked, jumped, and praised God!",
    quiz: [
      { q: "What did the man ask for?", options: ["Food", "Money", "Water", "Clothes"], answer: 1 },
      { q: "What did Peter say?", options: ["Here is money", "In Jesus' name, walk!", "Wait here", "I'll pray for you"], answer: 1 },
      { q: "What did the man do after?", options: ["Walked, jumped, and praised God", "Ran away", "Slept", "Cried"], answer: 0 }
    ]
  },
  {
    id: 36,
    title: "Saul",
    reference: "Acts 9",
    testament: "new",
    text: "Saul hated Christians and arrested them. On the road to Damascus, a bright light blinded him! A voice said, 'Saul, why do you hurt Me?' It was Jesus. Saul couldn't see for three days. Then a man named Ananias prayed for him. Scales fell from his eyes! Saul believed, got baptized, and became Paul — a great missionary who told everyone about Jesus.",
    quiz: [
      { q: "What happened to Saul on the road?", options: ["He fell", "A bright light blinded him", "He got lost", "He met a friend"], answer: 1 },
      { q: "Who spoke to Saul?", options: ["An angel", "Jesus", "Peter", "Ananias"], answer: 1 },
      { q: "What name did Saul take after believing?", options: ["Peter", "John", "Paul", "James"], answer: 2 }
    ]
  },
  {
    id: 37,
    title: "Paul's Journey and Trials",
    reference: "Acts 13-28",
    testament: "new",
    text: "Paul traveled on ships to tell people about Jesus. He went to many cities and started churches. He was beaten, put in jail, shipwrecked, and bitten by a snake — but God protected him! In jail, he sang and an earthquake opened the doors. He even told kings about Jesus. Finally he went to Rome as a prisoner. There he kept teaching. Nothing could stop God's good news!",
    quiz: [
      { q: "What happened to Paul on his journeys?", options: ["Only good things", "Beatings, jail, shipwreck, snake bite", "He got rich", "He became a king"], answer: 1 },
      { q: "What happened when Paul sang in jail?", options: ["Nothing", "An earthquake opened the doors", "The guards slept", "He escaped"], answer: 1 },
      { q: "Where did Paul end up?", options: ["Jerusalem", "Rome", "Athens", "Ephesus"], answer: 1 }
    ]
  },
  {
    id: 38,
    title: "The New Heaven and New Earth",
    reference: "Revelation 21-22",
    testament: "new",
    text: "God showed John a vision of the future. A new heaven and new earth — no more sadness, pain, or death! God will live with His people. The city shines like a precious jewel. A river of life flows from God's throne. The tree of life gives fruit every month. Jesus says, 'I'm coming soon!' Everyone who loves Him will live with God forever in perfect joy.",
    quiz: [
      { q: "What will be gone in the new earth?", options: ["Animals", "Sadness, pain, and death", "Plants", "Water"], answer: 1 },
      { q: "What flows from God's throne?", options: ["A river of life", "Gold", "Light", "Music"], answer: 0 },
      { q: "What does Jesus say at the end?", options: ["Goodbye", "I'm coming soon!", "The end", "Wait here"], answer: 1 }
    ]
  }
];

// Create directory structure
const dirs = [
  'dist',
  'dist/assets',
  'dist/assets/images',
  'dist/css',
  'dist/js'
];

dirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Generate story illustrations using SVG
function generateStoryIllustration(storyId, title) {
  const colors = [
    ['#FF6B6B', '#FFE66D', '#4ECDC4'],
    ['#A8E6CF', '#FFD3B6', '#FFAAA5'],
    ['#FFB7B2', '#FFDAC1', '#E2F0CB'],
    ['#C7CEEA', '#F8B500', '#FF6F61'],
    ['#70C1B3', '#F2E8C6', '#FF8C94'],
  ];
  
  const palette = colors[(storyId - 1) % colors.length];
  
  const icons = {
    1: '<circle cx="200" cy="150" r="50" fill="none" stroke="' + palette[0] + '" stroke-width="3"/><text x="200" y="155" text-anchor="middle" font-size="40">🌍</text>',
    2: '<text x="200" y="160" text-anchor="middle" font-size="50">🌳</text><text x="150" y="170" text-anchor="middle" font-size="30">🍎</text><text x="250" y="170" text-anchor="middle" font-size="30">🐍</text>',
    3: '<path d="M150,180 L170,140 L190,180 Z" fill="' + palette[2] + '"/><path d="M170,140 L170,100" stroke="' + palette[1] + '" stroke-width="4"/><ellipse cx="170" cy="90" rx="25" ry="15" fill="' + palette[1] + '" opacity="0.8"/><text x="250" y="170" text-anchor="middle" font-size="35">🐘</text><text x="280" y="170" text-anchor="middle" font-size="35">🦒</text>',
    4: '<text x="200" y="160" text-anchor="middle" font-size="50">🏜️</text><text x="150" y="170" text-anchor="middle" font-size="30">👣</text><text x="250" y="170" text-anchor="middle" font-size="30">⭐</text>',
    5: '<text x="200" y="160" text-anchor="middle" font-size="50">🏔️</text><text x="150" y="170" text-anchor="middle" font-size="30">👶</text><text x="250" y="170" text-anchor="middle" font-size="30">🐑</text>',
    6: '<text x="200" y="160" text-anchor="middle" font-size="55">🧥</text>',
    7: '<text x="200" y="160" text-anchor="middle" font-size="55">🐸</text>',
    8: '<text x="200" y="160" text-anchor="middle" font-size="55">🔥</text><text x="200" y="170" text-anchor="middle" font-size="30">🌿</text>',
    9: '<text x="200" y="160" text-anchor="middle" font-size="55">📜</text><text x="200" y="170" text-anchor="middle" font-size="30">⛰️</text>',
    10: '<text x="200" y="160" text-anchor="middle" font-size="55">🌊</text><text x="200" y="170" text-anchor="middle" font-size="30">👣</text>',
    11: '<text x="200" y="160" text-anchor="middle" font-size="55">🏰</text><text x="200" y="170" text-anchor="middle" font-size="30">🎺</text>',
    12: '<text x="200" y="160" text-anchor="middle" font-size="55">💪</text><text x="200" y="170" text-anchor="middle" font-size="30">✂️</text>',
    13: '<text x="200" y="160" text-anchor="middle" font-size="55">🌾</text><text x="200" y="170" text-anchor="middle" font-size="30">💍</text>',
    14: '<text x="200" y="160" text-anchor="middle" font-size="55">👂</text><text x="200" y="170" text-anchor="middle" font-size="30">👶</text>',
    15: '<text x="200" y="160" text-anchor="middle" font-size="55">🎯</text><text x="200" y="170" text-anchor="middle" font-size="30">🗿</text>',
    16: '<text x="200" y="160" text-anchor="middle" font-size="55">🦅</text><text x="200" y="170" text-anchor="middle" font-size="30">👂</text>',
    17: '<text x="200" y="160" text-anchor="middle" font-size="55">🦁</text><text x="200" y="170" text-anchor="middle" font-size="30">😇</text>',
    18: '<text x="200" y="160" text-anchor="middle" font-size="55">👑</text><text x="200" y="170" text-anchor="middle" font-size="30">🙏</text>',
    19: '<text x="200" y="160" text-anchor="middle" font-size="55">🧱</text><text x="200" y="170" text-anchor="middle" font-size="30">📖</text>',
    20: '<text x="200" y="160" text-anchor="middle" font-size="55">👶</text><text x="200" y="170" text-anchor="middle" font-size="30">⭐</text>',
    21: '<text x="200" y="160" text-anchor="middle" font-size="55">💧</text><text x="200" y="170" text-anchor="middle" font-size="30">🕊️</text>',
    22: '<text x="200" y="160" text-anchor="middle" font-size="55">🏜️</text><text x="200" y="170" text-anchor="middle" font-size="30">📖</text>',
    23: '<text x="200" y="160" text-anchor="middle" font-size="55">⛰️</text><text x="200" y="170" text-anchor="middle" font-size="30">📖</text>',
    24: '<text x="200" y="160" text-anchor="middle" font-size="55">🛏️</text><text x="200" y="170" text-anchor="middle" font-size="30">🚶‍♂️</text>',
    25: '<text x="200" y="160" text-anchor="middle" font-size="55">😇</text><text x="200" y="170" text-anchor="middle" font-size="30">🐷</text>',
    26: '<text x="200" y="160" text-anchor="middle" font-size="55">👧</text><text x="200" y="170" text-anchor="middle" font-size="30">🤲</text>',
    27: '<text x="200" y="160" text-anchor="middle" font-size="55">🍞</text><text x="200" y="170" text-anchor="middle" font-size="30">🐟</text>',
    28: '<text x="200" y="160" text-anchor="middle" font-size="55">🏠</text><text x="200" y="170" text-anchor="middle" font-size="30">🤗</text>',
    29: '<text x="200" y="160" text-anchor="middle" font-size="55">🐴</text><text x="200" y="170" text-anchor="middle" font-size="30">🌿</text>',
    30: '<text x="200" y="160" text-anchor="middle" font-size="55">🍞</text><text x="200" y="170" text-anchor="middle" font-size="30">🍷</text>',
    31: '<text x="200" y="160" text-anchor="middle" font-size="55">✝️</text><text x="200" y="170" text-anchor="middle" font-size="30">❤️</text>',
    32: '<text x="200" y="160" text-anchor="middle" font-size="55">🪨</text><text x="200" y="170" text-anchor="middle" font-size="30">😇</text>',
    33: '<text x="200" y="160" text-anchor="middle" font-size="55">☁️</text><text x="200" y="170" text-anchor="middle" font-size="30">⬆️</text>',
    34: '<text x="200" y="160" text-anchor="middle" font-size="55">💨</text><text x="200" y="170" text-anchor="middle" font-size="30">🔥</text>',
    35: '<text x="200" y="160" text-anchor="middle" font-size="55">🚶‍♂️</text><text x="200" y="170" text-anchor="middle" font-size="30">🦶</text>',
    36: '<text x="200" y="160" text-anchor="middle" font-size="55">⚡</text><text x="200" y="170" text-anchor="middle" font-size="30">😇</text>',
    37: '<text x="200" y="160" text-anchor="middle" font-size="55">⛵</text><text x="200" y="170" text-anchor="middle" font-size="30">📜</text>',
    38: '<text x="200" y="160" text-anchor="middle" font-size="55">🌈</text><text x="200" y="170" text-anchor="middle" font-size="30">🏙️</text>',
  };
  
  const icon = icons[storyId] || '<text x="200" y="160" text-anchor="middle" font-size="50">📖</text>';
  
  return '<svg width="400" height="300" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">\n' +
    '  <defs>\n' +
    '    <linearGradient id="sky' + storyId + '" x1="0%" y1="0%" x2="0%" y2="100%">\n' +
    '      <stop offset="0%" style="stop-color:' + palette[0] + ';stop-opacity:0.3" />\n' +
    '      <stop offset="100%" style="stop-color:' + palette[1] + ';stop-opacity:0.1" />\n' +
    '    </linearGradient>\n' +
    '    <linearGradient id="ground' + storyId + '" x1="0%" y1="0%" x2="0%" y2="100%">\n' +
    '      <stop offset="0%" style="stop-color:' + palette[2] + ';stop-opacity:0.4" />\n' +
    '      <stop offset="100%" style="stop-color:' + palette[0] + ';stop-opacity:0.2" />\n' +
    '    </linearGradient>\n' +
    '  </defs>\n' +
    '  <rect width="400" height="300" fill="url(#sky' + storyId + ')"/>\n' +
    '  <circle cx="340" cy="60" r="40" fill="' + palette[1] + '" opacity="0.8"/>\n' +
    '  <ellipse cx="80" cy="70" rx="40" ry="20" fill="white" opacity="0.7"/>\n' +
    '  <ellipse cx="180" cy="50" rx="35" ry="18" fill="white" opacity="0.6"/>\n' +
    '  <ellipse cx="280" cy="80" rx="30" ry="15" fill="white" opacity="0.5"/>\n' +
    '  <path d="M0,200 Q100,170 200,190 T400,180 L400,300 L0,300 Z" fill="url(#ground' + storyId + ')"/>\n' +
    '  <path d="M0,230 Q150,200 300,220 T400,210 L400,300 L0,300 Z" fill="' + palette[2] + '" opacity="0.3"/>\n' +
    '  ' + icon + '\n' +
    '  <rect x="50" y="220" width="300" height="60" rx="15" fill="white" opacity="0.9"/>\n' +
    '  <text x="200" y="255" text-anchor="middle" font-family=\'Nunito\', Arial, sans-serif" font-size="18" font-weight="bold" fill="' + palette[0] + '">' + title + '</text>\n' +
    '</svg>';
}

// Save illustrations
stories.forEach(story => {
  const svg = generateStoryIllustration(story.id, story.title);
  fs.writeFileSync('dist/assets/images/story-' + story.id + '.svg', svg);
});

console.log('Generated 38 story illustrations');

// Generate CSS
const css = `
/* Bible Stories for Kids - Cheerful Storybook Style */
:root {
  --primary: #4A90D9;
  --primary-light: #7BC3F3;
  --secondary: #F8B500;
  --accent: #FF6B6B;
  --accent-light: #FFB3B3;
  --green: #4ECDC4;
  --green-light: #A8E6CF;
  --bg-cream: #FFFDF5;
  --bg-light: #F8F9FA;
  --text-dark: #2D3436;
  --text-medium: #636E72;
  --text-light: #B2BEC3;
  --white: #FFFFFF;
  --shadow-soft: 0 4px 20px rgba(0,0,0,0.08);
  --shadow-medium: 0 8px 30px rgba(0,0,0,0.12);
  --radius-sm: 12px;
  --radius-md: 20px;
  --radius-lg: 30px;
  --radius-full: 9999px;
  --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  font-size: 16px;
  scroll-behavior: smooth;
}

body {
  font-family: 'Nunito', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: var(--bg-cream);
  color: var(--text-dark);
  line-height: 1.6;
  min-height: 100vh;
  overflow-x: hidden;
}

body::before {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    radial-gradient(circle at 20% 80%, rgba(74, 144, 217, 0.05) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(248, 181, 0, 0.05) 0%, transparent 50%),
    radial-gradient(circle at 40% 40%, rgba(78, 205, 196, 0.05) 0%, transparent 50%);
  pointer-events: none;
  z-index: -1;
}

h1, h2, h3, h4, h5, h6 {
  font-weight: 800;
  line-height: 1.3;
  color: var(--text-dark);
}

h1 { font-size: clamp(2rem, 5vw, 3rem); }
h2 { font-size: clamp(1.5rem, 4vw, 2.25rem); }
h3 { font-size: clamp(1.25rem, 3vw, 1.75rem); }

p {
  font-size: 1.1rem;
  color: var(--text-medium);
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  font-size: 1.1rem;
  font-weight: 700;
  font-family: inherit;
  border: none;
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: var(--transition);
  text-decoration: none;
  white-space: nowrap;
  min-height: 56px;
  min-width: 56px;
}

.btn-primary {
  background: linear-gradient(135deg, var(--primary), var(--primary-light));
  color: var(--white);
  box-shadow: var(--shadow-soft);
}

.btn-primary:hover,
.btn-primary:focus {
  transform: translateY(-2px);
  box-shadow: var(--shadow-medium);
}

.btn-secondary {
  background: linear-gradient(135deg, var(--secondary), #FFD700);
  color: var(--text-dark);
  box-shadow: var(--shadow-soft);
}

.btn-secondary:hover,
.btn-secondary:focus {
  transform: translateY(-2px);
  box-shadow: var(--shadow-medium);
}

.btn-accent {
  background: linear-gradient(135deg, var(--accent), var(--accent-light));
  color: var(--white);
  box-shadow: var(--shadow-soft);
}

.btn-accent:hover,
.btn-accent:focus {
  transform: translateY(-2px);
  box-shadow: var(--shadow-medium);
}

.btn-outline {
  background: transparent;
  border: 3px solid var(--primary);
  color: var(--primary);
}

.btn-outline:hover,
.btn-outline:focus {
  background: var(--primary);
  color: var(--white);
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none !important;
}

.btn-icon {
  padding: 1rem;
  border-radius: var(--radius-md);
}

.card {
  background: var(--white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-soft);
  overflow: hidden;
  transition: var(--transition);
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-medium);
}

.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(255, 253, 245, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(74, 144, 217, 0.1);
  padding: 1rem 1.5rem;
}

.header-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  color: var(--text-dark);
}

.logo-icon {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, var(--primary), var(--primary-light));
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}

.logo-text {
  font-size: 1.5rem;
  font-weight: 800;
  background: linear-gradient(135deg, var(--primary), var(--accent));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.lang-switcher {
  display: flex;
  gap: 0.5rem;
  background: var(--bg-light);
  padding: 0.375rem;
  border-radius: var(--radius-full);
}

.lang-btn {
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
  font-weight: 700;
  font-family: inherit;
  border: none;
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: var(--transition);
  background: transparent;
  color: var(--text-medium);
}

.lang-btn.active {
  background: var(--white);
  color: var(--primary);
  box-shadow: var(--shadow-soft);
}

.main {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
}

.hero {
  text-align: center;
  padding: 3rem 1rem;
  margin-bottom: 2rem;
}

.hero-title {
  background: linear-gradient(135deg, var(--primary), var(--accent), var(--secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1rem;
}

.hero-subtitle {
  font-size: 1.25rem;
  color: var(--text-medium);
  max-width: 600px;
  margin: 0 auto 2rem;
}

.hero-illustration {
  width: 100%;
  max-width: 500px;
  height: auto;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-medium);
}

.testament-section {
  margin-bottom: 3rem;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
  padding-bottom: 0.75rem;
  border-bottom: 3px solid;
}

.section-header.old {
  border-color: var(--primary);
}

.section-header.new {
  border-color: var(--accent);
}

.section-icon {
  width: 56px;
  height: 56px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  flex-shrink: 0;
}

.section-header.old .section-icon {
  background: linear-gradient(135deg, var(--primary), var(--primary-light));
}

.section-header.new .section-icon {
  background: linear-gradient(135deg, var(--accent), var(--accent-light));
}

.section-title {
  font-size: clamp(1.5rem, 3vw, 2rem);
}

.section-header.old .section-title {
  color: var(--primary);
}

.section-header.new .section-title {
  color: var(--accent);
}

.story-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}

.story-card {
  display: block;
  text-decoration: none;
  color: inherit;
}

.story-card-image {
  width: 100%;
  aspect-ratio: 4/3;
  object-fit: cover;
  transition: var(--transition);
}

.story-card:hover .story-card-image {
  transform: scale(1.02);
}

.story-card-content {
  padding: 1.25rem;
}

.story-number {
  display: inline-block;
  font-size: 0.8rem;
  font-weight: 800;
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-full);
  margin-bottom: 0.5rem;
}

.story-card.old .story-number {
  background: rgba(74, 144, 217, 0.15);
  color: var(--primary);
}

.story-card.new .story-number {
  background: rgba(255, 107, 107, 0.15);
  color: var(--accent);
}

.story-card-title {
  font-size: 1.1rem;
  font-weight: 800;
  color: var(--text-dark);
  margin-bottom: 0.25rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.story-card-reference {
  font-size: 0.85rem;
  color: var(--text-light);
  font-weight: 600;
}

.reader-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  margin-bottom: 1.5rem;
  background: var(--white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-soft);
}

.reader-nav {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.reader-title {
  font-size: 1.25rem;
  font-weight: 800;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 300px;
}

.reader-progress {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: var(--text-medium);
  font-weight: 600;
}

.story-reader {
  background: var(--white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-soft);
  overflow: hidden;
}

.story-illustration {
  width: 100%;
  aspect-ratio: 16/9;
  object-fit: cover;
}

.story-content {
  padding: 2rem;
}

.story-meta {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}

.story-badge {
  font-size: 0.85rem;
  font-weight: 700;
  padding: 0.375rem 1rem;
  border-radius: var(--radius-full);
}

.story-badge.old {
  background: rgba(74, 144, 217, 0.15);
  color: var(--primary);
}

.story-badge.new {
  background: rgba(255, 107, 107, 0.15);
  color: var(--accent);
}

.story-reference {
  font-size: 0.9rem;
  color: var(--text-light);
  font-weight: 600;
}

.story-text {
  font-size: 1.25rem;
  line-height: 1.8;
  color: var(--text-dark);
  white-space: pre-wrap;
}

.story-navigation {
  display: flex;
  justify-content: space-between;
  padding: 1.5rem 2rem;
  border-top: 1px solid rgba(0,0,0,0.05);
}

.nav-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.875rem 1.5rem;
  font-size: 1rem;
  font-weight: 700;
}

.quiz-section {
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 2px dashed rgba(74, 144, 217, 0.3);
}

.quiz-title {
  text-align: center;
  margin-bottom: 1.5rem;
  color: var(--primary);
}

.quiz-question {
  background: var(--bg-light);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  margin-bottom: 1rem;
}

.quiz-question-text {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text-dark);
  margin-bottom: 1rem;
}

.quiz-options {
  display: grid;
  gap: 0.75rem;
}

.quiz-option {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.25rem;
  background: var(--white);
  border: 3px solid rgba(0,0,0,0.05);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: var(--transition);
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-dark);
}

.quiz-option:hover {
  border-color: var(--primary-light);
  background: rgba(74, 144, 217, 0.05);
}

.quiz-option.selected {
  border-color: var(--primary);
  background: rgba(74, 144, 217, 0.1);
}

.quiz-option.correct {
  border-color: var(--green);
  background: rgba(78, 205, 196, 0.15);
}

.quiz-option.incorrect {
  border-color: var(--accent);
  background: rgba(255, 107, 107, 0.15);
}

.quiz-option-letter {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  flex-shrink: 0;
  background: var(--bg-light);
  color: var(--text-medium);
}

.quiz-option.selected .quiz-option-letter {
  background: var(--primary);
  color: var(--white);
}

.quiz-option.correct .quiz-option-letter {
  background: var(--green);
  color: var(--white);
}

.quiz-option.incorrect .quiz-option-letter {
  background: var(--accent);
  color: var(--white);
}

.quiz-feedback {
  display: none;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  border-radius: var(--radius-md);
  margin-top: 1rem;
  font-weight: 600;
}

.quiz-feedback.show {
  display: flex;
}

.quiz-feedback.correct {
  background: rgba(78, 205, 196, 0.15);
  color: var(--green);
}

.quiz-feedback.incorrect {
  background: rgba(255, 107, 107, 0.15);
  color: var(--accent);
}

.quiz-stars {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 1.5rem;
}

.star {
  width: 48px;
  height: 48px;
  background: var(--bg-light);
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: var(--text-light);
  transition: var(--transition);
}

.star.earned {
  background: linear-gradient(135deg, var(--secondary), #FFD700);
  color: var(--text-dark);
  transform: scale(1.2);
  animation: starPop 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

@keyframes starPop {
  0% { transform: scale(0); }
  50% { transform: scale(1.4); }
  100% { transform: scale(1.2); }
}

.quiz-complete {
  text-align: center;
  padding: 2rem;
}

.quiz-complete-title {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: var(--primary);
}

.quiz-restart {
  margin-top: 1rem;
}

.lang-notice {
  background: linear-gradient(135deg, rgba(248, 181, 0, 0.1), rgba(255, 107, 107, 0.1));
  border: 2px dashed var(--secondary);
  border-radius: var(--radius-lg);
  padding: 2rem;
  text-align: center;
  margin: 1.5rem 0;
}

.lang-notice-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.lang-notice-title {
  font-size: 1.5rem;
  color: var(--text-dark);
  margin-bottom: 0.5rem;
}

.lang-notice-text {
  color: var(--text-medium);
  max-width: 500px;
  margin: 0 auto;
}

.footer {
  background: var(--white);
  border-top: 1px solid rgba(0,0,0,0.05);
  padding: 2rem 1.5rem;
  margin-top: 3rem;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
  color: var(--text-light);
  font-size: 0.9rem;
}

@media (max-width: 768px) {
  .header {
    padding: 0.75rem 1rem;
  }
  
  .logo-text {
    font-size: 1.25rem;
  }
  
  .main {
    padding: 1.5rem 1rem;
  }
  
  .hero {
    padding: 2rem 0.5rem;
  }
  
  .story-grid {
    grid-template-columns: 1fr;
  }
  
  .story-content {
    padding: 1.5rem;
  }
  
  .story-text {
    font-size: 1.1rem;
  }
  
  .story-navigation {
    padding: 1rem 1.5rem;
    flex-direction: column;
    gap: 1rem;
  }
  
  .nav-btn {
    width: 100%;
    justify-content: center;
  }
  
  .reader-header {
    flex-wrap: wrap;
    gap: 1rem;
  }
  
  .reader-title {
    max-width: 100%;
    order: 3;
    width: 100%;
    text-align: center;
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.story-card {
  animation: fadeInUp 0.5s ease forwards;
  opacity: 0;
}

.story-card:nth-child(1) { animation-delay: 0.05s; }
.story-card:nth-child(2) { animation-delay: 0.1s; }
.story-card:nth-child(3) { animation-delay: 0.15s; }
.story-card:nth-child(4) { animation-delay: 0.2s; }
.story-card:nth-child(5) { animation-delay: 0.25s; }
.story-card:nth-child(6) { animation-delay: 0.3s; }
.story-card:nth-child(7) { animation-delay: 0.35s; }
.story-card:nth-child(8) { animation-delay: 0.4s; }
.story-card:nth-child(9) { animation-delay: 0.45s; }
.story-card:nth-child(10) { animation-delay: 0.5s; }
.story-card:nth-child(11) { animation-delay: 0.55s; }
.story-card:nth-child(12) { animation-delay: 0.6s; }
.story-card:nth-child(13) { animation-delay: 0.65s; }
.story-card:nth-child(14) { animation-delay: 0.7s; }
.story-card:nth-child(15) { animation-delay: 0.75s; }
.story-card:nth-child(16) { animation-delay: 0.8s; }
.story-card:nth-child(17) { animation-delay: 0.85s; }
.story-card:nth-child(18) { animation-delay: 0.9s; }
.story-card:nth-child(19) { animation-delay: 0.95s; }

:focus-visible {
  outline: 3px solid var(--primary);
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

@media print {
  .header,
  .story-navigation,
  .quiz-section,
  .lang-switcher {
    display: none !important;
  }
  
  .story-reader {
    box-shadow: none;
    border: 1px solid #ddd;
  }
  
  body {
    background: white;
  }
}
`;

fs.writeFileSync('dist/css/style.css', css);
console.log('Generated CSS');

// Generate main JS
const js = `/**
 * Bible Stories for Kids - Main Application
 * Cheerful, responsive storybook web app
 */

const STORIES = ${JSON.stringify(stories, null, 2)};

let currentLanguage = 'en';
let currentStoryIndex = 0;
let quizState = {
  currentQuestion: 0,
  answers: [],
  stars: 0,
  completed: false
};

const elements = {};

document.addEventListener('DOMContentLoaded', () => {
  cacheElements();
  detectPage();
  setupEventListeners();
  applyLanguage();
});

function cacheElements() {
  elements.langButtons = document.querySelectorAll('.lang-btn');
  elements.storyCards = document.querySelectorAll('.story-card');
  elements.prevBtn = document.getElementById('prev-btn');
  elements.nextBtn = document.getElementById('next-btn');
  elements.quizOptions = document.querySelectorAll('.quiz-option');
  elements.quizFeedback = document.getElementById('quiz-feedback');
  elements.quizStars = document.querySelectorAll('.star');
  elements.restartQuiz = document.getElementById('restart-quiz');
}

function detectPage() {
  const path = window.location.pathname;
  // The story readers live in the story/ folder. (Was includes('story.html')
  // — but 'biblestory.html' contains 'story.html' as a substring, so the
  // map page was wrongly treated as a story reader and no stations were
  // built. That is why the Bible map showed no stories in the offline app.)
  if (path.includes('/story/')) {
    initStoryReader();
  } else {
    initHomePage();
  }
}

function initHomePage() {
  elements.storyCards.forEach(card => {
    card.addEventListener('click', (e) => {
    });
  });
}

function initStoryReader() {
  const params = new URLSearchParams(window.location.search);
  const storyId = parseInt(params.get('id') || '1', 10);
  const story = STORIES.find(s => s.id === storyId) || STORIES[0];
  currentStoryIndex = STORIES.findIndex(s => s.id === storyId);
  
  renderStory(story);
  setupStoryNavigation(story);
  initQuiz(story);
}

function renderStory(story) {
  const illustration = document.getElementById('story-illustration');
  if (illustration) {
    // Relative path: the reader lives in story/, so go up one level to
    // bible/ first. (Was '/bible/...' absolute in dist/ — that resolves
    // to file:///bible/... and 404s in the offline Windows app. The
    // build.js template had plain 'assets/...', which resolves to
    // story/assets/... and 404s everywhere.)
    illustration.src = '../assets/images/story-' + story.id + '.svg';
    illustration.alt = 'Illustration for ' + story.title;
  }
  
  const badge = document.getElementById('story-badge');
  if (badge) {
    badge.textContent = story.testament === 'old' ? 'Old Testament' : 'New Testament';
    badge.className = 'story-badge ' + story.testament;
  }
  
  const reference = document.getElementById('story-reference');
  if (reference) {
    reference.textContent = story.reference;
  }
  
  const title = document.getElementById('story-title');
  if (title) {
    title.textContent = story.title;
  }
  
  const text = document.getElementById('story-text');
  if (text) {
    text.textContent = story.text;
  }
  
  const readerTitle = document.getElementById('reader-title');
  if (readerTitle) {
    readerTitle.textContent = story.title;
  }
  
  const progress = document.getElementById('reader-progress');
  if (progress) {
    progress.textContent = 'Story ' + story.id + ' of ' + STORIES.length;
  }
  
  document.title = story.title + ' - Bible Stories for Kids';
}

function setupStoryNavigation(story) {
  const prevBtn = elements.prevBtn;
  const nextBtn = elements.nextBtn;
  const prevBtnBottom = document.getElementById('prev-btn-bottom');
  const nextBtnBottom = document.getElementById('next-btn-bottom');
  
  if (prevBtn) {
    if (currentStoryIndex > 0) {
      const prevStory = STORIES[currentStoryIndex - 1];
      prevBtn.href = 'story.html?id=' + prevStory.id;
      prevBtn.style.display = 'inline-flex';
      const prevText = prevBtn.querySelector('.nav-btn-text');
      if (prevText) prevText.textContent = 'Previous';
    } else {
      prevBtn.style.display = 'none';
    }
  }
  
  if (prevBtnBottom) {
    if (currentStoryIndex > 0) {
      const prevStory = STORIES[currentStoryIndex - 1];
      prevBtnBottom.href = 'story.html?id=' + prevStory.id;
      prevBtnBottom.style.display = 'inline-flex';
      const prevText = prevBtnBottom.querySelector('.nav-btn-text');
      if (prevText) prevText.textContent = 'Previous Story';
    } else {
      prevBtnBottom.style.display = 'none';
    }
  }
  
  if (nextBtn) {
    if (currentStoryIndex < STORIES.length - 1) {
      const nextStory = STORIES[currentStoryIndex + 1];
      nextBtn.href = 'story.html?id=' + nextStory.id;
      nextBtn.style.display = 'inline-flex';
      const nextText = nextBtn.querySelector('.nav-btn-text');
      if (nextText) nextText.textContent = 'Next';
    } else {
      nextBtn.style.display = 'none';
    }
  }
  
  if (nextBtnBottom) {
    if (currentStoryIndex < STORIES.length - 1) {
      const nextStory = STORIES[currentStoryIndex + 1];
      nextBtnBottom.href = 'story.html?id=' + nextStory.id;
      nextBtnBottom.style.display = 'inline-flex';
      const nextText = nextBtnBottom.querySelector('.nav-btn-text');
      if (nextText) nextText.textContent = 'Next Story';
    } else {
      nextBtnBottom.style.display = 'none';
    }
  }
}

function initQuiz(story) {
  quizState = {
    currentQuestion: 0,
    answers: [],
    stars: 0,
    completed: false
  };
  
  renderQuizQuestion(story);
  updateStars();
}

function renderQuizQuestion(story) {
  const quizContainer = document.getElementById('quiz-container');
  if (!quizContainer) return;
  
  const question = story.quiz[quizState.currentQuestion];
  if (!question) {
    showQuizComplete();
    return;
  }
  
  let optionsHtml = '';
  question.options.forEach((opt, i) => {
    optionsHtml += '<button class="quiz-option" data-index="' + i + '" role="radio" aria-checked="false" tabindex="0">';
    optionsHtml += '<span class="quiz-option-letter">' + String.fromCharCode(65 + i) + '</span>';
    optionsHtml += '<span>' + opt + '</span>';
    optionsHtml += '</button>';
  });
  
  quizContainer.innerHTML = '<div class="quiz-question" data-question="' + quizState.currentQuestion + '">' +
    '<h3 class="quiz-question-text">Question ' + (quizState.currentQuestion + 1) + ' of 3</h3>' +
    '<p class="quiz-question-text">' + question.q + '</p>' +
    '<div class="quiz-options" role="radiogroup" aria-label="Answer options">' + optionsHtml + '</div>' +
    '<div id="quiz-feedback" class="quiz-feedback" role="alert" aria-live="polite"></div>' +
    '</div>';
  
  document.querySelectorAll('.quiz-option').forEach(btn => {
    btn.addEventListener('click', () => handleQuizAnswer(story, parseInt(btn.dataset.index, 10)));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleQuizAnswer(story, parseInt(btn.dataset.index, 10));
      }
    });
  });
}

function handleQuizAnswer(story, selectedIndex) {
  const question = story.quiz[quizState.currentQuestion];
  const isCorrect = selectedIndex === question.answer;
  
  document.querySelectorAll('.quiz-option').forEach((btn, i) => {
    btn.disabled = true;
    btn.setAttribute('aria-checked', 'false');
    if (i === question.answer) {
      btn.classList.add('correct');
    } else if (i === selectedIndex && !isCorrect) {
      btn.classList.add('incorrect');
    }
    if (i === selectedIndex) {
      btn.setAttribute('aria-checked', 'true');
    }
  });
  
  const feedback = document.getElementById('quiz-feedback');
  if (feedback) {
    feedback.className = 'quiz-feedback show ' + (isCorrect ? 'correct' : 'incorrect');
    feedback.innerHTML = '<span class="feedback-icon">' + (isCorrect ? '✨' : '💡') + '</span>' +
      '<span>' + (isCorrect ? 'Correct! Great job!' : 'Not quite. The answer is: ' + question.options[question.answer]) + '</span>';
  }
  
  quizState.answers.push({ question: quizState.currentQuestion, selected: selectedIndex, correct: isCorrect });
  if (isCorrect) quizState.stars++;
  
  setTimeout(() => {
    quizState.currentQuestion++;
    if (quizState.currentQuestion < story.quiz.length) {
      renderQuizQuestion(story);
    } else {
      showQuizComplete();
    }
  }, 2000);
}

function showQuizComplete() {
  quizState.completed = true;
  const quizContainer = document.getElementById('quiz-container');
  if (!quizContainer) return;
  
  const messages = [
    'Amazing! You know this story so well!',
    'Great job! You remembered the details!',
    'Well done! Keep learning God\\'s Word!'
  ];
  
  let starsHtml = '';
  for (let i = 0; i < 3; i++) {
    starsHtml += '<div class="star ' + (i < quizState.stars ? 'earned' : '') + '" style="animation-delay: ' + (i * 0.2) + 's">★</div>';
  }
  
  quizContainer.innerHTML = '<div class="quiz-complete">' +
    '<h3 class="quiz-complete-title">' + messages[Math.min(quizState.stars, messages.length - 1)] + '</h3>' +
    '<div class="quiz-stars">' + starsHtml + '</div>' +
    '<p>You got ' + quizState.stars + ' out of 3 stars!</p>' +
    '<button id="restart-quiz" class="btn btn-primary" style="margin-top: 1rem;">Try Again</button>' +
    '</div>';
  
  document.getElementById('restart-quiz')?.addEventListener('click', () => {
    const params = new URLSearchParams(window.location.search);
    const storyId = parseInt(params.get('id') || '1', 10);
    const story = STORIES.find(s => s.id === storyId) || STORIES[0];
    initQuiz(story);
  });
}

function updateStars() {
  elements.quizStars.forEach((star, i) => {
    star.classList.toggle('earned', i < quizState.stars);
  });
}

function setupEventListeners() {
  elements.langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      currentLanguage = btn.dataset.lang;
      applyLanguage();
      updateLangButtons();
    });
  });
  
  document.querySelectorAll('.story-card').forEach(card => {
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });
}

function applyLanguage() {
  document.documentElement.lang = currentLanguage;
  
  const texts = {
    en: {
      oldTestament: 'Old Testament',
      newTestament: 'New Testament',
      previous: 'Previous',
      next: 'Next',
      correct: 'Correct! Great job!',
      incorrect: 'Not quite. The answer is: ',
      tryAgain: 'Try Again',
      comingSoon: 'Ateso coming soon!',
      comingSoonDesc: 'We\\'re working hard to bring you Bible stories in Ateso. Check back soon!'
    },
    ao: {
      oldTestament: 'Ateso: Old Testament',
      newTestament: 'Ateso: New Testament',
      previous: 'Ateso: Previous',
      next: 'Ateso: Next',
      correct: 'Ateso: Correct!',
      incorrect: 'Ateso: Answer is ',
      tryAgain: 'Ateso: Try Again',
      comingSoon: 'Ateso iyon eitomon!',
      comingSoonDesc: 'Twenyingunet ijo biblia ne Ateso. Alosit akidwe!'
    }
  };
  
  const t = texts[currentLanguage];
  
  document.querySelectorAll('.section-title').forEach((el, i) => {
    if (i === 0) el.textContent = t.oldTestament;
    if (i === 1) el.textContent = t.newTestament;
  });
  
  document.querySelectorAll('.story-badge').forEach(badge => {
    badge.textContent = badge.classList.contains('old') ? t.oldTestament : t.newTestament;
  });
  
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const prevBtnBottom = document.getElementById('prev-btn-bottom');
  const nextBtnBottom = document.getElementById('next-btn-bottom');
  
  if (prevBtn) prevBtn.querySelector('.nav-btn-text').textContent = t.previous;
  if (nextBtn) nextBtn.querySelector('.nav-btn-text').textContent = t.next;
  if (prevBtnBottom) prevBtnBottom.querySelector('.nav-btn-text').textContent = t.previous + ' Story';
  if (nextBtnBottom) nextBtnBottom.querySelector('.nav-btn-text').textContent = t.next + ' Story';
  
  const noticeTitle = document.querySelector('.lang-notice-title');
  const noticeText = document.querySelector('.lang-notice-text');
  if (noticeTitle) noticeTitle.textContent = t.comingSoon;
  if (noticeText) noticeText.textContent = t.comingSoonDesc;
  
  // (Was includes('story.html') — 'biblestory.html' contains that
  // substring, so this wrongly ran on the map page too.)
  if (window.location.pathname.includes('/story/')) {
    const params = new URLSearchParams(window.location.search);
    const storyId = parseInt(params.get('id') || '1', 10);
    const story = STORIES.find(s => s.id === storyId) || STORIES[0];
    if (quizState.completed) {
      showQuizComplete();
    } else {
      renderQuizQuestion(story);
    }
  }
}

function updateLangButtons() {
  elements.langButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLanguage);
    btn.setAttribute('aria-pressed', btn.dataset.lang === currentLanguage);
  });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/bible/sw.js').catch(() => {});
  });
  // When a new version takes over, reload once so the visitor always
  // sees the latest files instead of the old cached ones. Only reload
  // if this page was already controlled (not on first visit).
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (hadController) window.location.reload();
  });
}
`;

fs.writeFileSync('dist/js/app.js', js);
console.log('Generated JavaScript');

// Generate biblestory.php
const oldTestamentStories = stories.filter(s => s.testament === 'old');
const newTestamentStories = stories.filter(s => s.testament === 'new');

let oldTestamentHtml = '';
oldTestamentStories.forEach(story => {
  oldTestamentHtml += '<a href="story/story.html?id=' + story.id + '" class="story-card old" role="listitem" tabindex="0">\n';
  oldTestamentHtml += '  <img class="story-card-image" src="assets/images/story-' + story.id + '.svg" alt="" loading="lazy" width="400" height="300">\n';
  oldTestamentHtml += '  <div class="story-card-content">\n';
  oldTestamentHtml += '    <span class="story-number">Story ' + story.id + '</span>\n';
  oldTestamentHtml += '    <h3 class="story-card-title">' + story.title + '</h3>\n';
  oldTestamentHtml += '    <p class="story-card-reference">' + story.reference + '</p>\n';
  oldTestamentHtml += '  </div>\n';
  oldTestamentHtml += '</a>\n';
});

let newTestamentHtml = '';
newTestamentStories.forEach(story => {
  newTestamentHtml += '<a href="story/story.html?id=' + story.id + '" class="story-card new" role="listitem" tabindex="0">\n';
  newTestamentHtml += '  <img class="story-card-image" src="assets/images/story-' + story.id + '.svg" alt="" loading="lazy" width="400" height="300">\n';
  newTestamentHtml += '  <div class="story-card-content">\n';
  newTestamentHtml += '    <span class="story-number">Story ' + story.id + '</span>\n';
  newTestamentHtml += '    <h3 class="story-card-title">' + story.title + '</h3>\n';
  newTestamentHtml += '    <p class="story-card-reference">' + story.reference + '</p>\n';
  newTestamentHtml += '  </div>\n';
  newTestamentHtml += '</a>\n';
});

const indexHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Bible Stories for Kids - A cheerful, responsive web app with 38 Bible stories, quizzes, and illustrations for children ages 4-10">
  <meta name="theme-color" content="#4A90D9">
  <title>Bible Stories for Kids</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">
  <link rel="manifest" href="manifest.json">
  <link rel="icon" type="image/svg+xml" href="assets/images/favicon.svg">
</head>
<body>
  <header class="header" role="banner">
    <div class="header-inner">
      <a href="biblestory.php" class="logo" aria-label="Bible Stories for Kids - Home">
        <div class="logo-icon" aria-hidden="true">📖</div>
        <span class="logo-text">Bible Stories for Kids</span>
      </a>
      <div class="lang-switcher" role="group" aria-label="Language selection">
        <button class="lang-btn active" data-lang="en" aria-pressed="true">English</button>
        <button class="lang-btn" data-lang="ao" aria-pressed="false">Ateso</button>
      </div>
    </div>
  </header>

  <main class="main" role="main">
    <section class="hero" aria-labelledby="hero-title">
      <h1 id="hero-title" class="hero-title">Bible Stories for Kids</h1>
      <p class="hero-subtitle">38 beautiful Bible stories with illustrations, simple retellings, and fun quizzes for children ages 4-10</p>
      <svg class="hero-illustration" viewBox="0 0 500 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="img">
        <defs>
          <linearGradient id="heroSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style="stop-color:#4A90D9;stop-opacity:0.3" />
            <stop offset="100%" style="stop-color:#F8B500;stop-opacity:0.1" />
          </linearGradient>
        </defs>
        <rect width="500" height="300" fill="url(#heroSky)"/>
        <circle cx="420" cy="60" r="50" fill="#F8B500" opacity="0.8"/>
        <ellipse cx="100" cy="80" rx="50" ry="25" fill="white" opacity="0.7"/>
        <ellipse cx="220" cy="50" rx="45" ry="22" fill="white" opacity="0.6"/>
        <path d="M0,180 Q125,140 250,160 T500,150 L500,300 L0,300 Z" fill="#4ECDC4" opacity="0.3"/>
        <text x="250" y="140" text-anchor="middle" font-family="'Nunito', Arial, sans-serif" font-size="80">📖</text>
        <text x="250" y="230" text-anchor="middle" font-family="'Nunito', Arial, sans-serif" font-size="28" font-weight="bold" fill="#4A90D9">38 Stories</text>
      </svg>
    </section>

    <section class="testament-section" aria-labelledby="ot-title">
      <div class="section-header old">
        <div class="section-icon" aria-hidden="true">📜</div>
        <h2 id="ot-title" class="section-title">Old Testament</h2>
      </div>
      <div class="story-grid" role="list" aria-label="Old Testament stories 1-19">
` + oldTestamentHtml + `
      </div>
    </section>

    <section class="testament-section" aria-labelledby="nt-title">
      <div class="section-header new">
        <div class="section-icon" aria-hidden="true">✝️</div>
        <h2 id="nt-title" class="section-title">New Testament</h2>
      </div>
      <div class="story-grid" role="list" aria-label="New Testament stories 20-38">
` + newTestamentHtml + `
      </div>
    </section>
  </main>

  <footer class="footer" role="contentinfo">
    <div class="footer-content">
      <p>Bible Stories for Kids — 38 Original Retellings for Children</p>
      <p>Built with love for young readers everywhere</p>
    </div>
  </footer>

  <script src="js/app.js"></script>
</body>
</html>`;

fs.writeFileSync('dist/biblestory.php', indexHtml);
console.log('Generated biblestory.php');

// Generate story.html
const storyHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Read Bible stories for kids with illustrations and quizzes">
  <meta name="theme-color" content="#4A90D9">
  <title>Bible Stories for Kids</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../css/style.css?v=20261109-37">
  <link rel="manifest" href="../manifest.json?v=20261109-37">
</head>
<body>
  <header class="header" role="banner">
    <div class="header-inner">
      <a href="../biblestory.php" class="logo" aria-label="Bible Stories for Kids - Home">
        <div class="logo-icon" aria-hidden="true">📖</div>
        <span class="logo-text">Bible Stories for Kids</span>
      </a>
      <div class="lang-switcher" role="group" aria-label="Language selection">
        <button class="lang-btn active" data-lang="en" aria-pressed="true">English</button>
        <button class="lang-btn" data-lang="ao" aria-pressed="false">Ateso</button>
      </div>
    </div>
  </header>

  <main class="main" role="main">
    <div class="reader-header">
      <div class="reader-nav">
        <a id="prev-btn" class="btn btn-outline btn-icon" href="#" aria-label="Previous story">
          <span aria-hidden="true">←</span>
          <span class="nav-btn-text">Previous</span>
        </a>
        <h1 id="reader-title" class="reader-title">Story Title</h1>
        <a id="next-btn" class="btn btn-outline btn-icon" href="#" aria-label="Next story">
          <span class="nav-btn-text">Next</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
      <div id="reader-progress" class="reader-progress" aria-label="Story progress">Story 1 of 38</div>
    </div>

    <article class="story-reader">
      <img id="story-illustration" class="story-illustration" src="" alt="" width="800" height="450">
      <div class="story-content">
        <div class="story-meta">
          <span id="story-badge" class="story-badge old">Old Testament</span>
          <span id="story-reference" class="story-reference">Genesis 1-2</span>
        </div>
        <h1 id="story-title" class="story-title">Story Title</h1>
        <div id="story-text" class="story-text" role="article">Story text will appear here.</div>
      </div>
      <nav class="story-navigation" aria-label="Story navigation">
        <a id="prev-btn-bottom" class="btn btn-primary nav-btn" href="#">
          <span aria-hidden="true">←</span>
          <span class="nav-btn-text">Previous Story</span>
        </a>
        <a id="next-btn-bottom" class="btn btn-primary nav-btn" href="#">
          <span class="nav-btn-text">Next Story</span>
          <span aria-hidden="true">→</span>
        </a>
      </nav>
    </article>

    <section class="quiz-section" aria-labelledby="quiz-title">
      <h2 id="quiz-title" class="quiz-title">Quiz Time! 🌟</h2>
      <div id="quiz-container" role="region" aria-label="Interactive quiz">
      </div>
    </section>

    <div class="lang-notice" id="lang-notice">
      <div class="lang-notice-icon" aria-hidden="true">🌍</div>
      <h3 class="lang-notice-title">Ateso coming soon!</h3>
      <p class="lang-notice-text">We're working hard to bring you Bible stories in Ateso. Check back soon!</p>
    </div>
  </main>

  <footer class="footer" role="contentinfo">
    <div class="footer-content">
      <p>Bible Stories for Kids — 38 Original Retellings for Children</p>
      <p>Built with love for young readers everywhere</p>
    </div>
  </footer>

  <script src="../js/app.js?v=20261109-37"></script>
</body>
</html>`;

fs.writeFileSync('dist/story.html', storyHtml);
console.log('Generated story.html');

// Generate manifest.json
const manifest = {
  name: "Bible Stories for Kids",
  short_name: "Bible Kids",
  description: "38 cheerful Bible stories with illustrations and quizzes for children ages 4-10",
  start_url: "/biblestory.php",
  display: "standalone",
  background_color: "#FFFDF5",
  theme_color: "#4A90D9",
  orientation: "portrait-primary",
  icons: [
    {
      src: "assets/images/icon-192.svg",
      sizes: "192x192",
      type: "image/svg+xml",
      purpose: "any maskable"
    },
    {
      src: "assets/images/icon-512.svg",
      sizes: "512x512",
      type: "image/svg+xml",
      purpose: "any maskable"
    }
  ],
  categories: ["education", "books"],
  lang: "en"
};

fs.writeFileSync('dist/manifest.json', JSON.stringify(manifest, null, 2));
console.log('Generated manifest.json');

// Generate favicon and icons
const faviconSvg = '<svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">\n' +
  '  <rect width="32" height="32" rx="6" fill="#4A90D9"/>\n' +
  '  <text x="16" y="23" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="white">📖</text>\n' +
  '</svg>';

fs.writeFileSync('dist/assets/images/favicon.svg', faviconSvg);

const icon192 = '<svg width="192" height="192" viewBox="0 0 192 192" xmlns="http://www.w3.org/2000/svg">\n' +
  '  <rect width="192" height="192" rx="36" fill="#4A90D9"/>\n' +
  '  <text x="96" y="130" text-anchor="middle" font-family="Arial, sans-serif" font-size="100" fill="white">📖</text>\n' +
  '</svg>';

const icon512 = '<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">\n' +
  '  <rect width="512" height="512" rx="96" fill="#4A90D9"/>\n' +
  '  <text x="256" y="350" text-anchor="middle" font-family="Arial, sans-serif" font-size="280" fill="white">📖</text>\n' +
  '</svg>';

fs.writeFileSync('dist/assets/images/icon-192.svg', icon192);
fs.writeFileSync('dist/assets/images/icon-512.svg', icon512);

// Generate service worker
const sw = `const CACHE_NAME = 'bible-stories-20261109-37';
const urlsToCache = [
  '/bible/',
  '/bible/biblestory.php',
  '/bible/story/story.html',
  '/bible/story/story1.html',
  '/bible/css/style.css',
  '/bible/js/app.js',
  '/bible/manifest.json',
  '/bible/assets/images/favicon.svg',
  '/bible/assets/images/icon-192.svg',
  '/bible/assets/images/icon-512.svg',
  '/bible/assets/images/map/map-bg.jpg'
];

for (let i = 1; i <= 38; i++) {
  urlsToCache.push('/bible/assets/images/story-' + i + '.svg');
}

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request).then(response => {
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }
          const responseToCache = response.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, responseToCache);
          });
          return response;
        });
      })
  );
});`;

fs.writeFileSync('dist/sw.js', sw);
console.log('Generated service worker');

console.log('Build complete! Static site generated in dist/');
console.log('Run "npx serve dist" to preview locally.');