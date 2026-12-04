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
    "title": "The Red Sea and the Ten Commandments",
    "reference": "Exodus 14, 19-20",
    "testament": "old",
    "text": "God's people left Egypt but Pharaoh chased them. They were trapped by the Red Sea. God told Moses to stretch out his hand, and the sea split! The people walked through on dry ground. In the desert, God gave them food and water. Then Moses went up Mount Sinai. God gave him two stones with ten rules — the Ten Commandments. When Moses came down, his face shone with God's light!",
    "quiz": [
      {
        "q": "How did God's people cross the sea?",
        "options": [
          "God split the sea",
          "They swam",
          "They built a bridge",
          "They flew"
        ],
        "answer": 0
      },
      {
        "q": "What did God give Moses on the mountain?",
        "options": [
          "Two stones with ten rules",
          "A golden crown",
          "A magic staff",
          "A new robe"
        ],
        "answer": 0
      },
      {
        "q": "What are God's ten rules called?",
        "options": [
          "The Ten Commandments",
          "The Ten Songs",
          "The Ten Prayers",
          "The Ten Gifts"
        ],
        "answer": 0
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
    "title": "Jesus Appears to His Disciples",
    "reference": "Luke 24",
    "testament": "new",
    "text": "On Sunday morning, women went to Jesus' tomb. But the stone was rolled away! An angel said, 'Jesus is alive! He has risen!' Peter and John ran to see. The tomb was empty. Later that day, Jesus came to His friends. He showed them His hands. He ate fish with them. It was really Him! Jesus said, 'Go and tell everyone the good news.'",
    "quiz": [
      {
        "q": "What did the women find at the tomb?",
        "options": [
          "The stone rolled away",
          "A locked door",
          "A sleeping guard",
          "A full tomb"
        ],
        "answer": 0
      },
      {
        "q": "What did the angel say?",
        "options": [
          "Jesus is alive!",
          "Jesus is sleeping",
          "Go home",
          "Be quiet"
        ],
        "answer": 0
      },
      {
        "q": "What did Jesus show His friends?",
        "options": [
          "His hands",
          "A new robe",
          "A golden crown",
          "A map"
        ],
        "answer": 0
      }
    ]
  },
  {
    "id": 34,
    "title": "Jesus Goes to Heaven",
    "reference": "Acts 1:4-12",
    "testament": "new",
    "text": "After Jesus rose, He met His friends on a hill. He taught them about God's kingdom. He said, 'Go and tell everyone about Me.' Then He blessed them and went up into the sky. A bright cloud took Him up. Two men in white said, 'Jesus will come back in the same way.' His friends went back to Jerusalem to wait for God's gift, the Holy Spirit.",
    "quiz": [
      {
        "q": "Where did Jesus meet His friends?",
        "options": [
          "On a hill",
          "In a boat",
          "In a cave",
          "In a garden"
        ],
        "answer": 0
      },
      {
        "q": "How did Jesus go up?",
        "options": [
          "A bright cloud took Him up",
          "He walked away",
          "He rode a horse",
          "He swam away"
        ],
        "answer": 0
      },
      {
        "q": "What did the men in white promise?",
        "options": [
          "Jesus will come back",
          "Jesus will stay",
          "The friends will fly",
          "The cloud will stay"
        ],
        "answer": 0
      }
    ]
  },
  {
    "id": 35,
    "title": "Pentecost",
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
    "title": "Saul",
    "reference": "Acts 9:1-19",
    "testament": "new",
    "text": "Saul did not like people who followed Jesus. He wanted to put them in prison. One day on the road to Damascus, a bright light shone from heaven! Saul fell to the ground. A voice said, 'Saul, why do you hurt Me?' It was Jesus! Saul could not see. His friends led him to Damascus. Then Ananias prayed for him, and Saul could see again! Saul was baptized. He had a new name now: Paul. Now he told everyone about Jesus!",
    "quiz": [
      {
        "q": "What happened to Saul on the road?",
        "options": [
          "A bright light shone",
          "It started to rain",
          "He found gold",
          "He met a king"
        ],
        "answer": 0
      },
      {
        "q": "Who spoke to Saul?",
        "options": [
          "Jesus",
          "An angel",
          "A soldier",
          "A farmer"
        ],
        "answer": 0
      },
      {
        "q": "What was Saul's new name?",
        "options": [
          "Paul",
          "Peter",
          "John",
          "James"
        ],
        "answer": 0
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
  },
  {
    "id": 39,
    "title": "The New Heaven and the New Earth",
    "reference": "Revelation 21:1–27; Revelation 22:1–5",
    "testament": "new",
    "text": "John saw a new heaven and a new earth. A beautiful city came down from heaven. God will live with His people. He will wipe away every tear. There will be no more sadness, no more pain, no more death. The river of life flows, and the tree of life gives fruit. God is the light!",
    "quiz": [
      {
        "q": "What did John see?",
        "options": [
          "A new heaven and a new earth",
          "A big storm",
          "A dark cave",
          "A tall mountain"
        ],
        "answer": 0
      },
      {
        "q": "What will God wipe away?",
        "options": [
          "Every tear",
          "Every star",
          "Every tree",
          "Every river"
        ],
        "answer": 0
      },
      {
        "q": "What flows in the city?",
        "options": [
          "The river of life",
          "A river of fire",
          "A river of sand",
          "A river of ice"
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

/* Level switch + reader overlay (owner, 2026-12-04): the level is
   chosen on this page (Lower = KG text, Upper = elementary text;
   default Upper) and stored under the key the readers already use,
   so a station tap can open its reader in fullscreen at once, with
   no version-choice screen. The reader lives in an iframe overlay:
   fullscreen cannot survive a navigation, so the tap's gesture
   enters fullscreen here, on this document. */
const LS_VERSION_KEY = 'biblekids.storyVersion'; // shared with the readers
const LS_OVERLAY_KEY = 'biblekids.overlay';

function getLevel() {
  try {
    const v = localStorage.getItem(LS_VERSION_KEY);
    return v === 'young' ? 'young' : 'old'; // default Upper
  } catch (e) { return 'old'; }
}

function updateLevelButtons() {
  const v = getLevel();
  const lo = document.getElementById('level-lower-btn');
  const up = document.getElementById('level-upper-btn');
  if (lo) {
    lo.classList.toggle('selected', v === 'young');
    lo.setAttribute('aria-pressed', String(v === 'young'));
  }
  if (up) {
    up.classList.toggle('selected', v === 'old');
    up.setAttribute('aria-pressed', String(v === 'old'));
  }
}

function setLevel(v) {
  v = v === 'young' ? 'young' : 'old';
  try { localStorage.setItem(LS_VERSION_KEY, v); } catch (e) {}
  updateLevelButtons();
}

function openReader(url) {
  const overlay = document.getElementById('reader-overlay');
  const frame = document.getElementById('reader-frame');
  if (!overlay || !frame) { window.location.href = url; return; }
  try { sessionStorage.setItem(LS_OVERLAY_KEY, '1'); } catch (e) {}
  frame.src = url;
  overlay.hidden = false;
  const el = document.documentElement;
  if (el.requestFullscreen) {
    const p = el.requestFullscreen({ navigationUI: 'hide' });
    if (p && p.catch) p.catch(function () {}); // e.g. iPhone: overlay still shows
  }
}

function closeReader() {
  const overlay = document.getElementById('reader-overlay');
  const frame = document.getElementById('reader-frame');
  if (overlay) overlay.hidden = true;
  if (frame) frame.src = 'about:blank';
  try { sessionStorage.removeItem(LS_OVERLAY_KEY); } catch (e) {}
  if (document.fullscreenElement) {
    const p = document.exitFullscreen();
    if (p && p.catch) p.catch(function () {});
  }
}

function initLevelSwitch() {
  // Write the default (Upper) on first visit so the readers and the
  // switch always agree, even before the first tap.
  try {
    if (localStorage.getItem(LS_VERSION_KEY) === null) {
      localStorage.setItem(LS_VERSION_KEY, 'old');
    }
  } catch (e) {}
  updateLevelButtons();
  const lo = document.getElementById('level-lower-btn');
  const up = document.getElementById('level-upper-btn');
  if (lo) lo.addEventListener('click', () => setLevel('young'));
  if (up) up.addEventListener('click', () => setLevel('old'));
  const closeBtn = document.getElementById('reader-close-btn');
  if (closeBtn) closeBtn.addEventListener('click', closeReader);
  window.addEventListener('message', function (e) {
    if (e.data && e.data.type === 'bible-close-reader') closeReader();
  });
  // Leaving fullscreen means leaving the reader: the overlay is the
  // fullscreen presentation, so Esc (or the reader's exit button)
  // closes it back to the map. The overlay is already hidden when
  // closeReader itself exits fullscreen, so this is a no-op then.
  document.addEventListener('fullscreenchange', function () {
    if (document.fullscreenElement) return;
    const overlay = document.getElementById('reader-overlay');
    if (overlay && !overlay.hidden) closeReader();
  });
}

function initHomePage() {
  buildMap();
  initLevelSwitch();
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

/* One big illustrated map: the background image IS the map. The 39
   stations are numbered dots placed along the road in the image.
   Positions were arranged by the owner in the map editor (2026-11-09):
   fractions of the image width/height, image 2736x912. Tapping a dot
   opens that story; dragging the strip travels along the map. */
const MAP_PATH = [
  [0.0800, 0.2102], [0.1256, 0.2619], [0.1681, 0.3382], [0.0359, 0.5724],
  [0.0853, 0.6137], [0.1310, 0.6875], [0.1826, 0.6994], [0.2258, 0.6160],
  [0.2616, 0.5051], [0.3100, 0.4533], [0.3607, 0.4221], [0.3974, 0.3202],
  [0.4160, 0.1822], [0.4550, 0.0791], [0.4982, 0.1370], [0.5090, 0.2750],
  [0.5044, 0.4210], [0.4732, 0.5260], [0.4270, 0.5965], [0.4071, 0.7708],
  [0.4614, 0.7879], [0.5081, 0.7371], [0.5362, 0.6228], [0.5646, 0.7410],
  [0.6074, 0.6792], [0.6463, 0.5956], [0.6623, 0.4583], [0.6985, 0.5483],
  [0.7403, 0.6197], [0.7797, 0.7033], [0.8247, 0.7690], [0.8602, 0.8871],
  [0.8873, 0.7592], [0.9312, 0.6919], [0.9467, 0.5601], [0.9101, 0.4663],
  [0.8650, 0.4367], [0.8616, 0.2995], [0.9050, 0.2620]
];
/* Label offsets from their anchor dot's centre, as fractions of the
   image width/height (owner-arranged, 2026-11-09). START anchors on
   dot 1, New Testament on dot 20, FINISH on dot 39 (the golden city).
   Dot 39 itself is TU-placed (2026-11-10): the road from dot 38 runs
   on up to the city gate, so 39 sits just past 38 toward the gate;
   the owner can nudge it in the map editor. */
const LABEL_OFFSETS = {
  start: [-0.0271, -0.1275],
  waymarker: [-0.0429, 0.1686],
  end: [0.0604, -0.0199]
};

/* Sample n evenly spaced points (by arc length) along a polyline. */
function samplePath(pts, n) {
  const segLen = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const len = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
    segLen.push(len);
    total += len;
  }
  const out = [];
  for (let k = 0; k < n; k++) {
    const target = (k / (n - 1)) * total;
    let acc = 0;
    let j = 0;
    while (j < segLen.length - 1 && acc + segLen[j] < target) {
      acc += segLen[j];
      j++;
    }
    const t = segLen[j] ? (target - acc) / segLen[j] : 0;
    out.push({
      x: pts[j].x + (pts[j + 1].x - pts[j].x) * t,
      y: pts[j].y + (pts[j + 1].y - pts[j].y) * t
    });
  }
  return out;
}

// Map-button image: stories with scene illustrations use their first
// scene as the button/medal image instead of the pale SVG cover.
// (owner, 2026-11-11). Add new stories here as their scenes land.
const SCENE_COVER = {
  2: 'assets/images/story-2/scene-1.webp',
  3: 'assets/images/story-3/scene-1.webp',
  4: 'assets/images/story-4/scene-1.webp',
  5: 'assets/images/story-5/scene-1.webp',
  6: 'assets/images/story-6/scene-1.webp',
  7: 'assets/images/story-7/scene-1.webp',
  8: 'assets/images/story-8/scene-1.webp',
  9: 'assets/images/story-9/scene-1.webp',
  10: 'assets/images/story-10/scene-1.webp',
  11: 'assets/images/story-11/scene-1.webp',
  12: 'assets/images/story-12/scene-1.webp',
  13: 'assets/images/story-13/scene-1.webp',
  14: 'assets/images/story-14/scene-1.webp',
  15: 'assets/images/story-15/scene-1.webp',
  16: 'assets/images/story-16/scene-1.webp',
  17: 'assets/images/story-17/scene-1.webp',
  18: 'assets/images/story-18/scene-1.webp',
  19: 'assets/images/story-19/scene-1.webp',
  20: 'assets/images/story-20/scene-1.webp',
  21: 'assets/images/story-21/scene-1.webp',
  22: 'assets/images/story-22/scene-1.webp',
  23: 'assets/images/story-23/scene-1.webp',
  24: 'assets/images/story-24/scene-1.webp',
  25: 'assets/images/story-25/scene-1.webp',
  26: 'assets/images/story-26/scene-1.webp',
  27: 'assets/images/story-27/scene-1.webp',
  28: 'assets/images/story-28/scene-1.webp',
  29: 'assets/images/story-29/scene-1.webp',
  30: 'assets/images/story-30/scene-1.webp',
  31: 'assets/images/story-31/scene-1.webp',
  32: 'assets/images/story-32/scene-1.webp',
  33: 'assets/images/story-33/scene-1.webp',
  34: 'assets/images/story-34/scene-1.webp',
  35: 'assets/images/story-35/scene-1.webp',
  36: 'assets/images/story-36/scene-1.webp',
  37: 'assets/images/story-37/scene-1.webp',
  38: 'assets/images/story-38/scene-1.webp',
  39: 'assets/images/story-39/scene-1.webp'
};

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
  const N = STORIES.length;
  // The background image is 2736x912 (3:1); the strip is exactly as
  // wide as the image at this height.
  const W = Math.round(H * 3);
  const pathPx = MAP_PATH.map(([fx, fy]) => ({ x: fx * W, y: fy * H }));
  const pts = samplePath(pathPx, N);

  map.style.width = W + 'px';
  svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
  svg.setAttribute('width', W);
  svg.setAttribute('height', H);
  // The illustration already has the road, hills, river and city:
  // draw nothing over it.
  svg.innerHTML = '';

  // Numbered dots on the road. Tap one to open its story. Hovering
  // grows the dot into the original big medal (cover art) + title.
  const counts = readCounts();
  stopsEl.innerHTML = '';
  STORIES.forEach((story, i) => {
    const a = document.createElement('a');
    a.className = 'map-stop ' + story.testament;
    a.href = story.id === 1 ? 'story/story1.html' : 'story/story.html?id=' + story.id;
    // Links are natively draggable: without this, a drag-to-scroll
    // turns into a link drag after the first move and swallows the rest.
    a.setAttribute('draggable', 'false');
    // Tap opens the reader in the fullscreen overlay (owner,
    // 2026-12-04) instead of navigating away — the tap is the
    // gesture that enters fullscreen. A drag-to-scroll that ends on
    // a station must not open it, so clicks that moved are ignored.
    // (Keyboard Enter fires click with 0,0 coordinates, so it is
    // never treated as a drag.)
    let downX = 0, downY = 0, downMoved = false;
    a.addEventListener('pointerdown', function (e) {
      downX = e.clientX; downY = e.clientY; downMoved = false;
    });
    a.addEventListener('pointermove', function (e) {
      if (Math.abs(e.clientX - downX) > 8 || Math.abs(e.clientY - downY) > 8) downMoved = true;
    });
    a.addEventListener('click', function (e) {
      e.preventDefault();
      const wasDrag = downMoved && (e.clientX !== 0 || e.clientY !== 0);
      downMoved = false;
      if (wasDrag) return;
      openReader(a.href);
    });
    a.style.left = pts[i].x.toFixed(1) + 'px';
    a.style.top = pts[i].y.toFixed(1) + 'px';
    a.setAttribute('aria-label', 'Story ' + story.id + ': ' + story.title);
    a.setAttribute('data-title', story.title);
    const imgSrc = story.id === 1
      ? 'assets/images/story-1/media-generation-story-1-cover-0-92ad58d6-075f-465a-b202-1f5df8ffd6c5.jpg'
      // Stories with scene illustrations use their first scene as the
      // map-button image (owner, 2026-11-11) — the pale SVG cover stays
      // the reader's title-page backdrop. Add new stories here as their
      // scenes land.
      : (SCENE_COVER[story.id] || 'assets/images/story-' + story.id + '.svg');
    const stars = '★'.repeat(starCount(counts[story.id] || 0));
    a.innerHTML = '<img class="map-stop-bg" src="' + imgSrc + '" alt="" loading="eager" decoding="async" draggable="false" onerror="this.remove()">'
      + '<span class="map-stop-dot">' + story.id + '</span>'
      + '<span class="map-stop-pop"><span class="map-stop-medal">'
      + '<img src="' + imgSrc + '" alt="" loading="eager" decoding="async" draggable="false" onerror="this.closest(\'.map-stop\').classList.add(\'img-missing\')">'
      + '<span class="map-stop-num-fallback">' + story.id + '</span></span>'
      + '<span class="map-stop-sign"><span class="map-stop-title">' + story.title + '</span>'
      + '<span class="map-stop-stars">' + stars + '</span></span></span>';
    stopsEl.appendChild(a);
  });

  // Labels, placed at the owner-arranged offsets from their anchor dot.
  if (startEl) {
    startEl.style.left = (pts[0].x + LABEL_OFFSETS.start[0] * W).toFixed(1) + 'px';
    startEl.style.top = (pts[0].y + LABEL_OFFSETS.start[1] * H).toFixed(1) + 'px';
  }
  if (waymarkerEl) {
    // New Testament begins at story 20 (the manger).
    waymarkerEl.style.left = (pts[19].x + LABEL_OFFSETS.waymarker[0] * W).toFixed(1) + 'px';
    waymarkerEl.style.top = (pts[19].y + LABEL_OFFSETS.waymarker[1] * H).toFixed(1) + 'px';
  }
  if (endEl) {
    // FINISH at the golden city (story 39).
    endEl.style.left = (pts[N - 1].x + LABEL_OFFSETS.end[0] * W).toFixed(1) + 'px';
    endEl.style.top = (pts[N - 1].y + LABEL_OFFSETS.end[1] * H).toFixed(1) + 'px';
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
    // Relative path: the reader lives in story/, so go up one level to
    // bible/ first. (Was '/bible/...' absolute — that resolves to
    // file:///bible/... and 404s in the offline Windows app.)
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
