// src/data/speaking/ff1/units.js
// Oxford Family & Friends 1 â€” Starter + 15 Units
//
// âœ… Starter  Hello!
// âœ… Unit 1   School Things
// âœ… Unit 2   Playtime (Toys)
// âœ… Unit 3   My Body
// âœ… Unit 4   People & Family
// âœ… Unit 5   Where's the Ball? (Prepositions)
// âœ… Unit 6   Billy's Teddy (Possessive 's)
// âœ… Unit 7   Are These His Trousers? (Clothing)
// âœ… Unit 8   Where's Grandma? (Locations)
// âœ… Unit 9   Lunchtime (Food)
// âœ… Unit 10  My Bedroom (Furniture)
// âœ… Unit 11  Animals
// âœ… Unit 12  Dinnertime!
// âœ… Unit 13  Tidy Up!
// âœ… Unit 14  Action Boy! (Can/Can't)
// âœ… Unit 15  Let's Play on the Beach!
//
// Format má»—i turn:
//   mascot: MinhTi nÃ³i trÆ°á»›c
//   child:  bÃ© láº·p láº¡i / tráº£ lá»i
//   required: cÃ¡c tá»« Báº®T BUá»˜C bÃ© pháº£i nÃ³i (speech recognition check)
//   [NAME]: placeholder â€” luÃ´n Ä‘Æ°á»£c cháº¥p nháº­n

export const FF1_UNITS = [
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // STARTER â€” Hello!
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: 'ff1-starter',
    unit: 0,
    title: 'Hello!',
    emoji: 'ðŸ‘‹',
    color: '#58CC02',
    colorDark: '#3D9900',
    description: 'ChÃ o há»i & giá»›i thiá»‡u báº£n thÃ¢n',
    dialogues: [
      {
        id: 'ds-1',
        mascot: { text: "Hello! I'm MinhTi!", speak: "Hello! I'm MinhTi!" },
        child:  { text: "Hello! I'm [NAME]!", required: ['hello'] },
      },
      {
        id: 'ds-2',
        mascot: { text: "What's your name?", speak: "What's your name?" },
        child:  { text: "My name is [NAME].", required: ['my', 'name', 'is'] },
      },
      {
        id: 'ds-3',
        mascot: { text: "How are you?", speak: "How are you?" },
        child:  { text: "I'm fine, thank you!", required: ["i'm", 'fine', 'thank', 'you'] },
      },
      {
        id: 'ds-4',
        mascot: { text: "Nice to meet you!", speak: "Nice to meet you!" },
        child:  { text: "Nice to meet you too!", required: ['nice', 'to', 'meet', 'you'] },
      },
      {
        id: 'ds-5',
        mascot: { text: "How old are you?", speak: "How old are you?" },
        child:  { text: "I'm seven years old.", required: ["i'm", 'seven', 'years', 'old'] },
      },
      {
        id: 'ds-6',
        mascot: { text: "Are you a student?", speak: "Are you a student?" },
        child:  { text: "Yes, I'm a student.", required: ['yes', "i'm", 'a', 'student'] },
      },
      {
        id: 'ds-7',
        mascot: { text: "Goodbye! See you later!", speak: "Goodbye! See you later!" },
        child:  { text: "Goodbye! Bye bye!", required: ['goodbye'] },
      },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // UNIT 1 â€” School Things
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: 'ff1-unit1',
    unit: 1,
    title: 'School Things',
    emoji: 'ðŸ«',
    color: '#1CB0F6',
    colorDark: '#0099D5',
    description: 'Äá»“ dÃ¹ng há»c táº­p & lá»›p há»c',
    dialogues: [
      {
        id: 'd1-1',
        mascot: { text: "What's this?", speak: "What's this?" },
        child:  { text: "It's a pen.", required: ["it's", 'a', 'pen'] },
      },
      {
        id: 'd1-2',
        mascot: { text: "What's that?", speak: "What's that?" },
        child:  { text: "It's a pencil.", required: ["it's", 'a', 'pencil'] },
      },
      {
        id: 'd1-3',
        mascot: { text: "Is this a ruler?", speak: "Is this a ruler?" },
        child:  { text: "Yes, it's a ruler.", required: ['yes', "it's", 'a', 'ruler'] },
      },
      {
        id: 'd1-4',
        mascot: { text: "Is this a book?", speak: "Is this a book?" },
        child:  { text: "No, it's a bag.", required: ['no', "it's", 'a', 'bag'] },
      },
      {
        id: 'd1-5',
        mascot: { text: "What color is your pencil?", speak: "What color is your pencil?" },
        child:  { text: "My pencil is yellow.", required: ['my', 'pencil', 'is', 'yellow'] },
      },
      {
        id: 'd1-6',
        mascot: { text: "Open your book, please!", speak: "Open your book, please!" },
        child:  { text: "OK! Open the book.", required: ['open', 'the', 'book'] },
      },
      {
        id: 'd1-7',
        mascot: { text: "Sit down, please.", speak: "Sit down, please." },
        child:  { text: "Yes, sit down.", required: ['yes', 'sit', 'down'] },
      },
      {
        id: 'd1-8',
        mascot: { text: "Stand up, please.", speak: "Stand up, please." },
        child:  { text: "Yes, stand up!", required: ['yes', 'stand', 'up'] },
      },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // UNIT 2 â€” Playtime (Toys)
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: 'ff1-unit2',
    unit: 2,
    title: 'Playtime',
    emoji: 'ðŸŽ®',
    color: '#FF4B4B',
    colorDark: '#CC3C3C',
    description: 'Äá»“ chÆ¡i yÃªu thÃ­ch',
    dialogues: [
      {
        id: 'd2-1',
        mascot: { text: "What's your favorite toy?", speak: "What's your favorite toy?" },
        child:  { text: "My favorite toy is a ball.", required: ['my', 'favorite', 'toy', 'is', 'a', 'ball'] },
      },
      {
        id: 'd2-2',
        mascot: { text: "Do you have a doll?", speak: "Do you have a doll?" },
        child:  { text: "Yes, I have a doll.", required: ['yes', 'i', 'have', 'a', 'doll'] },
      },
      {
        id: 'd2-3',
        mascot: { text: "Do you have a robot?", speak: "Do you have a robot?" },
        child:  { text: "No, I don't have a robot.", required: ['no', "don't", 'have', 'a', 'robot'] },
      },
      {
        id: 'd2-4',
        mascot: { text: "Is this your kite?", speak: "Is this your kite?" },
        child:  { text: "Yes, it's my kite.", required: ['yes', "it's", 'my', 'kite'] },
      },
      {
        id: 'd2-5',
        mascot: { text: "Can you ride a bike?", speak: "Can you ride a bike?" },
        child:  { text: "Yes, I can ride a bike!", required: ['yes', 'i', 'can', 'ride', 'a', 'bike'] },
      },
      {
        id: 'd2-6',
        mascot: { text: "Let's play together!", speak: "Let's play together!" },
        child:  { text: "Yes! Let's play!", required: ['yes', "let's", 'play'] },
      },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // UNIT 3 â€” My Body
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: 'ff1-unit3',
    unit: 3,
    title: 'My Body',
    emoji: 'ðŸ’ª',
    color: '#FF9600',
    colorDark: '#CC7A00',
    description: 'CÃ¡c bá»™ pháº­n cÆ¡ thá»ƒ',
    dialogues: [
      {
        id: 'd3-1',
        mascot: { text: "Touch your head!", speak: "Touch your head!" },
        child:  { text: "Head! I touch my head.", required: ['head', 'i', 'touch', 'my'] },
      },
      {
        id: 'd3-2',
        mascot: { text: "Touch your shoulders!", speak: "Touch your shoulders!" },
        child:  { text: "Shoulders! I touch my shoulders.", required: ['shoulders', 'i', 'touch', 'my'] },
      },
      {
        id: 'd3-3',
        mascot: { text: "How many eyes do you have?", speak: "How many eyes do you have?" },
        child:  { text: "I have two eyes.", required: ['i', 'have', 'two', 'eyes'] },
      },
      {
        id: 'd3-4',
        mascot: { text: "How many fingers do you have?", speak: "How many fingers do you have?" },
        child:  { text: "I have ten fingers.", required: ['i', 'have', 'ten', 'fingers'] },
      },
      {
        id: 'd3-5',
        mascot: { text: "What do you have on your face?", speak: "What do you have on your face?" },
        child:  { text: "I have eyes, a nose and a mouth.", required: ['eyes', 'nose', 'mouth'] },
      },
      {
        id: 'd3-6',
        mascot: { text: "Clap your hands!", speak: "Clap your hands!" },
        child:  { text: "Clap clap! Clap your hands!", required: ['clap', 'your', 'hands'] },
      },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // UNIT 4 â€” People & Family
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: 'ff1-unit4',
    unit: 4,
    title: 'People',
    emoji: 'ðŸ‘¨â€ðŸ‘©â€ðŸ‘§',
    color: '#CE82FF',
    colorDark: '#9B5FC0',
    description: 'Gia Ä‘Ã¬nh & nghá» nghiá»‡p',
    dialogues: [
      {
        id: 'd4-1',
        mascot: { text: "Who is this?", speak: "Who is this?" },
        child:  { text: "This is my mom.", required: ['this', 'is', 'my', 'mom'] },
      },
      {
        id: 'd4-2',
        mascot: { text: "Who is that?", speak: "Who is that?" },
        child:  { text: "That is my dad.", required: ['that', 'is', 'my', 'dad'] },
      },
      {
        id: 'd4-3',
        mascot: { text: "Do you have a sister?", speak: "Do you have a sister?" },
        child:  { text: "Yes, I have a sister.", required: ['yes', 'i', 'have', 'a', 'sister'] },
      },
      {
        id: 'd4-4',
        mascot: { text: "Do you have a brother?", speak: "Do you have a brother?" },
        child:  { text: "No, I don't have a brother.", required: ['no', "don't", 'have', 'a', 'brother'] },
      },
      {
        id: 'd4-5',
        mascot: { text: "What does your mom do?", speak: "What does your mom do?" },
        child:  { text: "She's a teacher.", required: ["she's", 'a', 'teacher'] },
      },
      {
        id: 'd4-6',
        mascot: { text: "Is this your grandma?", speak: "Is this your grandma?" },
        child:  { text: "Yes, this is my grandma.", required: ['yes', 'this', 'is', 'my', 'grandma'] },
      },
      {
        id: 'd4-7',
        mascot: { text: "I love my family!", speak: "I love my family!" },
        child:  { text: "I love my family too!", required: ['i', 'love', 'my', 'family'] },
      },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // UNIT 5 â€” Where's the Ball? (Prepositions)
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: 'ff1-unit5',
    unit: 5,
    title: "Where's the Ball?",
    emoji: 'âš½',
    color: '#1CB0F6',
    colorDark: '#0099D5',
    description: 'Giá»›i tá»« chá»‰ vá»‹ trÃ­',
    dialogues: [
      {
        id: 'd5-1',
        mascot: { text: "Where's the ball?", speak: "Where's the ball?" },
        child:  { text: "It's in the net.", required: ["it's", 'in', 'the', 'net'] },
      },
      {
        id: 'd5-2',
        mascot: { text: "Where's the teddy?", speak: "Where's the teddy?" },
        child:  { text: "It's on the slide.", required: ["it's", 'on', 'the', 'slide'] },
      },
      {
        id: 'd5-3',
        mascot: { text: "Where's the toy car?", speak: "Where's the toy car?" },
        child:  { text: "It's under the seesaw.", required: ["it's", 'under', 'the', 'seesaw'] },
      },
      {
        id: 'd5-4',
        mascot: { text: "Where's the frisbee?", speak: "Where's the frisbee?" },
        child:  { text: "It's in the tree.", required: ["it's", 'in', 'the', 'tree'] },
      },
      {
        id: 'd5-5',
        mascot: { text: "Where's the doll?", speak: "Where's the doll?" },
        child:  { text: "It's in the pool.", required: ["it's", 'in', 'the', 'pool'] },
      },
      {
        id: 'd5-6',
        mascot: { text: "Where's the umbrella?", speak: "Where's the umbrella?" },
        child:  { text: "It's on the swing.", required: ["it's", 'on', 'the', 'swing'] },
      },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // UNIT 6 â€” Billy's Teddy (Possessive 's)
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: 'ff1-unit6',
    unit: 6,
    title: "Billy's Teddy",
    emoji: 'ðŸ§¸',
    color: '#FF9F43',
    colorDark: '#EE5A24',
    description: "Sá»Ÿ há»¯u cÃ¡ch ('s)",
    dialogues: [
      {
        id: 'd6-1',
        mascot: { text: "Is this Mum's book?", speak: "Is this Mum's book?" },
        child:  { text: "No, it's Dad's book.", required: ["it's", "dad's", 'book'] },
      },
      {
        id: 'd6-2',
        mascot: { text: "Whose bike is this?", speak: "Whose bike is this?" },
        child:  { text: "This is my sister's bike.", required: ['this', 'is', "sister's", 'bike'] },
      },
      {
        id: 'd6-3',
        mascot: { text: "Where is the ball?", speak: "Where is the ball?" },
        child:  { text: "This is my brother's ball.", required: ['this', 'is', "brother's", 'ball'] },
      },
      {
        id: 'd6-4',
        mascot: { text: "Whose kite is this?", speak: "Whose kite is this?" },
        child:  { text: "This is Rosy's kite.", required: ['this', 'is', "rosy's", 'kite'] },
      },
      {
        id: 'd6-5',
        mascot: { text: "Is this Billy's teddy?", speak: "Is this Billy's teddy?" },
        child:  { text: "Yes, it's Billy's teddy.", required: ['yes', "it's", "billy's", 'teddy'] },
      },
      {
        id: 'd6-6',
        mascot: { text: "Who's this?", speak: "Who's this?" },
        child:  { text: "This is my grandma.", required: ['this', 'is', 'my', 'grandma'] },
      },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // UNIT 7 â€” Are These His Trousers? (Clothing)
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: 'ff1-unit7',
    unit: 7,
    title: 'Are These His Trousers?',
    emoji: 'ðŸ‘•',
    color: '#58CC02',
    colorDark: '#3D9900',
    description: 'Quáº§n Ã¡o & Ä‘áº¡i tá»« his/her',
    dialogues: [
      {
        id: 'd7-1',
        mascot: { text: "What are you wearing?", speak: "What are you wearing?" },
        child:  { text: "I'm wearing a shirt and pants.", required: ["i'm", 'wearing', 'a', 'shirt', 'pants'] },
      },
      {
        id: 'd7-2',
        mascot: { text: "What color is your shirt?", speak: "What color is your shirt?" },
        child:  { text: "My shirt is blue.", required: ['my', 'shirt', 'is', 'blue'] },
      },
      {
        id: 'd7-3',
        mascot: { text: "Are these his trousers?", speak: "Are these his trousers?" },
        child:  { text: "Yes, these are his trousers.", required: ['yes', 'these', 'are', 'his', 'trousers'] },
      },
      {
        id: 'd7-4',
        mascot: { text: "Is this her dress?", speak: "Is this her dress?" },
        child:  { text: "No, it's not her dress.", required: ['no', "it's", 'not', 'her', 'dress'] },
      },
      {
        id: 'd7-5',
        mascot: { text: "Put on your hat!", speak: "Put on your hat!" },
        child:  { text: "OK! Put on the hat.", required: ['put', 'on', 'the', 'hat'] },
      },
      {
        id: 'd7-6',
        mascot: { text: "I like your red shoes!", speak: "I like your red shoes!" },
        child:  { text: "Thank you! I like them too.", required: ['thank', 'you', 'i', 'like'] },
      },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // UNIT 8 â€” Where's Grandma? (Locations)
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: 'ff1-unit8',
    unit: 8,
    title: "Where's Grandma?",
    emoji: 'ðŸ¡',
    color: '#2ECC71',
    colorDark: '#27AE60',
    description: 'CÃ¡c phÃ²ng trong nhÃ ',
    dialogues: [
      {
        id: 'd8-1',
        mascot: { text: "Where's Grandma?", speak: "Where's Grandma?" },
        child:  { text: "She's in the kitchen.", required: ["she's", 'in', 'the', 'kitchen'] },
      },
      {
        id: 'd8-2',
        mascot: { text: "Is Billy in the dining room?", speak: "Is Billy in the dining room?" },
        child:  { text: "No, he isn't.", required: ['no', 'he', "isn't"] },
      },
      {
        id: 'd8-3',
        mascot: { text: "Where are Mum and Dad?", speak: "Where are Mum and Dad?" },
        child:  { text: "They're in the living room.", required: ["they're", 'in', 'the', 'living', 'room'] },
      },
      {
        id: 'd8-4',
        mascot: { text: "Are Grandma and Grandpa in the garden?", speak: "Are Grandma and Grandpa in the garden?" },
        child:  { text: "Yes, they are.", required: ['yes', 'they', 'are'] },
      },
      {
        id: 'd8-5',
        mascot: { text: "Where's Billy?", speak: "Where's Billy?" },
        child:  { text: "He's in the bedroom.", required: ["he's", 'in', 'the', 'bedroom'] },
      },
      {
        id: 'd8-6',
        mascot: { text: "Is Rob in the bathroom?", speak: "Is Rob in the bathroom?" },
        child:  { text: "Yes, he is.", required: ['yes', 'he', 'is'] },
      },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // UNIT 9 â€” Lunchtime (Food & drinks)
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: 'ff1-unit9',
    unit: 9,
    title: 'Lunchtime',
    emoji: 'ðŸŽ',
    color: '#FF4B4B',
    colorDark: '#CC3C3C',
    description: 'Thá»©c Äƒn & Ä‘á»“ uá»‘ng',
    dialogues: [
      {
        id: 'd9-1',
        mascot: { text: "Do you like apples?", speak: "Do you like apples?" },
        child:  { text: "Yes, I like apples!", required: ['yes', 'i', 'like', 'apples'] },
      },
      {
        id: 'd9-2',
        mascot: { text: "Do you like fish?", speak: "Do you like fish?" },
        child:  { text: "No, I don't like fish.", required: ['no', "don't", 'like', 'fish'] },
      },
      {
        id: 'd9-3',
        mascot: { text: "What do you want to eat?", speak: "What do you want to eat?" },
        child:  { text: "I want to eat rice and chicken.", required: ['i', 'want', 'to', 'eat', 'rice'] },
      },
      {
        id: 'd9-4',
        mascot: { text: "Do you want some juice?", speak: "Do you want some juice?" },
        child:  { text: "Yes, please! I want juice.", required: ['yes', 'please', 'i', 'want', 'juice'] },
      },
      {
        id: 'd9-5',
        mascot: { text: "What's your favorite food?", speak: "What's your favorite food?" },
        child:  { text: "My favorite food is noodles.", required: ['my', 'favorite', 'food', 'is'] },
      },
      {
        id: 'd9-6',
        mascot: { text: "Yummy! It's delicious!", speak: "Yummy! It's delicious!" },
        child:  { text: "Yummy! It's very delicious!", required: ['yummy', "it's", 'delicious'] },
      },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // UNIT 10 â€” My Bedroom (Furniture)
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: 'ff1-unit10',
    unit: 10,
    title: 'My Bedroom',
    emoji: 'ðŸ ',
    color: '#FFD900',
    colorDark: '#D4A800',
    description: 'Äá»“ váº­t trong phÃ²ng ngá»§',
    dialogues: [
      {
        id: 'd10-1',
        mascot: { text: "Where do you sleep?", speak: "Where do you sleep?" },
        child:  { text: "I sleep in my bedroom.", required: ['i', 'sleep', 'in', 'my', 'bedroom'] },
      },
      {
        id: 'd10-2',
        mascot: { text: "What's in your bedroom?", speak: "What's in your bedroom?" },
        child:  { text: "There's a bed and a table.", required: ["there's", 'a', 'bed', 'table'] },
      },
      {
        id: 'd10-3',
        mascot: { text: "Is there a wardrobe?", speak: "Is there a wardrobe?" },
        child:  { text: "Yes, there is a wardrobe.", required: ['yes', 'there', 'is', 'a', 'wardrobe'] },
      },
      {
        id: 'd10-4',
        mascot: { text: "Where is the lamp?", speak: "Where is the lamp?" },
        child:  { text: "The lamp is on the table.", required: ['the', 'lamp', 'is', 'on', 'the', 'table'] },
      },
      {
        id: 'd10-5',
        mascot: { text: "Are there any toys in your room?", speak: "Are there any toys in your room?" },
        child:  { text: "Yes, there are toys on the shelf.", required: ['yes', 'there', 'are', 'toys'] },
      },
      {
        id: 'd10-6',
        mascot: { text: "I like your bedroom!", speak: "I like your bedroom!" },
        child:  { text: "Thank you! Come in, please.", required: ['thank', 'you', 'come', 'in'] },
      },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // UNIT 11 â€” Animals
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: 'ff1-unit11',
    unit: 11,
    title: 'Animals',
    emoji: 'ðŸ¶',
    color: '#FF9600',
    colorDark: '#CC7A00',
    description: 'Váº­t nuÃ´i & Ä‘á»™ng váº­t',
    dialogues: [
      {
        id: 'd11-1',
        mascot: { text: "Do you have a pet?", speak: "Do you have a pet?" },
        child:  { text: "Yes, I have a dog.", required: ['yes', 'i', 'have', 'a', 'dog'] },
      },
      {
        id: 'd11-2',
        mascot: { text: "What's your pet's name?", speak: "What's your pet's name?" },
        child:  { text: "My dog's name is [NAME].", required: ['my', "dog's", 'name', 'is'] },
      },
      {
        id: 'd11-3',
        mascot: { text: "What does a cat say?", speak: "What does a cat say?" },
        child:  { text: "A cat says meow meow!", required: ['a', 'cat', 'says', 'meow'] },
      },
      {
        id: 'd11-4',
        mascot: { text: "What does a dog say?", speak: "What does a dog say?" },
        child:  { text: "A dog says woof woof!", required: ['a', 'dog', 'says', 'woof'] },
      },
      {
        id: 'd11-5',
        mascot: { text: "Can a bird fly?", speak: "Can a bird fly?" },
        child:  { text: "Yes, a bird can fly!", required: ['yes', 'a', 'bird', 'can', 'fly'] },
      },
      {
        id: 'd11-6',
        mascot: { text: "Can a fish swim?", speak: "Can a fish swim?" },
        child:  { text: "Yes, a fish can swim!", required: ['yes', 'a', 'fish', 'can', 'swim'] },
      },
      {
        id: 'd11-7',
        mascot: { text: "I love animals! Do you?", speak: "I love animals! Do you?" },
        child:  { text: "Yes! I love animals too!", required: ['yes', 'i', 'love', 'animals'] },
      },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // UNIT 12 â€” Dinnertime!
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: 'ff1-unit12',
    unit: 12,
    title: 'Dinnertime!',
    emoji: 'ðŸ›',
    color: '#FF6B6B',
    colorDark: '#EE5253',
    description: 'Thá»©c Äƒn vÃ  sá»Ÿ thÃ­ch',
    dialogues: [
      {
        id: 'd12-1',
        mascot: { text: "What food do you like?", speak: "What food do you like?" },
        child:  { text: "I like meat and carrots.", required: ["i", "like", "meat", "carrots"] },
      },
      {
        id: 'd12-2',
        mascot: { text: "Do you like rice?", speak: "Do you like rice?" },
        child:  { text: "Yes, I do. I like rice.", required: ["yes", "like", "rice"] },
      },
      {
        id: 'd12-3',
        mascot: { text: "Do you like fish?", speak: "Do you like fish?" },
        child:  { text: "No, I don't. I don't like fish.", required: ["don't", "like", "fish"] },
      },
      {
        id: 'd12-4',
        mascot: { text: "Do you like milk?", speak: "Do you like milk?" },
        child:  { text: "Yes, I do. Milk is good.", required: ["yes", "like", "milk"] },
      },
      {
        id: 'd12-5',
        mascot: { text: "What do you like for dessert?", speak: "What do you like for dessert?" },
        child:  { text: "I like yogurt and grapes.", required: ["i", "like", "yogurt", "grapes"] },
      },
      {
        id: 'd12-6',
        mascot: { text: "Would you like some bread?", speak: "Would you like some bread?" },
        child:  { text: "No, thank you. I don't like bread.", required: ["don't", "like", "bread"] },
      },
      {
        id: 'd12-7',
        mascot: { text: "Are you hungry? What's this?", speak: "Are you hungry? What's this?" },
        child:  { text: "It's a delicious banana.", required: ["it's", "delicious", "banana"] },
      },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // UNIT 13 â€” Tidy Up!
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: 'ff1-unit13',
    unit: 13,
    title: 'Tidy Up!',
    emoji: 'ðŸ›ï¸',
    color: '#9B59B6',
    colorDark: '#8E44AD',
    description: 'Äá»“ dÃ¹ng trong phÃ²ng ngá»§',
    dialogues: [
      {
        id: 'd13-1',
        mascot: { text: "Where are the books?", speak: "Where are the books?" },
        child:  { text: "There are books on the shelf.", required: ["there", "are", "books", "on", "shelf"] },
      },
      {
        id: 'd13-2',
        mascot: { text: "What's under the bed?", speak: "What's under the bed?" },
        child:  { text: "There's a toy train under the bed.", required: ["there's", "train", "under", "bed"] },
      },
      {
        id: 'd13-3',
        mascot: { text: "Where are the dolls?", speak: "Where are the dolls?" },
        child:  { text: "There are two dolls on the rug.", required: ["there", "are", "dolls", "on", "rug"] },
      },
      {
        id: 'd13-4',
        mascot: { text: "Where are the coats?", speak: "Where are the coats?" },
        child:  { text: "There are three coats in the cupboard.", required: ["there", "are", "three", "coats", "cupboard"] },
      },
      {
        id: 'd13-5',
        mascot: { text: "Where is the pillow?", speak: "Where is the pillow?" },
        child:  { text: "There's a pillow on the bed.", required: ["there's", "pillow", "on", "bed"] },
      },
      {
        id: 'd13-6',
        mascot: { text: "How many rugs are there in the room?", speak: "How many rugs are there in the room?" },
        child:  { text: "There are fifteen rugs.", required: ["there", "are", "fifteen", "rugs"] },
      },
      {
        id: 'd13-7',
        mascot: { text: "Where is the blanket?", speak: "Where is the blanket?" },
        child:  { text: "The blanket is on the bed.", required: ["blanket", "is", "on", "bed"] },
      },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // UNIT 14 â€” Action Boy!
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: 'ff1-unit14',
    unit: 14,
    title: 'Action Boy!',
    emoji: 'ðŸƒ',
    color: '#FFC312',
    colorDark: '#F79F1F',
    description: 'CÃ¡c hoáº¡t Ä‘á»™ng vÃ  kháº£ nÄƒng',
    dialogues: [
      {
        id: 'd14-1',
        mascot: { text: "Can he fly?", speak: "Can he fly?" },
        child:  { text: "Yes, he can. He can fly.", required: ["yes", "he", "can", "fly"] },
      },
      {
        id: 'd14-2',
        mascot: { text: "Can she climb the tree?", speak: "Can she climb the tree?" },
        child:  { text: "No, she can't. She can't climb.", required: ["no", "she", "can't", "climb"] },
      },
      {
        id: 'd14-3',
        mascot: { text: "What can you do at the park?", speak: "What can you do at the park?" },
        child:  { text: "I can run and I can swim.", required: ["i", "can", "run", "swim"] },
      },
      {
        id: 'd14-4',
        mascot: { text: "Can the bird write?", speak: "Can the bird write?" },
        child:  { text: "No, it can't. A bird can't write.", required: ["no", "can't", "write"] },
      },
      {
        id: 'd14-5',
        mascot: { text: "Can you sing a song?", speak: "Can you sing a song?" },
        child:  { text: "Yes, I can. I can sing a song.", required: ["yes", "i", "can", "sing", "song"] },
      },
      {
        id: 'd14-6',
        mascot: { text: "Can he talk like a robot?", speak: "Can he talk like a robot?" },
        child:  { text: "Yes, he can. He can talk.", required: ["yes", "he", "can", "talk"] },
      },
      {
        id: 'd14-7',
        mascot: { text: "Can she draw a picture?", speak: "Can she draw a picture?" },
        child:  { text: "Yes, she can. She can draw.", required: ["yes", "she", "can", "draw"] },
      },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // UNIT 15 â€” Let's Play on the Beach!
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: 'ff1-unit15',
    unit: 15,
    title: "Let's Play on the Beach!",
    emoji: 'ðŸ–ï¸',
    color: '#1DD1A1',
    colorDark: '#10AC84',
    description: 'Hoáº¡t Ä‘á»™ng á»Ÿ bÃ£i biá»ƒn',
    dialogues: [
      {
        id: 'd15-1',
        mascot: { text: "It's a beautiful day! What should we do?", speak: "It's a beautiful day! What should we do?" },
        child:  { text: "Let's make a giant sandcastle.", required: ["let's", "make", "sandcastle"] },
      },
      {
        id: 'd15-2',
        mascot: { text: "The sun is very hot!", speak: "The sun is very hot!" },
        child:  { text: "Don't forget your sun cream!", required: ["don't", "forget", "sun", "cream"] },
      },
      {
        id: 'd15-3',
        mascot: { text: "Look at the big sea!", speak: "Look at the big sea!" },
        child:  { text: "Let's swim in the sea.", required: ["let's", "swim", "in", "sea"] },
      },
      {
        id: 'd15-4',
        mascot: { text: "There are so many pretty shells!", speak: "There are so many pretty shells!" },
        child:  { text: "Let's find shells on the beach.", required: ["let's", "find", "shells", "beach"] },
      },
      {
        id: 'd15-5',
        mascot: { text: "We have a bat and a ball.", speak: "We have a bat and a ball." },
        child:  { text: "Great! Let's play ball.", required: ["let's", "play", "ball"] },
      },
      {
        id: 'd15-6',
        mascot: { text: "Look at the blue boat!", speak: "Look at the blue boat!" },
        child:  { text: "Let's go in a boat today.", required: ["let's", "go", "in", "boat"] },
      },
      {
        id: 'd15-7',
        mascot: { text: "Don't burn your face under the sun!", speak: "Don't burn your face under the sun!" },
        child:  { text: "Don't forget your hat.", required: ["don't", "forget", "your", "hat"] },
      },
    ],
  },

];

export const getUnitById = (id) => FF1_UNITS.find(u => u.id === id);
