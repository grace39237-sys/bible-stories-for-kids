/**
 * Bible Stories for Kids - Main Application
 * Cheerful, responsive storybook web app
 */

const STORIES = [
  {
    "id": 1,
    "title": "Creation of the World",
    "reference": "Genesis 1-2",
    "testament": "old",
    "text": "In the beginning, God made everything. He made light and dark, sky and sea, land and plants. He made the sun, moon, and stars. He made fish, birds, and animals. Last, He made people — a man and a woman. God looked at all He made and said it was very good. Then He rested on the seventh day.",
    "quiz": [
      {
        "q": "What did God make first?",
        "options": [
          "Light",
          "People",
          "Animals",
          "Plants"
        ],
        "answer": 0
      },
      {
        "q": "What did God say about His creation?",
        "options": [
          "It was okay",
          "It was very good",
          "It was bad",
          "It was small"
        ],
        "answer": 1
      },
      {
        "q": "What did God do on the seventh day?",
        "options": [
          "Made more animals",
          "Rested",
          "Made the stars",
          "Made people"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 2,
    "title": "Adam and Eve",
    "reference": "Genesis 2-3",
    "testament": "old",
    "text": "God put Adam and Eve in a beautiful garden. They could eat from any tree except one. A sneaky snake told Eve to eat the forbidden fruit. She ate it and gave some to Adam. They disobeyed God and had to leave the garden. But God still loved them and promised to send a Savior one day.",
    "quiz": [
      {
        "q": "What was the one rule in the garden?",
        "options": [
          "Don't talk to animals",
          "Don't eat from one tree",
          "Don't swim in the river",
          "Don't pick flowers"
        ],
        "answer": 1
      },
      {
        "q": "Who told Eve to eat the fruit?",
        "options": [
          "Adam",
          "God",
          "A snake",
          "A bird"
        ],
        "answer": 2
      },
      {
        "q": "What did God promise after they left?",
        "options": [
          "A new garden",
          "To send a Savior",
          "More fruit",
          "A new home"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 3,
    "title": "Noah's Ark",
    "reference": "Genesis 6-9",
    "testament": "old",
    "text": "People were doing bad things, but Noah loved God. God told Noah to build a big boat called an ark. Noah put two of every animal inside. Rain fell for 40 days and 40 nights. The ark floated safely. When the water went down, God put a rainbow in the sky as a promise never to flood the whole earth again.",
    "quiz": [
      {
        "q": "How long did it rain?",
        "options": [
          "10 days",
          "40 days",
          "7 days",
          "100 days"
        ],
        "answer": 1
      },
      {
        "q": "How many of each animal went on the ark?",
        "options": [
          "One",
          "Two",
          "Three",
          "Four"
        ],
        "answer": 1
      },
      {
        "q": "What did God put in the sky as a promise?",
        "options": [
          "A star",
          "A rainbow",
          "A cloud",
          "The sun"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 4,
    "title": "Abraham is Called by God",
    "reference": "Genesis 12",
    "testament": "old",
    "text": "God told Abraham to leave his home and go to a new land. God promised to bless him and make his family very big. Abraham trusted God and obeyed. He took his wife Sarah and his nephew Lot. They traveled to the land God showed them. God kept His promises to Abraham.",
    "quiz": [
      {
        "q": "What did God ask Abraham to do?",
        "options": [
          "Build a boat",
          "Leave his home",
          "Climb a mountain",
          "Plant a garden"
        ],
        "answer": 1
      },
      {
        "q": "What did God promise Abraham?",
        "options": [
          "A new name",
          "A big family",
          "A crown",
          "A horse"
        ],
        "answer": 1
      },
      {
        "q": "Who went with Abraham?",
        "options": [
          "His brother",
          "His wife Sarah and nephew Lot",
          "His parents",
          "His friends"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 5,
    "title": "Abraham and Isaac",
    "reference": "Genesis 22",
    "testament": "old",
    "text": "God gave Abraham a son named Isaac when he was very old. One day God tested Abraham. He asked Abraham to give Isaac back to Him. Abraham trusted God and obeyed. But just in time, God stopped him and gave a ram instead. God saw Abraham's faith and blessed him even more.",
    "quiz": [
      {
        "q": "What was Abraham's son's name?",
        "options": [
          "Jacob",
          "Isaac",
          "Joseph",
          "David"
        ],
        "answer": 1
      },
      {
        "q": "What did God ask Abraham to do?",
        "options": [
          "Give Isaac back to Him",
          "Build an altar",
          "Move away",
          "Pray more"
        ],
        "answer": 0
      },
      {
        "q": "What did God provide instead of Isaac?",
        "options": [
          "A lamb",
          "A ram",
          "A goat",
          "A bull"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 6,
    "title": "Joseph and the Coat of Many Colors",
    "reference": "Genesis 37, 39-45",
    "testament": "old",
    "text": "Jacob loved his son Joseph best and gave him a colorful coat. Joseph's brothers were jealous and sold him to traders. Joseph went to Egypt and worked hard. God helped him understand dreams. He became a ruler in Egypt. When his brothers came for food, Joseph forgave them. God turned their bad choices into good.",
    "quiz": [
      {
        "q": "What special gift did Jacob give Joseph?",
        "options": [
          "A horse",
          "A colorful coat",
          "A ring",
          "A sword"
        ],
        "answer": 1
      },
      {
        "q": "Where did Joseph end up?",
        "options": [
          "Egypt",
          "Israel",
          "Babylon",
          "Canaan"
        ],
        "answer": 0
      },
      {
        "q": "What did Joseph do when his brothers came for food?",
        "options": [
          "Sent them away",
          "Forgave them",
          "Put them in jail",
          "Made them slaves"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 7,
    "title": "Joseph in Egypt",
    "reference": "Genesis 39-45",
    "testament": "old",
    "text": "Joseph worked in Egypt. God was with him. But a lie put Joseph in prison. God was with him there. Joseph told Pharaoh what his dreams meant: seven good years, then seven bad years with no food. Pharaoh put Joseph in charge of all Egypt. Joseph saved food in the good years. When his brothers came to buy food, Joseph was kind to them. God took care of them all.",
    "quiz": [
      {
        "q": "Who told Pharaoh what his dreams meant?",
        "options": [
          "Joseph",
          "Moses",
          "Aaron",
          "David"
        ],
        "answer": 0
      },
      {
        "q": "What did the dreams mean?",
        "options": [
          "Seven good years, then seven bad years",
          "A big flood",
          "A new king",
          "A long war"
        ],
        "answer": 0
      },
      {
        "q": "What did Pharaoh do?",
        "options": [
          "Put Joseph in prison",
          "Put Joseph in charge of all Egypt",
          "Sent Joseph away",
          "Made Joseph a soldier"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 8,
    "title": "Moses and the Burning Bush",
    "reference": "Exodus 3",
    "testament": "old",
    "text": "Moses was taking care of sheep when he saw a bush on fire but not burning up. God spoke from the bush! God told Moses to go save His people from Egypt. Moses was scared but God promised to be with him. God said His name is 'I AM.' Moses obeyed and went to Pharaoh.",
    "quiz": [
      {
        "q": "What was special about the bush?",
        "options": [
          "It was very big",
          "It was on fire but did not burn up",
          "It had fruit",
          "It glowed"
        ],
        "answer": 1
      },
      {
        "q": "What did God tell Moses to do?",
        "options": [
          "Build a boat",
          "Save His people from Egypt",
          "Climb a mountain",
          "Write a book"
        ],
        "answer": 1
      },
      {
        "q": "What name did God give for Himself?",
        "options": [
          "Lord",
          "I AM",
          "King",
          "Father"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 9,
    "title": "The Plagues of Egypt",
    "reference": "Exodus 7-12",
    "testament": "old",
    "text": "God's people were slaves in Egypt. God sent Moses to tell Pharaoh to let them go. Pharaoh said no. So God sent ten plagues: water turned to blood, frogs, bugs, flies, sick animals, sores, hail, locusts, darkness, and the worst — the firstborn sons died. Finally Pharaoh let God's people go.",
    "quiz": [
      {
        "q": "Who was the leader of Egypt?",
        "options": [
          "Pharaoh",
          "King",
          "Emperor",
          "Caesar"
        ],
        "answer": 0
      },
      {
        "q": "How many plagues did God send?",
        "options": [
          "Five",
          "Ten",
          "Seven",
          "Twelve"
        ],
        "answer": 1
      },
      {
        "q": "What was the last plague?",
        "options": [
          "Darkness",
          "Locusts",
          "Firstborn sons died",
          "Hail"
        ],
        "answer": 2
      }
    ]
  },
  {
    "id": 10,
    "title": "The Parting of the Red Sea",
    "reference": "Exodus 14",
    "testament": "old",
    "text": "God's people left Egypt but Pharaoh chased them with his army. They were trapped by the Red Sea. God told Moses to stretch out his hand. A strong wind blew all night and split the sea! The people walked through on dry ground. When the army followed, the water crashed back. God saved His people!",
    "quiz": [
      {
        "q": "What was in front of God's people?",
        "options": [
          "A mountain",
          "The Red Sea",
          "A desert",
          "A river"
        ],
        "answer": 1
      },
      {
        "q": "Who chased them?",
        "options": [
          "Pharaoh's army",
          "Wild animals",
          "Thieves",
          "Giant waves"
        ],
        "answer": 0
      },
      {
        "q": "How did they cross the sea?",
        "options": [
          "On a boat",
          "Swam",
          "Walked on dry ground",
          "On a bridge"
        ],
        "answer": 2
      }
    ]
  },
  {
    "id": 11,
    "title": "The Walls of Jericho",
    "reference": "Joshua 6",
    "testament": "old",
    "text": "God's people came to the city of Jericho. It had big, strong walls. God told Joshua to march around the city once a day for six days. On the seventh day, march seven times. Then the priests blew trumpets and everyone shouted. The walls fell down flat! God gave them the city without a fight.",
    "quiz": [
      {
        "q": "How many days did they march once around?",
        "options": [
          "Three",
          "Six",
          "Seven",
          "Ten"
        ],
        "answer": 1
      },
      {
        "q": "What happened on the seventh day?",
        "options": [
          "They marched seven times",
          "They rested",
          "They fought",
          "They prayed"
        ],
        "answer": 0
      },
      {
        "q": "What made the walls fall down?",
        "options": [
          "A earthquake",
          "God's power when they shouted",
          "A big wind",
          "Fire"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 12,
    "title": "Samson and Delilah",
    "reference": "Judges 13-16",
    "testament": "old",
    "text": "God made Samson very strong to help His people. Samson fell in love with Delilah. She asked him the secret of his strength. After three wrong answers, he told her: his hair had never been cut. While he slept, she cut his hair. He lost his strength and was caught. But his hair grew back. He prayed and God gave him strength one last time.",
    "quiz": [
      {
        "q": "What made Samson strong?",
        "options": [
          "His muscles",
          "His hair",
          "His food",
          "His sword"
        ],
        "answer": 1
      },
      {
        "q": "Who cut Samson's hair?",
        "options": [
          "His father",
          "Delilah",
          "A barber",
          "An enemy"
        ],
        "answer": 1
      },
      {
        "q": "What happened when Samson's hair grew back?",
        "options": [
          "He got stronger",
          "God gave him strength again",
          "Nothing changed",
          "He cut it again"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 13,
    "title": "Ruth",
    "reference": "Ruth 1-4",
    "testament": "old",
    "text": "Naomi's husband and sons died. She told her daughters-in-law to go home. But Ruth said, 'Where you go, I will go. Your people will be my people.' Ruth worked hard in the fields gathering grain. A kind man named Boaz noticed her. He married Ruth. They had a baby who became King David's grandfather. God blessed their faithfulness.",
    "quiz": [
      {
        "q": "What did Ruth say to Naomi?",
        "options": [
          "Goodbye",
          "Where you go, I will go",
          "I'm staying here",
          "Come with me"
        ],
        "answer": 1
      },
      {
        "q": "Who did Ruth marry?",
        "options": [
          "Boaz",
          "David",
          "Samuel",
          "Eli"
        ],
        "answer": 0
      },
      {
        "q": "Who was their baby's famous grandson?",
        "options": [
          "Solomon",
          "King David",
          "Moses",
          "Abraham"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 14,
    "title": "Samuel is Called by God",
    "reference": "1 Samuel 3",
    "testament": "old",
    "text": "Little Samuel lived at the temple with Eli the priest. One night he heard a voice calling his name. He ran to Eli, but Eli hadn't called. This happened three times. Then Eli knew it was God. He told Samuel to say, 'Speak, Lord, your servant is listening.' God spoke to Samuel and he grew up to be a great prophet.",
    "quiz": [
      {
        "q": "Where did Samuel live?",
        "options": [
          "At home",
          "At the temple",
          "In a palace",
          "In a tent"
        ],
        "answer": 1
      },
      {
        "q": "How many times did God call Samuel?",
        "options": [
          "Two",
          "Three",
          "Four",
          "Five"
        ],
        "answer": 1
      },
      {
        "q": "What did Eli tell Samuel to say?",
        "options": [
          "Here I am",
          "Speak, Lord, your servant is listening",
          "Who is this?",
          "Go away"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 15,
    "title": "David and Goliath",
    "reference": "1 Samuel 17",
    "testament": "old",
    "text": "A giant named Goliath scared God's army. He was over nine feet tall! Young David brought food to his brothers. He saw Goliath mocking God. David said, 'I'll fight him!' He took five smooth stones and his sling. Goliath laughed. David swung a stone — it hit Goliath's forehead! The giant fell. David won because he trusted God.",
    "quiz": [
      {
        "q": "How tall was Goliath?",
        "options": [
          "Six feet",
          "Over nine feet",
          "Seven feet",
          "Ten feet"
        ],
        "answer": 1
      },
      {
        "q": "What weapon did David use?",
        "options": [
          "A sword",
          "A spear",
          "A sling and stone",
          "A bow"
        ],
        "answer": 2
      },
      {
        "q": "Why did David win?",
        "options": [
          "He was stronger",
          "He was faster",
          "He trusted God",
          "He had armor"
        ],
        "answer": 2
      }
    ]
  },
  {
    "id": 16,
    "title": "Elijah",
    "reference": "1 Kings 17-19",
    "testament": "old",
    "text": "Elijah was a prophet who loved God. He told a bad king there would be no rain. God fed him by a brook with ravens bringing bread. Later God sent him to a widow who shared her last flour and oil — it never ran out! On a mountain, God showed Elijah He wasn't in wind, earthquake, or fire, but in a gentle whisper.",
    "quiz": [
      {
        "q": "What did God use to feed Elijah?",
        "options": [
          "Angels",
          "Ravens",
          "Doves",
          "Eagles"
        ],
        "answer": 1
      },
      {
        "q": "What happened to the widow's flour and oil?",
        "options": [
          "It ran out",
          "It never ran out",
          "It spoiled",
          "She sold it"
        ],
        "answer": 1
      },
      {
        "q": "How did God speak to Elijah on the mountain?",
        "options": [
          "In a loud voice",
          "In a gentle whisper",
          "In thunder",
          "In fire"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 17,
    "title": "Daniel and the Lions' Den",
    "reference": "Daniel 6",
    "testament": "old",
    "text": "Daniel loved God and prayed three times a day. Jealous men tricked the king into making a law: no praying to anyone but the king. Daniel kept praying to God. The king had to throw him into a den of lions. But God sent an angel to shut the lions' mouths! Daniel was safe. The king praised God.",
    "quiz": [
      {
        "q": "How often did Daniel pray?",
        "options": [
          "Once a day",
          "Two times a day",
          "Three times a day",
          "All day"
        ],
        "answer": 2
      },
      {
        "q": "Where was Daniel thrown?",
        "options": [
          "A pit",
          "A river",
          "A lions' den",
          "A fire"
        ],
        "answer": 2
      },
      {
        "q": "What did God send to protect Daniel?",
        "options": [
          "A shield",
          "An angel",
          "A sword",
          "A wall"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 18,
    "title": "Esther",
    "reference": "Esther",
    "testament": "old",
    "text": "Esther was a Jewish girl who became queen. A bad man named Haman wanted to hurt all Jewish people. Esther's cousin Mordecai told her to help. She was scared but fasted and prayed. Then she went to the king without being called — risky! The king listened. Haman's plan failed. Esther saved her people because she was brave.",
    "quiz": [
      {
        "q": "What was Esther's secret?",
        "options": [
          "She was a princess",
          "She was Jewish",
          "She was a prophet",
          "She was rich"
        ],
        "answer": 1
      },
      {
        "q": "Who wanted to hurt the Jewish people?",
        "options": [
          "The king",
          "Haman",
          "Mordecai",
          "Esther"
        ],
        "answer": 1
      },
      {
        "q": "What did Esther do to save her people?",
        "options": [
          "Ran away",
          "Went to the king",
          "Wrote a letter",
          "Prayed only"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 19,
    "title": "Nehemiah and Ezra",
    "reference": "Ezra, Nehemiah 8",
    "testament": "old",
    "text": "God's people came back to Jerusalem but the walls were broken. Nehemiah prayed and asked the king for help. He led the people to rebuild the walls — they worked with a tool in one hand and a sword in the other! Then Ezra read God's Word to everyone. The people listened, understood, and celebrated. God helped them rebuild their home.",
    "quiz": [
      {
        "q": "What was broken in Jerusalem?",
        "options": [
          "The temple",
          "The walls",
          "The gates",
          "The roads"
        ],
        "answer": 1
      },
      {
        "q": "How did the people work?",
        "options": [
          "With tools only",
          "With a tool in one hand and sword in the other",
          "At night only",
          "With machines"
        ],
        "answer": 1
      },
      {
        "q": "What did Ezra do after the walls were built?",
        "options": [
          "Prayed",
          "Read God's Word",
          "Built a house",
          "Left"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 20,
    "title": "The Birth of Jesus Christ",
    "reference": "Luke 2",
    "testament": "new",
    "text": "God sent His Son Jesus to be born as a baby. Mary and Joseph went to Bethlehem. There was no room in the inn, so Jesus was born in a stable. He slept in a manger. Angels told shepherds the good news. They came to see the baby. Wise men followed a star and brought gifts. God's greatest gift had arrived!",
    "quiz": [
      {
        "q": "Where was Jesus born?",
        "options": [
          "In a palace",
          "In a stable",
          "In a house",
          "In a tent"
        ],
        "answer": 1
      },
      {
        "q": "Who did angels tell about Jesus' birth?",
        "options": [
          "Kings",
          "Shepherds",
          "Priests",
          "Soldiers"
        ],
        "answer": 1
      },
      {
        "q": "What did the wise men follow?",
        "options": [
          "A map",
          "A star",
          "A dream",
          "A bird"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 21,
    "title": "The Baptism of Jesus Christ",
    "reference": "Matthew 3",
    "testament": "new",
    "text": "Jesus went to the Jordan River to see His cousin John. John was baptizing people who wanted to turn to God. Jesus asked to be baptized too. When He came up from the water, the sky opened! The Holy Spirit came down like a dove. God's voice said, 'This is My Son, and I love Him. I am very pleased with Him.'",
    "quiz": [
      {
        "q": "Where was Jesus baptized?",
        "options": [
          "In a pool",
          "In the Jordan River",
          "In the Sea of Galilee",
          "In a lake"
        ],
        "answer": 1
      },
      {
        "q": "Who baptized Jesus?",
        "options": [
          "Peter",
          "John",
          "James",
          "Andrew"
        ],
        "answer": 1
      },
      {
        "q": "What came down like a dove?",
        "options": [
          "A bird",
          "The Holy Spirit",
          "A cloud",
          "An angel"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 22,
    "title": "Jesus' Temptation in the Desert",
    "reference": "Matthew 4",
    "testament": "new",
    "text": "The Holy Spirit led Jesus into the desert. He didn't eat for 40 days. The devil came to tempt Him. 'Turn stones to bread!' Jesus said, 'People need God's Word more than bread.' 'Jump off the temple!' Jesus said, 'Don't test God.' 'Worship me and get the world!' Jesus said, 'Worship only God!' The devil left. Angels cared for Jesus.",
    "quiz": [
      {
        "q": "How long was Jesus in the desert?",
        "options": [
          "10 days",
          "40 days",
          "7 days",
          "30 days"
        ],
        "answer": 1
      },
      {
        "q": "What was the first temptation?",
        "options": [
          "Jump off the temple",
          "Turn stones to bread",
          "Worship the devil",
          "Become a king"
        ],
        "answer": 1
      },
      {
        "q": "What did Jesus use to answer each temptation?",
        "options": [
          "His own words",
          "God's Word",
          "Prayer",
          "Miracles"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 23,
    "title": "The Sermon on the Mount",
    "reference": "Matthew 5-7",
    "testament": "new",
    "text": "Jesus went up a mountain and taught a big crowd. He said: Blessed are the poor in spirit, the sad, the gentle, the hungry for right, the kind, the pure, the peacemakers. He taught them to love enemies, pray simply, not worry, not judge. He said to build life on His words like a house on rock. Everyone was amazed.",
    "quiz": [
      {
        "q": "Where did Jesus teach this sermon?",
        "options": [
          "In a boat",
          "On a mountain",
          "In the temple",
          "In a house"
        ],
        "answer": 1
      },
      {
        "q": "What did Jesus say about enemies?",
        "options": [
          "Fight them",
          "Ignore them",
          "Love them",
          "Run from them"
        ],
        "answer": 2
      },
      {
        "q": "What is a wise person like?",
        "options": [
          "A house on sand",
          "A house on rock",
          "A bird",
          "A tree"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 24,
    "title": "Jesus Healing a Paralyzed Man",
    "reference": "Mark 2",
    "testament": "new",
    "text": "Four friends carried a paralyzed man to Jesus. The house was too full to get in. So they climbed on the roof, made a hole, and lowered him down! Jesus saw their faith. He said, 'Your sins are forgiven.' Some leaders thought, 'Only God can forgive!' Jesus said, 'Get up, take your mat, and walk.' The man stood up and walked home!",
    "quiz": [
      {
        "q": "How did the friends get the man to Jesus?",
        "options": [
          "Through the door",
          "Through a window",
          "Through the roof",
          "They waited outside"
        ],
        "answer": 2
      },
      {
        "q": "What did Jesus say first?",
        "options": [
          "Walk",
          "Your sins are forgiven",
          "Be healed",
          "Stand up"
        ],
        "answer": 1
      },
      {
        "q": "What did the man do after Jesus spoke?",
        "options": [
          "Slept",
          "Walked home",
          "Cried",
          "Ran away"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 25,
    "title": "Jesus Casting Out Evil Spirits",
    "reference": "Mark 5",
    "testament": "new",
    "text": "A man lived in caves, screaming and hurting himself. Evil spirits controlled him. No chains could hold him. When he saw Jesus, he ran and bowed down. Jesus commanded the spirits to leave. They begged to go into a herd of pigs. Jesus said yes. The pigs ran into the lake. The man sat calm and clothed, in his right mind.",
    "quiz": [
      {
        "q": "Where did the man live?",
        "options": [
          "In a house",
          "In caves",
          "In the temple",
          "In a boat"
        ],
        "answer": 1
      },
      {
        "q": "What did the spirits ask to enter?",
        "options": [
          "Sheep",
          "Goats",
          "Pigs",
          "Cows"
        ],
        "answer": 2
      },
      {
        "q": "What happened to the man after?",
        "options": [
          "Ran away",
          "Stayed the same",
          "Sat calm and clothed",
          "Disappeared"
        ],
        "answer": 2
      }
    ]
  },
  {
    "id": 26,
    "title": "Jesus Healing a Sick Girl",
    "reference": "Mark 5",
    "testament": "new",
    "text": "A leader named Jairus begged Jesus to heal his dying daughter. On the way, a woman touched Jesus' clothes and was healed. Then came news: 'Your daughter died.' Jesus said, 'Don't be afraid, just believe.' At the house, people were crying. Jesus said, 'She's not dead, just sleeping.' He took her hand: 'Little girl, get up!' She stood up and walked!",
    "quiz": [
      {
        "q": "Who asked Jesus to heal his daughter?",
        "options": [
          "Peter",
          "Jairus",
          "John",
          "James"
        ],
        "answer": 1
      },
      {
        "q": "What happened on the way to the house?",
        "options": [
          "Jesus got tired",
          "A woman was healed",
          "It started to rain",
          "Jesus prayed"
        ],
        "answer": 1
      },
      {
        "q": "What did Jesus say to the girl?",
        "options": [
          "Sleep well",
          "Little girl, get up!",
          "Be quiet",
          "Go home"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 27,
    "title": "Jesus Feeding the 5000",
    "reference": "Matthew 14",
    "testament": "new",
    "text": "A huge crowd followed Jesus to hear Him teach. It got late and they were hungry. The disciples had only five loaves and two fish. Jesus said, 'Bring them here.' He thanked God, broke the bread, and gave it to the disciples. Everyone ate until full! There were 12 baskets of leftovers. Jesus cared for their bodies and souls.",
    "quiz": [
      {
        "q": "How many loaves and fish did they have?",
        "options": [
          "2 loaves, 5 fish",
          "5 loaves, 2 fish",
          "7 loaves, 3 fish",
          "3 loaves, 7 fish"
        ],
        "answer": 1
      },
      {
        "q": "How many people ate?",
        "options": [
          "500",
          "5000 men plus women and children",
          "1000",
          "2000"
        ],
        "answer": 1
      },
      {
        "q": "How many baskets of leftovers?",
        "options": [
          "5",
          "7",
          "12",
          "10"
        ],
        "answer": 2
      }
    ]
  },
  {
    "id": 28,
    "title": "The Prodigal Son",
    "reference": "Luke 15",
    "testament": "new",
    "text": "A young son asked his father for his share of money. He left and wasted it all on foolish things. A famine came. He was so hungry he wanted to eat pig food! He decided to go home and say sorry. His father saw him far away and ran to hug him! He threw a big party. The older brother was jealous, but the father said, 'Your brother was lost and is found!'",
    "quiz": [
      {
        "q": "What did the son do with his money?",
        "options": [
          "Saved it",
          "Wasted it",
          "Gave it away",
          "Invested it"
        ],
        "answer": 1
      },
      {
        "q": "What job did he end up doing?",
        "options": [
          "Farmer",
          "Feeding pigs",
          "Shepherd",
          "Builder"
        ],
        "answer": 1
      },
      {
        "q": "How did the father react?",
        "options": [
          "Was angry",
          "Ran to hug him",
          "Ignored him",
          "Scolded him"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 29,
    "title": "Palm Sunday",
    "reference": "Matthew 21",
    "testament": "new",
    "text": "Jesus rode a donkey into Jerusalem. People spread coats and palm branches on the road. They shouted, 'Hosanna! Blessed is He who comes in the Lord's name!' They thought He would be their king. But Jesus came to be a different kind of King — a Servant King. He went to the temple and healed people. The children kept shouting praise!",
    "quiz": [
      {
        "q": "What animal did Jesus ride?",
        "options": [
          "A horse",
          "A donkey",
          "A camel",
          "A mule"
        ],
        "answer": 1
      },
      {
        "q": "What did people spread on the road?",
        "options": [
          "Flowers",
          "Coats and palm branches",
          "Rugs",
          "Leaves"
        ],
        "answer": 1
      },
      {
        "q": "What did they shout?",
        "options": [
          "Hosanna!",
          "Hello!",
          "King Jesus!",
          "Welcome!"
        ],
        "answer": 0
      }
    ]
  },
  {
    "id": 30,
    "title": "The Last Supper",
    "reference": "Matthew 26",
    "testament": "new",
    "text": "Jesus ate a special meal with His disciples. He took bread, thanked God, broke it, and said, 'This is My body, given for you.' He took a cup and said, 'This is My blood, poured out for you.' He told them to remember Him when they do this. Then He washed their feet to show how to serve. He said one would betray Him.",
    "quiz": [
      {
        "q": "What did Jesus do with the bread?",
        "options": [
          "Ate it all",
          "Broke it and shared it",
          "Gave it to Judas",
          "Threw it away"
        ],
        "answer": 1
      },
      {
        "q": "What did the cup represent?",
        "options": [
          "Wine",
          "His blood",
          "Water",
          "Juice"
        ],
        "answer": 1
      },
      {
        "q": "What did Jesus do to show how to serve?",
        "options": [
          "Cooked",
          "Washed their feet",
          "Cleaned the room",
          "Sang"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 31,
    "title": "Jesus on the Cross",
    "reference": "Matthew 27",
    "testament": "new",
    "text": "Jesus was arrested and put on a cross. He didn't do anything wrong. People mocked Him. He prayed, 'Father, forgive them.' The sky turned dark at noon. Jesus said, 'It is finished,' and died. The ground shook. A soldier said, 'Truly this was God's Son!' Jesus died to take the punishment for our sins because He loves us.",
    "quiz": [
      {
        "q": "What did Jesus pray on the cross?",
        "options": [
          "Help Me",
          "Father, forgive them",
          "Why Me",
          "Save Me"
        ],
        "answer": 1
      },
      {
        "q": "What happened at noon?",
        "options": [
          "It got bright",
          "The sky turned dark",
          "It rained",
          "An earthquake"
        ],
        "answer": 1
      },
      {
        "q": "Why did Jesus die?",
        "options": [
          "He was sick",
          "To take punishment for our sins",
          "He was old",
          "It was an accident"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 32,
    "title": "The Empty Tomb",
    "reference": "Matthew 28",
    "testament": "new",
    "text": "Women went to Jesus' tomb early Sunday. The stone was rolled away! An angel said, 'He's not here — He's risen!' They ran to tell the disciples. Jesus met them and said, 'Don't be afraid.' The disciples saw Him alive! He ate with them and showed His hands. Jesus beat death! He told them to go tell everyone the good news.",
    "quiz": [
      {
        "q": "What day did the women go to the tomb?",
        "options": [
          "Friday",
          "Saturday",
          "Sunday",
          "Monday"
        ],
        "answer": 2
      },
      {
        "q": "What did the angel say?",
        "options": [
          "He's here",
          "He's not here — He's risen!",
          "He's sleeping",
          "He's gone"
        ],
        "answer": 1
      },
      {
        "q": "What did Jesus tell His friends to do?",
        "options": [
          "Go home",
          "Go tell everyone",
          "Stay hidden",
          "Build a church"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 33,
    "title": "Jesus' Ascension",
    "reference": "Acts 1",
    "testament": "new",
    "text": "For 40 days after rising, Jesus appeared to His friends. He taught them about God's kingdom. One day on a hill, He blessed them. Then He went up into the sky — a cloud hid Him! Two angels said, 'Why look up? Jesus will come back the same way.' The friends worshiped and went to Jerusalem to wait for the Holy Spirit, just as Jesus promised.",
    "quiz": [
      {
        "q": "How long did Jesus stay after rising?",
        "options": [
          "10 days",
          "40 days",
          "7 days",
          "30 days"
        ],
        "answer": 1
      },
      {
        "q": "How did Jesus go up?",
        "options": [
          "On a cloud",
          "On a chariot",
          "Flew like a bird",
          "Walked up stairs"
        ],
        "answer": 0
      },
      {
        "q": "What did the angels promise?",
        "options": [
          "Jesus will come back",
          "Jesus is gone forever",
          "Jesus will send a letter",
          "Jesus will visit in dreams"
        ],
        "answer": 0
      }
    ]
  },
  {
    "id": 34,
    "title": "The Holy Spirit Comes",
    "reference": "Acts 2",
    "testament": "new",
    "text": "Jesus' friends were together praying. Suddenly a sound like a rushing wind filled the house! Little flames appeared on each person. They were all filled with the Holy Spirit. They started speaking in languages they didn't know! People from many countries heard them praising God in their own languages. Peter preached and 3000 people believed that day!",
    "quiz": [
      {
        "q": "What sound did they hear?",
        "options": [
          "Thunder",
          "A rushing wind",
          "Music",
          "A bell"
        ],
        "answer": 1
      },
      {
        "q": "What appeared on each person?",
        "options": [
          "A crown",
          "Little flames",
          "A dove",
          "A star"
        ],
        "answer": 1
      },
      {
        "q": "How many people believed after Peter preached?",
        "options": [
          "300",
          "3000",
          "30000",
          "30"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 35,
    "title": "Pentecost (The Holy Spirit Comes)",
    "reference": "Acts 2",
    "testament": "new",
    "text": "Jesus' friends waited in Jerusalem. Jesus had told them to wait. God would send a gift. One morning, a sound like a strong wind filled the house. Little flames of fire rested on each friend. The Holy Spirit had come! The friends spoke in many languages. Peter told the people about Jesus. That day, about three thousand people believed and were baptized. The church had begun.",
    "quiz": [
      {
        "q": "What came down on Jesus' friends?",
        "options": [
          "Rain",
          "The Holy Spirit",
          "Snow",
          "A storm"
        ],
        "answer": 1
      },
      {
        "q": "What did the friends begin to do?",
        "options": [
          "Speak in many languages",
          "Sing songs",
          "Build a house",
          "Go home"
        ],
        "answer": 0
      },
      {
        "q": "How many people believed that day?",
        "options": [
          "About three thousand",
          "About three hundred",
          "About thirty",
          "About three"
        ],
        "answer": 0
      }
    ]
  },
  {
    "id": 36,
    "title": "Peter Heals a Lame Man",
    "reference": "Acts 3",
    "testament": "new",
    "text": "Peter and John went to the temple to pray. A man who couldn't walk sat at the gate begging. He asked for money. Peter said, 'I don't have silver or gold, but I'll give you what I have. In Jesus' name, walk!' He took the man's hand and pulled him up. The man's feet and ankles got strong instantly! He walked, jumped, and praised God!",
    "quiz": [
      {
        "q": "What did the man ask for?",
        "options": [
          "Food",
          "Money",
          "Water",
          "Clothes"
        ],
        "answer": 1
      },
      {
        "q": "What did Peter say?",
        "options": [
          "Here is money",
          "In Jesus' name, walk!",
          "Wait here",
          "I'll pray for you"
        ],
        "answer": 1
      },
      {
        "q": "What did the man do after?",
        "options": [
          "Walked, jumped, and praised God",
          "Ran away",
          "Slept",
          "Cried"
        ],
        "answer": 0
      }
    ]
  },
  {
    "id": 37,
    "title": "Paul's Journey and Trials",
    "reference": "Acts 13-28",
    "testament": "new",
    "text": "Paul traveled on ships to tell people about Jesus. He went to many cities and started churches. He was beaten, put in jail, shipwrecked, and bitten by a snake — but God protected him! In jail, he sang and an earthquake opened the doors. He even told kings about Jesus. Finally he went to Rome as a prisoner. There he kept teaching. Nothing could stop God's good news!",
    "quiz": [
      {
        "q": "What happened to Paul on his journeys?",
        "options": [
          "Only good things",
          "Beatings, jail, shipwreck, snake bite",
          "He got rich",
          "He became a king"
        ],
        "answer": 1
      },
      {
        "q": "What happened when Paul sang in jail?",
        "options": [
          "Nothing",
          "An earthquake opened the doors",
          "The guards slept",
          "He escaped"
        ],
        "answer": 1
      },
      {
        "q": "Where did Paul end up?",
        "options": [
          "Jerusalem",
          "Rome",
          "Athens",
          "Ephesus"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": 38,
    "title": "Peter and Cornelius",
    "reference": "Acts 10",
    "testament": "new",
    "text": "Cornelius was a kind man. He prayed to God every day. An angel told him to send for Peter. Peter saw a vision: a big sheet came down from heaven, full of animals. God said, 'Do not call unclean what God has made clean.' Peter went to Cornelius' house and told them about Jesus. The Holy Spirit came to them all! God loves people from every land.",
    "quiz": [
      {
        "q": "Who did the angel tell Cornelius to send for?",
        "options": [
          "Peter",
          "Paul",
          "John",
          "James"
        ],
        "answer": 0
      },
      {
        "q": "What did Peter see in his vision?",
        "options": [
          "A big sheet full of animals",
          "A bright star",
          "A burning bush",
          "A river"
        ],
        "answer": 0
      },
      {
        "q": "What did God show Peter?",
        "options": [
          "God loves people from every land",
          "God loves only one land",
          "Peter should stay home",
          "Cornelius was wrong"
        ],
        "answer": 0
      }
    ]
  }
];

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
  if (path.includes('story.html')) {
    initStoryReader();
  } else {
    initHomePage();
  }
}

function initHomePage() {
  buildMap();
  setupMapScroll();
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const wrap = document.getElementById('map-wrap');
      const frac = wrap && wrap.scrollWidth > wrap.clientWidth
        ? wrap.scrollLeft / (wrap.scrollWidth - wrap.clientWidth) : 0;
      buildMap();
      if (wrap) wrap.scrollLeft = frac * (wrap.scrollWidth - wrap.clientWidth);
    }, 200);
  });
}

/* Horizontal travel: edge-hover auto-scroll (mouse), drag-to-scroll
   (mouse), wheel-to-travel, native swipe on touch. Auto-scroll never
   fights an active drag; reduced-motion turns it off entirely. */
let mapScrollSetup = false;

function setupMapScroll() {
  const wrap = document.getElementById('map-wrap');
  const viewport = document.getElementById('map-viewport');
  if (!wrap || !viewport || mapScrollSetup) return;
  mapScrollSetup = true;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ZONE = 96;
  const MAX_SPEED = 650; // px per second at the very edge
  const state = {
    dir: 0, speed: 0, dragging: false, moved: 0,
    startX: 0, startScroll: 0, lastWheel: 0, raf: 0, lastT: 0
  };
  // Clicks right after a drag are the drag's own click, not a tap:
  // suppress them briefly instead of arming a one-shot listener,
  // which would eat the next legitimate tap instead.
  let suppressClickUntil = 0;
  wrap.addEventListener('click', (ev) => {
    if (Date.now() < suppressClickUntil) { ev.preventDefault(); ev.stopPropagation(); }
  }, true);

  function atEnds() {
    const max = wrap.scrollWidth - wrap.clientWidth;
    viewport.classList.toggle('at-start', wrap.scrollLeft <= 0);
    viewport.classList.toggle('at-end', wrap.scrollLeft >= max - 1);
  }
  wrap.addEventListener('scroll', atEnds, { passive: true });
  atEnds();

  function step(t) {
    if (!state.dir || state.dragging) { state.raf = 0; return; }
    if (!state.lastT) state.lastT = t;
    const dt = Math.min(0.05, (t - state.lastT) / 1000);
    state.lastT = t;
    wrap.scrollLeft += state.dir * state.speed * dt;
    const max = wrap.scrollWidth - wrap.clientWidth;
    if (wrap.scrollLeft <= 0 || wrap.scrollLeft >= max) { state.dir = 0; state.raf = 0; return; }
    state.raf = requestAnimationFrame(step);
  }
  function startAuto() {
    if (state.raf || reducedMotion) return;
    state.lastT = 0;
    state.raf = requestAnimationFrame(step);
  }
  function stopAuto() {
    state.dir = 0;
    if (state.raf) { cancelAnimationFrame(state.raf); state.raf = 0; }
  }

  // Hover auto-scroll answers real mouse movement only: pointermove
  // carries pointerType, so touch drags never trigger it (a media
  // query gate would also fail in headless/test environments).
  if (!reducedMotion) {
    wrap.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || state.dragging) return;
      if (Date.now() - state.lastWheel < 600) return;
      const r = wrap.getBoundingClientRect();
      const x = e.clientX - r.left;
      let dir = 0, speed = 0;
      if (x < ZONE) { dir = -1; speed = MAX_SPEED * Math.pow(1 - x / ZONE, 1.5); }
      else if (x > r.width - ZONE) { dir = 1; speed = MAX_SPEED * Math.pow((x - (r.width - ZONE)) / ZONE, 1.5); }
      if (dir !== state.dir || Math.abs(speed - state.speed) > 5) {
        state.dir = dir; state.speed = speed;
        if (dir) startAuto();
      }
    });
    wrap.addEventListener('pointerleave', stopAuto);
  }

  // Drag to scroll (mouse only; touch uses native swipe).
  // Pointer capture is taken only once a real drag starts (moved > 6px):
  // capturing on pointerdown retargets the click to the wrapper, so a
  // plain tap on a story tile never reaches its link.
  let captureSet = false;
  wrap.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    state.dragging = true; state.moved = 0;
    state.startX = e.clientX; state.startScroll = wrap.scrollLeft;
    captureSet = false;
    wrap.classList.add('dragging');
    stopAuto();
  });
  wrap.addEventListener('pointermove', (e) => {
    if (!state.dragging || e.pointerType !== 'mouse') return;
    const dx = e.clientX - state.startX;
    state.moved = Math.max(state.moved, Math.abs(dx));
    if (state.moved > 6 && !captureSet) {
      captureSet = true;
      try { wrap.setPointerCapture(e.pointerId); } catch (err) {}
    }
    wrap.scrollLeft = state.startScroll - dx;
  });
  function endDrag() {
    if (!state.dragging) return;
    state.dragging = false;
    captureSet = false;
    wrap.classList.remove('dragging');
    if (state.moved > 6) suppressClickUntil = Date.now() + 250;
  }
  wrap.addEventListener('pointerup', endDrag);
  wrap.addEventListener('pointercancel', endDrag);

  // Wheel over the map travels along it (desktop); only while it can move.
  wrap.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    const max = wrap.scrollWidth - wrap.clientWidth;
    const canMove = (e.deltaY > 0 && wrap.scrollLeft < max) || (e.deltaY < 0 && wrap.scrollLeft > 0);
    if (!canMove) return;
    e.preventDefault();
    wrap.scrollLeft += e.deltaY;
    state.lastWheel = Date.now();
    stopAuto();
  }, { passive: false });

  // For tests / debugging.
  window.__mapScroll = { wrap: wrap, state: state, refresh: atEnds };
}

/* Read counts are the original's star rule (1/5/10 reads = 1/2/3 stars).
   No reader in this build writes the key yet, so all tiles show 0 stars
   until read tracking is wired into the readers. */
function readCounts() {
  try {
    return JSON.parse(localStorage.getItem('biblekids.readCounts') || '{}') || {};
  } catch (e) {
    return {};
  }
}

function starCount(reads) {
  if (reads >= 10) return 3;
  if (reads >= 5) return 2;
  if (reads >= 1) return 1;
  return 0;
}

function smoothPath(pts) {
  let d = 'M ' + pts[0].x.toFixed(1) + ' ' + pts[0].y.toFixed(1);
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ' C ' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ', ' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) + ', ' + p2.x.toFixed(1) + ' ' + p2.y.toFixed(1);
  }
  return d;
}

/* One layout function drives both the path and the tiles, so the trail
   always passes through every medallion. The map is one wide strip
   travelled sideways: x runs left to right, y winds gently. */
function buildMap() {
  const map = document.getElementById('map');
  const wrap = document.getElementById('map-wrap');
  const svg = document.getElementById('map-svg');
  const stopsEl = document.getElementById('map-stops');
  const startEl = document.getElementById('map-start');
  const waymarkerEl = document.getElementById('map-waymarker');
  const endEl = document.getElementById('map-end');
  if (!map || !svg || !stopsEl) return;

  const H = (wrap && wrap.clientHeight) || 500;
  const medal = wrap && wrap.clientWidth < 480 ? 92 : 104;
  const LEFT_PAD = 170;
  const STEP_X = 200;
  const END_SPACE = 700;
  const N = STORIES.length;
  const W = LEFT_PAD + (N - 1) * STEP_X + END_SPACE;
  const midY = Math.round(H * 0.46);
  const amp = Math.min(100, Math.round(H * 0.20));

  const pts = STORIES.map((s, i) => ({
    x: LEFT_PAD + i * STEP_X,
    y: midY + amp * Math.sin(i * 0.9)
  }));

  map.style.width = W + 'px';
  svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
  svg.setAttribute('width', W);
  svg.setAttribute('height', H);

  // River band between story 19 and story 20 (the crossing).
  const rx1 = pts[18].x + STEP_X * 0.55;
  const rx2 = pts[18].x + STEP_X * 0.95;
  const riverMidX = (rx1 + rx2) / 2;

  let s = '';
  // Soft hills along the top and bottom edges: green in the Old
  // Testament, gold after.
  for (let i = 0; i < N; i += 3) {
    const top = (i % 6 === 0);
    const hx = pts[i].x + (i % 6 === 0 ? -140 : 140);
    const hy = top ? 34 : H - 34;
    const fill = i < 19 ? '#7BAF6B' : '#E9A93F';
    s += '<ellipse cx="' + hx + '" cy="' + hy + '" rx="86" ry="24" fill="' + fill + '" opacity="0.16"/>';
  }
  // River band: a gentle vertical S-curve from top to bottom.
  s += '<path d="M ' + rx1.toFixed(1) + ' 0 C ' + (rx1 + 20).toFixed(1) + ' ' + (H * 0.33).toFixed(1) + ' ' + (rx1 - 20).toFixed(1) + ' ' + (H * 0.66).toFixed(1) + ' ' + rx1.toFixed(1) + ' ' + H
    + ' L ' + rx2.toFixed(1) + ' ' + H + ' C ' + (rx2 - 20).toFixed(1) + ' ' + (H * 0.66).toFixed(1) + ' ' + (rx2 + 20).toFixed(1) + ' ' + (H * 0.33).toFixed(1) + ' ' + rx2.toFixed(1) + ' 0 Z" fill="#6FA3C8" opacity="0.25"/>';
  // A few small trees, kept clear of the stops, the waymarker and the end.
  for (let k = 0; k < 26; k++) {
    const tx = 100 + ((k * 97 + 31) % 100) / 100 * (W - 200);
    const ty = 70 + ((k * 53 + 17) % 100) / 100 * (H - 160);
    let clear = true;
    for (let i = 0; i < N; i++) {
      if (Math.abs(pts[i].x - tx) < 110 && Math.abs(pts[i].y - ty) < 120) { clear = false; break; }
    }
    if (tx > rx1 - 24 && tx < rx2 + 24) clear = false;
    if (Math.abs(tx - riverMidX) < 120 && ty < 130) clear = false;
    if (tx > W - 560 && ty > H - 200) clear = false;
    if (!clear) continue;
    s += '<g opacity="0.55"><rect x="' + (tx - 3) + '" y="' + ty + '" width="6" height="14" fill="#8A6B45"/><circle cx="' + tx + '" cy="' + (ty - 6) + '" r="15" fill="#6FA860"/></g>';
  }
  // The trail itself: a board-game path — brown edge, cream middle,
  // dotted centre line. It runs on past the last stop to the city gates.
  const cityX = W - 210;
  const d = smoothPath(pts.concat([{ x: cityX, y: midY }]));
  s += '<path d="' + d + '" fill="none" stroke="#A9713F" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>';
  s += '<path d="' + d + '" fill="none" stroke="#F7EBCB" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>';
  s += '<path d="' + d + '" fill="none" stroke="#C08A4E" stroke-width="3" stroke-linecap="round" stroke-dasharray="0.1 14"/>';
  // Station rings: a white pad under each stop, like a board-game space.
  for (let i = 0; i < N; i++) {
    s += '<circle cx="' + pts[i].x.toFixed(1) + '" cy="' + pts[i].y.toFixed(1) + '" r="62" fill="#FFFDF5" stroke="#A9713F" stroke-width="3"/>';
  }
  // Golden city at the end of the journey, far right.
  const cy = H - 200;
  s += '<g fill="#E9A93F" opacity="0.85">'
    + '<rect x="' + (cityX - 78) + '" y="' + (cy + 18) + '" width="34" height="52"/>'
    + '<rect x="' + (cityX - 24) + '" y="' + cy + '" width="48" height="70"/>'
    + '<rect x="' + (cityX + 44) + '" y="' + (cy + 26) + '" width="30" height="44"/>'
    + '</g><g fill="#C98F2E" opacity="0.9">'
    + '<path d="M ' + (cityX - 82) + ' ' + (cy + 18) + ' L ' + (cityX - 61) + ' ' + (cy - 2) + ' L ' + (cityX - 40) + ' ' + (cy + 18) + ' Z"/>'
    + '<path d="M ' + (cityX - 28) + ' ' + cy + ' L ' + cityX + ' ' + (cy - 24) + ' L ' + (cityX + 28) + ' ' + cy + ' Z"/>'
    + '<path d="M ' + (cityX + 40) + ' ' + (cy + 26) + ' L ' + (cityX + 59) + ' ' + (cy + 8) + ' L ' + (cityX + 78) + ' ' + (cy + 26) + ' Z"/>'
    + '</g>';
  svg.innerHTML = s;

  // Tiles. Cover art loads eagerly: on a strip this wide, lazy images
  // below the first screen never load until scrolled to, so stops past
  // the first view stayed blank white circles.
  const counts = readCounts();
  stopsEl.innerHTML = '';
  STORIES.forEach((story, i) => {
    const a = document.createElement('a');
    a.className = 'map-stop ' + story.testament;
    a.href = story.id === 1 ? 'story/story1.html' : 'story/story.html?id=' + story.id;
    // Links are natively draggable: without this, a drag-to-scroll
    // turns into a link drag after the first move and swallows the rest.
    a.setAttribute('draggable', 'false');
    a.style.left = pts[i].x.toFixed(1) + 'px';
    a.style.top = pts[i].y.toFixed(1) + 'px';
    a.setAttribute('aria-label', 'Story ' + story.id + ': ' + story.title);
    const imgSrc = story.id === 1
      ? 'assets/images/story-1/media-generation-story-1-cover-0-92ad58d6-075f-465a-b202-1f5df8ffd6c5.jpg'
      : 'assets/images/story-' + story.id + '.svg';
    const stars = '★'.repeat(starCount(counts[story.id] || 0));
    a.innerHTML = '<span class="map-stop-medal-wrap"><span class="map-stop-medal">'
      + '<img src="' + imgSrc + '" alt="" loading="eager" decoding="async" draggable="false" onerror="this.closest(\'.map-stop\').classList.add(\'img-missing\')">'
      + '<span class="map-stop-num-fallback">' + story.id + '</span></span>'
      + '<span class="map-stop-num">' + story.id + '</span></span>'
      + '<span class="map-stop-sign"><span class="map-stop-title">' + story.title + '</span>'
      + '<span class="map-stop-stars">' + stars + '</span></span>';
    stopsEl.appendChild(a);
  });

  // Board-game scene vignettes: watercolor illustrations pinned on the
  // board near their story, clear of the stops. Top vignettes sit above
  // low stops; the Nativity sits below its high stop.
  const vignettesEl = document.getElementById('map-vignettes');
  const VIGNETTES = [
    { story: 1, src: 'assets/images/map/vignette-creation.jpg', side: 'top', w: 140, y: 64 },
    { story: 3, src: 'assets/images/map/vignette-ark.jpg', side: 'top', w: 170, y: 70 },
    { story: 10, src: 'assets/images/map/vignette-redsea.jpg', side: 'top', w: 170, y: 70 },
    { story: 20, src: 'assets/images/map/vignette-nativity.jpg', side: 'bottom', w: 170, y: 70 }
  ];
  if (vignettesEl) {
    vignettesEl.innerHTML = '';
    VIGNETTES.forEach((v, k) => {
      const img = document.createElement('img');
      img.className = 'map-vignette';
      img.src = v.src;
      img.alt = '';
      img.draggable = false;
      img.style.width = v.w + 'px';
      img.style.left = pts[v.story - 1].x.toFixed(1) + 'px';
      img.style.top = (v.side === 'top' ? v.y : H - v.y).toFixed(1) + 'px';
      img.style.transform = 'translate(-50%, -50%) rotate(' + (k % 2 === 0 ? -2 : 2) + 'deg)';
      vignettesEl.appendChild(img);
    });
  }

  // Labels.
  if (startEl) {
    // START signpost sits to the left of the first tile.
    startEl.style.left = (pts[0].x - 120).toFixed(1) + 'px';
    startEl.style.top = pts[0].y.toFixed(1) + 'px';
  }
  if (waymarkerEl) {
    // On the river band, near the top, clear of the trail and the stops.
    waymarkerEl.style.left = riverMidX.toFixed(1) + 'px';
    waymarkerEl.style.top = '56px';
  }
  if (endEl) {
    endEl.style.left = cityX.toFixed(1) + 'px';
    endEl.style.top = (H - 118).toFixed(1) + 'px';
  }

  if (window.__mapScroll) window.__mapScroll.refresh();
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
    illustration.src = '/bible/assets/images/story-' + story.id + '.svg';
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
    'Well done! Keep learning God\'s Word!'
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
      comingSoonDesc: 'We\'re working hard to bring you Bible stories in Ateso. Check back soon!'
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
  
  if (window.location.pathname.includes('story.html')) {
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
