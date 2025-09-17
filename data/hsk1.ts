import { HSKLevel } from '../types';

export const hsk1Data: HSKLevel = {
    level: 1,
    title: { en: 'HSK 1', vi: 'HSK 1', zh: 'HSK 1' },
    units: [
      {
        id: 1,
        title: { en: 'Unit 1: Hello!', vi: 'Bài 1: Xin chào!', zh: '第一课：你好！' },
        lessons: [
          {
            id: 101,
            title: { en: 'Lesson 1: Pinyin Basics & Tones', vi: 'Bài học 1: Pinyin & Thanh điệu cơ bản', zh: '第一课：拼音基础与声调' },
            aims: {
              en: [
                'Get acquainted with Chinese through pinyin.',
                'Recognize initials, finals, and tones.',
                'Pronounce initials, finals, and tones correctly.',
                'Know how to form syllables from learned components.',
              ],
              vi: [
                'Làm quen với tiếng Trung qua pinyin.',
                'Nhận biết thanh mẫu, vận mẫu và thanh điệu.',
                'Phát âm đúng thanh mẫu, vận mẫu và thanh điệu.',
                'Biết cách tạo thành âm tiết từ các thành phần đã học.',
              ],
              zh: [
                '通过拼音熟悉中文。',
                '认识声母、韵母和声调。',
                '正确地发音声母、韵母和声调。',
                '知道如何用所学部件组成音节。',
              ],
            },
            vocabulary: [
              { chinese: 'b, p, m, f, d, t, n, l, g, k, h, j, q, x', pinyin: 'Thanh mẫu 1', vietnamese: 'b, p, m, f, d, t, n, l, g, k, h, j, q, x', english: 'Initials 1' },
              { chinese: 'i, u, ü, er, a, ia, ua, o, uo, e, ie, üe, ai, uai, ei, ui, ao, iao', pinyin: 'Vận mẫu 1', vietnamese: 'i, u, ü, er, a, ia, ua, o, uo, e, ie, üe, ai, uai, ei, ui, ao, iao', english: 'Finals 1' },
              { chinese: 'ˉ, ´, ˇ, `', pinyin: 'Thanh điệu', vietnamese: 'Thanh 1, Thanh 2, Thanh 3, Thanh 4', english: 'Tones' },
            ],
            grammar: [
              { title: { en: 'Tone change for two 3rd tones', vi: 'Biến điệu của thanh 3', zh: '两个第三声的变调' }, explanation: { en: ['When two syllables with the 3rd tone appear consecutively, the first syllable changes to the 2nd tone.'], vi: ['Khi hai âm tiết mang thanh 3 đi liền nhau, âm tiết đầu tiên sẽ đọc thành thanh 2.'], zh: ['当两个第三声的音节连续出现时，第一个音节变为第二声。'] } },
              { title: { en: 'Syllable Structure in Chinese', vi: 'Cấu trúc âm tiết trong tiếng Trung', zh: '汉语的音节结构' }, explanation: { en: ['A Chinese syllable is typically composed of an initial, a final, and a tone.'], vi: ['Một âm tiết trong tiếng Trung thường bao gồm thanh mẫu, vận mẫu và thanh điệu.'], zh: ['一个汉语音节通常由声母、韵母和声调组成。'] } },
            ],
            activities: [
              { type: 'Warm-up', description: { en: ['Compare the structure of Chinese and Vietnamese words.'], vi: ['So sánh cấu trúc từ tiếng Trung và tiếng Việt.'], zh: ['比较中文和越南语单词的结构。'] } },
              { type: 'During', description: { en: ['Learn Initials part 1, Finals part 1, Tones, and practice syllable combination.'], vi: ['Học Thanh mẫu phần 1, Vận mẫu phần 1, Thanh điệu và luyện tập ghép âm tiết.'], zh: ['学习声母第一部分、韵母第一部分、声调，并练习音节组合。'] } },
              { type: 'Wrap-up', description: { en: ['Activity: read given words in pinyin.', 'Homework: practice reading 5-10 random pinyin words.'], vi: ['Hoạt động: đọc các từ pinyin cho sẵn.', 'Bài tập về nhà: luyện đọc 5-10 từ pinyin ngẫu nhiên.'], zh: ['活动：朗读给定的拼音单词。', '家庭作业：练习朗读5-10个随机拼音单词。'] } },
            ],
          },
          {
            id: 102,
            title: { en: 'Lesson 2: More Pinyin', vi: 'Bài học 2: Pinyin mở rộng', zh: '第二课：更多拼音' },
            aims: {
                en: [
                    'Continue learning Chinese pronunciation through pinyin.',
                    'Recognize more initials and finals.',
                    'Correctly read new initials and finals.',
                    'Practice combining initials, finals, and tones.'
                ],
                vi: [
                    'Tiếp tục làm quen với tiếng Trung qua phiên âm.',
                    'Nhận biết thêm thanh mẫu, vận mẫu.',
                    'Đọc chuẩn các thanh mẫu, vận mẫu mới.',
                    'Biết cách ghép từ bằng các thanh mẫu, vận mẫu và thanh điệu đã học.'
                ],
                zh: [
                    '继续通过拼音学习中文发音。',
                    '认识更多的声母和韵母。',
                    '正确地读出新的声母和韵母。',
                    '练习声母、韵母和声调的组合。'
                ]
            },
            vocabulary: [
                { chinese: 'zh, ch, sh, r, z, c, s', pinyin: 'Thanh mẫu 2', vietnamese: 'zh, ch, sh, r, z, c, s', english: 'Initials 2' },
                { chinese: 'ou, iu, an, ian, uan, en, in, un, ang, iang, uang, eng, ing, ueng, ong, iong', pinyin: 'Vận mẫu 2', vietnamese: 'ou, iu, an, ian, uan, en, in, un, ang, iang, uang, eng, ing, ueng, ong, iong', english: 'Finals 2' }
            ],
            grammar: [
                { title: { en: 'The Neutral Tone', vi: 'Thanh nhẹ', zh: '轻声' }, explanation: { en: ['Some syllables in Chinese lose their original tone and are pronounced in a light and short manner. This is the neutral tone.'], vi: ['Một số âm tiết trong tiếng Trung mất đi thanh điệu gốc và được phát âm nhẹ và ngắn. Đây là thanh nhẹ.'], zh: ['汉语中的一些音节失去原有的声调，读得又轻又短，这就是轻声。'] } },
                { title: { en: 'Rules for placing tone marks', vi: 'Quy tắc ghi dấu thanh điệu', zh: '声调标记规则' }, explanation: { en: ['Tone marks are placed on top of vowels. The order of preference is a > o > e > i > u > ü.'], vi: ['Dấu thanh điệu được đặt trên nguyên âm. Thứ tự ưu tiên là a > o > e > i > u > ü.'], zh: ['声调符号标在元音上。优先顺序是 a > o > e > i > u > ü。'] } }
            ],
            activities: [
                { type: 'Warm-up', description: { en: ['Review homework.'], vi: ['Kiểm tra bài tập về nhà.'], zh: ['检查家庭作业。'] } },
                { type: 'During', description: { en: ['Review Part 1.', 'Learn Initials Part 2, Finals Part 2.', 'Practice syllable combination.'], vi: ['Ôn tập phần 1.', 'Học Thanh mẫu phần 2, Vận mẫu phần 2.', 'Luyện tập ghép âm tiết.'], zh: ['复习第一部分。', '学习声母第二部分、韵母第二部分。', '练习音节组合。'] } },
                { type: 'Wrap-up', description: { en: ['Activity: read given words in pinyin.'], vi: ['Hoạt động: đọc các từ pinyin cho sẵn.'], zh: ['活动：朗读给定的拼音单词。'] } }
            ]
          },
          {
            id: 103,
            title: { en: 'Lesson 3: Thank you!', vi: 'Bài học 3: Cảm ơn bạn!', zh: '第三课：谢谢你！' },
            aims: {
                en: [
                    'Get acquainted with Chinese characters (Hanzi).',
                    'Memorize basic vocabulary (meaning, pinyin, characters).',
                    'Be able to greet each other in Chinese.',
                ],
                vi: [
                    'Làm quen với chữ Hán.',
                    'Ghi nhớ từ vựng cơ bản (nghĩa, phiên âm, mặt chữ).',
                    'Có thể chào hỏi nhau bằng tiếng Trung.',
                ],
                zh: [
                    '熟悉汉字。',
                    '记住基本词汇（意思、拼音、汉字）。',
                    '能用中文互相打招呼。',
                ]
            },
            vocabulary: [
                { chinese: '你', pinyin: 'nǐ', vietnamese: 'bạn', english: 'you' },
                { chinese: '好', pinyin: 'hǎo', vietnamese: 'tốt, khỏe', english: 'good, well' },
                { chinese: '你们', pinyin: 'nǐmen', vietnamese: 'các bạn', english: 'you (plural)' },
                { chinese: '对不起', pinyin: 'duìbuqǐ', vietnamese: 'xin lỗi', english: 'sorry' },
                { chinese: '没关系', pinyin: 'méi guānxi', vietnamese: 'không sao', english: 'it\'s okay, no problem' },
                { chinese: '谢谢', pinyin: 'xièxie', vietnamese: 'cảm ơn', english: 'thank you' },
                { chinese: '不', pinyin: 'bù', vietnamese: 'không', english: 'no, not' },
                { chinese: '不客气', pinyin: 'bú kèqi', vietnamese: 'đừng khách sáo', english: 'you\'re welcome' },
                { chinese: '再见', pinyin: 'zàijiàn', vietnamese: 'tạm biệt', english: 'goodbye' },
            ],
            grammar: [
                { title: { en: 'Greeting and Saying Goodbye', vi: 'Chào hỏi và tạm biệt', zh: '问候与告别' }, explanation: { en: ['你好 (nǐ hǎo) is a common greeting.', '再见 (zàijiàn) is used for saying goodbye.'], vi: ['你好 (nǐ hǎo) là một lời chào thông dụng.', '再见 (zàijiàn) được dùng để tạm biệt.'], zh: ['你好 (nǐ hǎo) 是一个常用的问候语。', '再见 (zàijiàn) 用于告别。'] } },
                { title: { en: 'Responding to Thanks and Apologies', vi: 'Cách trả lời khi nhận được lời cảm ơn và xin lỗi', zh: '回应感谢和道歉' }, explanation: { en: ['Respond to 谢谢 (xièxie) with 不客气 (bú kèqi).', 'Respond to 对不起 (duìbuqǐ) with 没关系 (méi guānxi).'], vi: ['Đáp lại 谢谢 (xièxie) bằng 不客气 (bú kèqi).', 'Đáp lại 对不起 (duìbuqǐ) bằng 没关系 (méi guānxi).'], zh: ['用不客气 (bú kèqi) 回应谢谢 (xièxie)。', '用没关系 (méi guānxi) 回应对不起 (duìbuqǐ)。'] } },
            ],
            activities: [
                { type: 'Warm-up', description: { en: ['Listen to an audio of a word, one student writes the initial, another writes the tone.'], vi: ['Nghe audio đọc 1 từ, 1 bạn sẽ ghi thanh mẫu của từ đó, bạn còn lại ghi thanh điệu.'], zh: ['听一个词的录音，一个学生写声母，另一个学生写声调。'] } },
                { type: 'During', description: { en: ['Review pinyin.', 'New lesson: Vocabulary, Dialogue, Grammar.'], vi: ['Ôn tập pinyin.', 'Bài mới: Từ vựng, Hội thoại, Ngữ pháp.'], zh: ['复习拼音。', '新课：词汇、对话、语法。'] } },
                { type: 'Wrap-up', description: { en: ['Review new vocabulary with Quizlet.'], vi: ['Ôn lại từ mới qua app Quizlet.'], zh: ['用Quizlet复习新词汇。'] } },
            ],
          }
        ],
      },
      {
        id: 2,
        title: { en: 'Unit 2: What is your name?', vi: 'Bài 2: Bạn tên là gì?', zh: '第二课：你叫什么名字？' },
        lessons: [
          {
            id: 201,
            title: { en: 'Lesson 4: Asking for Names', vi: 'Bài học 4: Hỏi tên', zh: '第四课：询问姓名' },
            aims: {
              en: [
                "Be able to answer the question 你叫什么名字？ (What's your name?).",
                "Use the grammar structure with '是' and the question word '吗'.",
                'Memorize vocabulary from the lesson.',
                'Combine vocabulary and grammar for short conversations.'
              ],
              vi: [
                'Có thể trả lời được câu hỏi 你叫什么名字?',
                'Sử dụng được ngữ pháp câu có từ “是” và câu hỏi với từ “吗”.',
                'Ghi nhớ từ vựng của bài.',
                'Có thể kết hợp các từ vựng và ngữ pháp để giao tiếp một đoạn thoại ngắn.'
              ],
              zh: [
                '能回答问题“你叫什么名字？”。',
                '能使用带“是”的句子和带“吗”的疑问句。',
                '记住本课的词汇。',
                '能结合词汇和语法进行简短的对话。'
              ]
            },
            vocabulary: [
              { chinese: '叫', pinyin: 'jiào', vietnamese: 'gọi là', english: 'to be called' },
              { chinese: '什么', pinyin: 'shénme', vietnamese: 'cái gì', english: 'what' },
              { chinese: '名字', pinyin: 'míngzi', vietnamese: 'tên', english: 'name' },
              { chinese: '我', pinyin: 'wǒ', vietnamese: 'tôi', english: 'I, me' },
              { chinese: '是', pinyin: 'shì', vietnamese: 'là', english: 'to be' },
              { chinese: '老师', pinyin: 'lǎoshī', vietnamese: 'giáo viên', english: 'teacher' },
              { chinese: '学生', pinyin: 'xuésheng', vietnamese: 'học sinh', english: 'student' },
              { chinese: '吗', pinyin: 'ma', vietnamese: '(trợ từ nghi vấn)', english: '(question particle)' },
              { chinese: '人', pinyin: 'rén', vietnamese: 'người', english: 'person' },
              { chinese: '李月', pinyin: 'Lǐ Yuè', vietnamese: 'Lý Nguyệt (tên người)', english: 'Li Yue (a name)' },
              { chinese: '中国', pinyin: 'Zhōngguó', vietnamese: 'Trung Quốc', english: 'China' },
              { chinese: '美国', pinyin: 'Měiguó', vietnamese: 'Mỹ', english: 'America' },
            ],
            grammar: [
              { title: { en: "Asking names with 你叫什么名字？", vi: 'Hỏi tên với 你叫什么名字？', zh: '用“你叫什么名字？”询问姓名' }, explanation: { en: ["This is the standard way to ask for someone's name."], vi: ['Đây là cách tiêu chuẩn để hỏi tên của ai đó.'], zh: ['这是询问某人姓名的标准方式。'] } },
              { title: { en: "Sentences with '是'", vi: 'Câu có vị ngữ là động từ "是"', zh: '“是”字句' }, explanation: { en: ['Structure: S + 是/不是 + N.', 'Example: 我是老师。(Wǒ shì lǎoshī) - I am a teacher.'], vi: ['Cấu trúc: S + 是/不是 + N.', 'Ví dụ: 我是老师。(Wǒ shì lǎoshī) - Tôi là giáo viên.'], zh: ['结构：S + 是/不是 + N。', '例如：我是老师。(Wǒ shì lǎoshī)'] } },
              { title: { en: "Yes-no questions with '吗'", vi: 'Câu hỏi chính phản với "吗"', zh: '用“吗”的疑问句' }, explanation: { en: ['Structure: Statement + 吗？', 'Turns a statement into a yes-no question.'], vi: ['Cấu trúc: Câu trần thuật + 吗？', 'Biến một câu trần thuật thành câu hỏi có-không.'], zh: ['结构：陈述句 + 吗？', '将陈述句变为是非问句。'] } },
            ],
            activities: [
              { type: 'Warm-up', description: { en: ['Role-playing game: teacher says a phrase like 谢谢, student responds appropriately.'], vi: ['Game đối đáp: giáo viên hô một cụm từ như 谢谢, học sinh được chỉ định đáp lại cho đúng.'], zh: ['角色扮演游戏：老师说一个短语，如“谢谢”，学生做出适当的回应。'] } },
              { type: 'During', description: { en: ['Review vocabulary with Kahoot/Quizlet.', 'New lesson: Vocabulary, Dialogue, Grammar.'], vi: ['Ôn từ vựng với Kahoot/Quizlet.', 'Bài mới: Từ vựng, Hội thoại, Ngữ pháp.'], zh: ['用Kahoot/Quizlet复习词汇。', '新课：词汇、对话、语法。'] } },
              { type: 'Wrap-up', description: { en: ['Homework: Prepare 3 sentences to introduce yourself (name, nationality, student/teacher).'], vi: ['BTVN: chuẩn bị 3 câu để giới thiệu bản thân (tên gì, người nước nào, là học sinh hay giáo viên).'], zh: ['家庭作业：准备三句话介绍自己（姓名、国籍、是学生还是老师）。'] } },
            ]
          }
        ]
      },
      {
        id: 3,
        title: { en: 'Unit 3: He is my Chinese teacher', vi: 'Bài 3: Anh ấy là giáo viên tiếng Hán của tôi', zh: '第三课：他是我的汉语老师' },
        lessons: [
          {
            id: 301,
            title: { en: 'Lesson 5: Basic Strokes & Possession', vi: 'Bài học 5: Nét cơ bản & Sở hữu', zh: '第五课：基本笔画与所有格' },
            aims: {
              en: [
                'Learn basic strokes of Chinese characters.',
                'Memorize the stroke order of characters.',
                'Write vocabulary from previous lessons using Hanzi.',
                "Use the possessive particle '的'.",
                "Use question words '谁' and '哪'."
              ],
              vi: [
                'Làm quen với các nét cơ bản của chữ Hán.',
                'Ghi nhớ được thứ tự nét viết của chữ Hán.',
                'Viết được những từ vựng đã học bằng Hán tự.',
                'Sử dụng được trợ từ kết cấu "的".',
                'Sử dụng được đại từ nghi vấn “谁”và ”哪".'
              ],
              zh: [
                '学习汉字的基本笔画。',
                '记住汉字的笔顺。',
                '用汉字书写之前学过的词汇。',
                '使用结构助词“的”。',
                '使用疑问代词“谁”和“哪”。'
              ]
            },
            vocabulary: [
              { chinese: '他', pinyin: 'tā', vietnamese: 'anh ấy, ông ấy', english: 'he, him' },
              { chinese: '她', pinyin: 'tā', vietnamese: 'cô ấy, bà ấy', english: 'she, her' },
              { chinese: '谁', pinyin: 'shéi', vietnamese: 'ai', english: 'who' },
              { chinese: '的', pinyin: 'de', vietnamese: 'của (trợ từ kết cấu)', english: 'of (possessive particle)' },
              { chinese: '汉语', pinyin: 'Hànyǔ', vietnamese: 'tiếng Hán', english: 'Chinese language' },
              { chinese: '哪', pinyin: 'nǎ', vietnamese: 'nào', english: 'which' },
              { chinese: '国', pinyin: 'guó', vietnamese: 'nước, quốc gia', english: 'country' },
              { chinese: '呢', pinyin: 'ne', vietnamese: 'thì sao? (trợ từ nghi vấn)', english: 'what about? (question particle)' },
              { chinese: '同学', pinyin: 'tóngxué', vietnamese: 'bạn học', english: 'classmate' },
              { chinese: '朋友', pinyin: 'péngyou', vietnamese: 'bạn bè', english: 'friend' },
            ],
            grammar: [
              { title: { en: 'Basic Strokes & Stroke Order', vi: 'Nét cơ bản & Thứ tự nét viết', zh: '基本笔画与笔顺' }, explanation: { en: ['Introducing basic strokes and general rules for stroke order: left to right, top to bottom, horizontal before vertical.'], vi: ['Giới thiệu các nét cơ bản và quy tắc chung về thứ tự nét viết: trái trước phải sau, trên trước dưới sau, ngang trước sổ sau.'], zh: ['介绍基本笔画和笔顺的一般规则：从左到右，从上到下，先横后竖。'] } },
              { title: { en: "Possessive Particle '的'", vi: 'Trợ từ kết cấu "的"', zh: '结构助词“的”' }, explanation: { en: ["Used to show possession. Noun/Pronoun + 的 + Noun. Example: 我的老师 (wǒ de lǎoshī) - my teacher."], vi: ["Dùng để biểu thị sự sở hữu. Danh từ/Đại từ + 的 + Danh từ. Ví dụ: 我的老师 (wǒ de lǎoshī) - giáo viên của tôi."], zh: ["用于表示所有关系。名词/代词 + 的 + 名词。例如：我的老师 (wǒ de lǎoshī)。"] } },
              { title: { en: "Question words '谁' (who) and '哪' (which)", vi: 'Đại từ nghi vấn "谁" (ai) và "哪" (nào)', zh: '疑问代词“谁”和“哪”' }, explanation: { en: ["Used to ask questions. Example: 他是谁？(Tā shì shéi?) - Who is he?"], vi: ["Dùng để hỏi. Ví dụ: 他是谁？(Tā shì shéi?) - Anh ấy là ai?"], zh: ["用于提问。例如：他是谁？(Tā shì shéi?)"] } },
              { title: { en: "The interrogative particle '呢'", vi: 'Trợ từ nghi vấn "呢"', zh: '疑问助词“呢”' }, explanation: { en: ["Used to ask 'what about...?'. Example: 我是中国人，你呢？(Wǒ shì Zhōngguó rén, nǐ ne?) - I'm Chinese, what about you?"], vi: ["Dùng để hỏi 'còn...thì sao?'. Ví dụ: 我是中国人，你呢？(Wǒ shì Zhōngguó rén, nǐ ne?) - Tôi là người Trung Quốc, còn bạn thì sao?"], zh: ["用于询问“……呢？”。例如：我是中国人，你呢？(Wǒ shì Zhōngguó rén, nǐ ne?)"] } },
            ],
            activities: [
              { type: 'Warm-up', description: { en: ['Watch a video on the formation of Chinese characters.'], vi: ['Xem video sự hình thành của chữ Hán.'], zh: ['观看关于汉字形成的视频。'] } },
              { type: 'During', description: { en: ['Review vocab.', 'New lesson: Chinese character strokes, stroke order, grammar.', 'Practice writing characters.'], vi: ['Ôn tập từ vựng.', 'Bài mới: Các nét của chữ Hán, thứ tự nét viết, ngữ pháp.', 'Luyện tập viết chữ.'], zh: ['复习词汇。', '新课：汉字笔画、笔顺、语法。', '练习写汉字。'] } },
              { type: 'Wrap-up', description: { en: ['Homework: Introduce a person (who are they, what is their name, what is their nationality).'], vi: ['BTVN: chuẩn bị 3 câu để giới thiệu về 1 người (họ là ai của bạn, tên gì, người nước nào).'], zh: ['家庭作业：介绍一个人（他们是谁，叫什么名字，是哪国人）。'] } },
            ]
          }
        ]
      },
      {
        id: 4,
        title: { en: 'Unit 4: His daughter is 20 this year', vi: 'Bài 4: Con gái cô ấy năm nay 20 tuổi', zh: '第四课：她女儿今年二十岁' },
        lessons: [
          {
            id: 401,
            title: { en: 'Lesson 6: Numbers and Age', vi: 'Bài học 6: Số đếm và Tuổi tác', zh: '第六课：数字和年龄' },
            aims: {
              en: [
                'Learn numbers 1-99.',
                'Ask for age using "多大" and "几岁".',
                'Answer questions about age.',
                'Use "了" to indicate change.',
                'Ask about the number of family members.'
              ],
              vi: [
                'Ghi nhớ được số từ 1-99.',
                'Biết cách sử dụng “多大”và “几岁” để hỏi tuổi.',
                'Biết cách trả lời câu hỏi về tuổi tác.',
                'Biết cách dùng ”了“ để diễn tả sự thay đổi.',
                'Trả lời được câu hỏi 你家有几口人?'
              ],
              zh: [
                '学习数字1-99。',
                '用“多大”和“几岁”询问年龄。',
                '回答关于年龄的问题。',
                '用“了”表示变化。',
                '能回答问题“你家有几口人？”'
              ]
            },
            vocabulary: [
              { chinese: '家', pinyin: 'jiā', vietnamese: 'nhà, gia đình', english: 'family, home' },
              { chinese: '有', pinyin: 'yǒu', vietnamese: 'có', english: 'to have' },
              { chinese: '口', pinyin: 'kǒu', vietnamese: 'miệng (lượng từ cho người trong gia đình)', english: 'mouth (measure word for family members)' },
              { chinese: '女儿', pinyin: 'nǚ\'ér', vietnamese: 'con gái', english: 'daughter' },
              { chinese: '几', pinyin: 'jǐ', vietnamese: 'mấy (hỏi số lượng < 10)', english: 'how many (for numbers under 10)' },
              { chinese: '岁', pinyin: 'suì', vietnamese: 'tuổi', english: 'years old' },
              { chinese: '了', pinyin: 'le', vietnamese: 'rồi (trợ từ)', english: '(modal particle for change of state)' },
              { chinese: '今年', pinyin: 'jīnnián', vietnamese: 'năm nay', english: 'this year' },
              { chinese: '多', pinyin: 'duō', vietnamese: 'nhiều, bao nhiêu', english: 'many, how' },
              { chinese: '大', pinyin: 'dà', vietnamese: 'lớn', english: 'big, old' },
            ],
            grammar: [
              { title: { en: 'Numbers 1-100', vi: 'Số đếm từ 1-100', zh: '数字1-100' }, explanation: { en: ['Learn numbers 1-10 (一 to 十) and how to form larger numbers like 二十 (20), 二十一 (21).'], vi: ['Học các số từ 1-10 (一 đến 十) và cách tạo các số lớn hơn như 二十 (20), 二十一 (21).'], zh: ['学习数字1-10（一到十）以及如何构成更大的数字，如二十（20）、二十一（21）。'] } },
              { title: { en: 'Asking about Age', vi: 'Hỏi tuổi', zh: '询问年龄' }, explanation: { en: ['Use 几岁 (jǐ suì) for young children (<10).', 'Use 多大 (duō dà) for adults or general age questions.'], vi: ['Dùng 几岁 (jǐ suì) cho trẻ nhỏ (<10 tuổi).', 'Dùng 多大 (duō dà) cho người lớn hoặc hỏi tuổi nói chung.'], zh: ['用“几岁”(jǐ suì)询问小孩（<10岁）的年龄。', '用“多大”(duō dà)询问成年人或一般年龄问题。'] } },
              { title: { en: 'The Particle "了" (le)', vi: 'Trợ từ "了" (le)', zh: '助词“了”' }, explanation: { en: ['Indicates a change of state or a completed action. Example: 他五岁了 (Tā wǔ suì le) - He is 5 years old now.'], vi: ['Biểu thị sự thay đổi trạng thái hoặc một hành động đã hoàn thành. Ví dụ: 他五岁了 (Tā wǔ suì le) - Anh ấy đã 5 tuổi rồi.'], zh: ['表示状态的变化或动作的完成。例如：他五岁了 (Tā wǔ suì le)。'] } },
              { title: { en: 'Asking about family members with "几"', vi: 'Hỏi về thành viên gia đình với "几"', zh: '用“几”询问家庭成员' }, explanation: { en: ['Question: 你家有几口人？ (Nǐ jiā yǒu jǐ kǒu rén?) - How many people are in your family?'], vi: ['Câu hỏi: 你家有几口人？ (Nǐ jiā yǒu jǐ kǒu rén?) - Nhà bạn có mấy người?'], zh: ['问题：你家有几口人？ (Nǐ jiā yǒu jǐ kǒu rén?)'] } },
            ],
            activities: [
              { type: 'Warm-up', description: { en: ['Listen to a number song.'], vi: ['Nghe bài hát đếm số.'], zh: ['听数字歌曲。'] } },
              { type: 'During', description: { en: ['Review with Kahoot/Quizlet.', 'New lesson: Numbers, Vocabulary, Grammar.', 'Practice dialogues about family members and age.'], vi: ['Ôn tập với Kahoot/Quizlet.', 'Bài mới: Số đếm, Từ vựng, Ngữ pháp.', 'Luyện tập hội thoại về thành viên gia đình và tuổi tác.'], zh: ['用Kahoot/Quizlet复习。', '新课：数字、词汇、语法。', '练习关于家庭成员和年龄的对话。'] } },
              { type: 'Wrap-up', description: { en: ['Review vocabulary and concepts learned.'], vi: ['Ôn lại các từ vựng và bài học đã học hôm nay.'], zh: ['复习今天所学的词汇和概念。'] } },
            ]
          }
        ]
      },
      {
        id: 5,
        title: { en: 'Unit 5: I can speak Chinese', vi: 'Bài 5: Tôi biết nói tiếng Hán', zh: '第五课：我会说汉语' },
        lessons: [
            {
                id: 501,
                title: { en: 'Lesson 7: Abilities and Descriptions', vi: 'Bài học 7: Năng lực và Miêu tả', zh: '第七课：能力与描述' },
                aims: {
                    en: [
                        'Learn to use the modal verb "会" (huì).',
                        'Learn to use adjectives as predicates.',
                        'Learn to use the question word "怎么" (zěnme).',
                        'Memorize the vocabulary of the lesson.'
                    ],
                    vi: [
                        'Biết cách sử dụng động từ năng nguyện “会”.',
                        'Biết cách dùng tính từ để miêu tả.',
                        'Biết cách sử dụng đại từ nghi vấn “怎么”.',
                        'Ghi nhớ từ vựng của bài.'
                    ],
                    zh: [
                        '学习使用情态动词“会”。',
                        '学习使用形容词作谓语。',
                        '学习使用疑问代词“怎么”。',
                        '记住本课的词汇。'
                    ]
                },
                vocabulary: [
                    { chinese: '会', pinyin: 'huì', vietnamese: 'biết (qua học tập)', english: 'can, to be able to' },
                    { chinese: '说', pinyin: 'shuō', vietnamese: 'nói', english: 'to speak, to say' },
                    { chinese: '妈妈', pinyin: 'māma', vietnamese: 'mẹ', english: 'mother' },
                    { chinese: '菜', pinyin: 'cài', vietnamese: 'món ăn', english: 'dish, cuisine' },
                    { chinese: '很', pinyin: 'hěn', vietnamese: 'rất', english: 'very' },
                    { chinese: '好吃', pinyin: 'hǎochī', vietnamese: 'ngon', english: 'delicious' },
                    { chinese: '做', pinyin: 'zuò', vietnamese: 'làm, nấu', english: 'to do, to make' },
                    { chinese: '写', pinyin: 'xiě', vietnamese: 'viết', english: 'to write' },
                    { chinese: '汉字', pinyin: 'Hànzì', vietnamese: 'chữ Hán', english: 'Chinese character' },
                    { chinese: '字', pinyin: 'zì', vietnamese: 'chữ', english: 'character, word' },
                    { chinese: '怎么', pinyin: 'zěnme', vietnamese: 'thế nào, làm sao', english: 'how' },
                    { chinese: '读', pinyin: 'dú', vietnamese: 'đọc', english: 'to read' },
                ],
                grammar: [
                    { title: { en: 'Modal Verb "会" (huì)', vi: 'Động từ năng nguyện "会"', zh: '情态动词“会”' }, explanation: { en: ['"会" indicates a learned skill. Structure: S + 会 + V (+ O). Example: 我会说汉语。(Wǒ huì shuō Hànyǔ) - I can speak Chinese.'], vi: ['"会" biểu thị một kỹ năng có được qua học tập. Cấu trúc: S + 会 + V (+ O). Ví dụ: 我会说汉语。(Wǒ huì shuō Hànyǔ) - Tôi biết nói tiếng Hán.'], zh: ['“会”表示通过学习获得的技能。结构：S + 会 + V (+ O)。例如：我会说汉语。(Wǒ huì shuō Hànyǔ)。'] } },
                    { title: { en: 'Adjectival Predicate Sentences', vi: 'Câu có vị ngữ là tính từ', zh: '形容词谓语句' }, explanation: { en: ['An adjective can directly function as a predicate, often preceded by an adverb like "很". Structure: S + Adv. + Adj. Example: 中国菜很好吃。(Zhōngguó cài hěn hǎochī) - Chinese food is delicious.'], vi: ['Tính từ có thể trực tiếp làm vị ngữ, thường có phó từ như "很" đứng trước. Cấu trúc: S + Phó từ + Tính từ. Ví dụ: 中国菜很好吃。(Zhōngguó cài hěn hǎochī) - Món ăn Trung Quốc rất ngon.'], zh: ['形容词可以直接作谓语，前面通常有副词如“很”。结构：S + 副词 + 形容词。例如：中国菜很好吃。(Zhōngguó cài hěn hǎochī)。'] } },
                    { title: { en: 'Question Word "怎么" (zěnme)', vi: 'Đại từ nghi vấn "怎么"', zh: '疑问代词“怎么”' }, explanation: { en: ['"怎么" asks about the manner or method of an action. Example: 这个汉字怎么读？(Zhège Hànzì zěnme dú?) - How do you read this Chinese character?'], vi: ['"怎么" dùng để hỏi về cách thức của một hành động. Ví dụ: 这个汉字怎么读？(Zhège Hànzì zěnme dú?) - Chữ Hán này đọc như thế nào?'], zh: ['“怎么”用来询问动作的方式或方法。例如：这个汉字怎么读？(Zhège Hànzì zěnme dú?)。'] } }
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ['Game "I say, you choose" to review numbers/money.'], vi: ['Game "tôi nói bạn chọn", đọc bất kỳ 1 số tiền trên màn hình để học sinh chọn số tiền đúng.'], zh: ['游戏“我说你选”，复习数字/钱数。'] } },
                    { type: 'During', description: { en: ['Review previous lessons.', 'New lesson: Vocabulary, Dialogue, Grammar.'], vi: ['Ôn tập bài cũ.', 'Bài mới: Từ vựng, Hội thoại, Ngữ pháp.'], zh: ['复习旧课。', '新课：词汇、对话、语法。'] } },
                    { type: 'Wrap-up', description: { en: ['Practice exercises.', 'Homework: Translate and write sentences in Hanzi.'], vi: ['Luyện tập: làm bài tập.', 'BTVN: dịch và viết Hán tự những câu cho sẵn.'], zh: ['练习。', '家庭作业：翻译并用汉字书写句子。'] } }
                ]
            }
        ]
      },
      {
        id: 6,
        title: { en: 'Unit 6: What\'s the date today?', vi: 'Bài 6: Hôm nay ngày mấy?', zh: '第六课：今天几号？' },
        lessons: [
            {
                id: 601,
                title: { en: 'Lesson 8: Dates and Actions', vi: 'Bài học 8: Ngày tháng và Hành động', zh: '第八课：日期与动作' },
                aims: {
                    en: [
                        'Learn to express the date (day, month, day of the week) in Chinese.',
                        'Learn to use sentences with a nominal predicate.',
                        'Learn the serial verb construction with "去".',
                        'Memorize the vocabulary of the lesson.'
                    ],
                    vi: [
                        'Biết cách diễn tả thứ, ngày, tháng bằng tiếng Trung.',
                        'Biết cách sử dụng câu có vị ngữ là danh từ.',
                        'Biết cách sử dụng ngữ pháp liên động từ "去".',
                        'Ghi nhớ từ vựng của bài.'
                    ],
                    zh: [
                        '学习用中文表达日期（日、月、星期）。',
                        '学习使用名词谓语句。',
                        '学习使用连动结构“去”。',
                        '记住本课的词汇。'
                    ]
                },
                vocabulary: [
                    { chinese: '请问', pinyin: 'qǐngwèn', vietnamese: 'xin hỏi', english: 'excuse me, may I ask' },
                    { chinese: '今天', pinyin: 'jīntiān', vietnamese: 'hôm nay', english: 'today' },
                    { chinese: '号', pinyin: 'hào', vietnamese: 'ngày (nói)', english: 'date, number (spoken)' },
                    { chinese: '月', pinyin: 'yuè', vietnamese: 'tháng', english: 'month' },
                    { chinese: '星期', pinyin: 'xīngqī', vietnamese: 'tuần, thứ', english: 'week, day of the week' },
                    { chinese: '昨天', pinyin: 'zuótiān', vietnamese: 'hôm qua', english: 'yesterday' },
                    { chinese: '明天', pinyin: 'míngtiān', vietnamese: 'ngày mai', english: 'tomorrow' },
                    { chinese: '去', pinyin: 'qù', vietnamese: 'đi', english: 'to go' },
                    { chinese: '学校', pinyin: 'xuéxiào', vietnamese: 'trường học', english: 'school' },
                    { chinese: '看', pinyin: 'kàn', vietnamese: 'nhìn, xem, đọc', english: 'to see, to watch, to read' },
                    { chinese: '书', pinyin: 'shū', vietnamese: 'sách', english: 'book' },
                ],
                grammar: [
                    { title: { en: 'Expressing Dates', vi: 'Cách diễn tả thứ, ngày, tháng', zh: '日期表达法' }, explanation: { en: ['The order is Year, Month, Date, Day of the week. Example: 今天是九月一号，星期三。(Jīntiān shì jiǔ yuè yī hào, xīngqīsān.)'], vi: ['Thứ tự là Năm, Tháng, Ngày, Thứ. Ví dụ: 今天是九月一号，星期三。(Jīntiān shì jiǔ yuè yī hào, xīngqīsān.)'], zh: ['顺序是年、月、日、星期。例如：今天是九月一号，星期三。(Jīntiān shì jiǔ yuè yī hào, xīngqīsān.)'] } },
                    { title: { en: 'Nominal Predicate Sentences', vi: 'Câu có vị ngữ là danh từ', zh: '名词谓语句' }, explanation: { en: ['A noun phrase can directly serve as the predicate, usually indicating time, date, age, etc. Example: 今天星期四。(Jīntiān xīngqīsì) - Today is Thursday.'], vi: ['Một cụm danh từ có thể trực tiếp làm vị ngữ, thường chỉ thời gian, ngày tháng, tuổi tác, v.v. Ví dụ: 今天星期四。(Jīntiān xīngqīsì) - Hôm nay là thứ Năm.'], zh: ['名词短语可以直接作谓语，通常表示时间、日期、年龄等。例如：今天星期四。(Jīntiān xīngqīsì)。'] } },
                    { title: { en: 'Serial Verb Construction with "去"', vi: 'Câu liên động với "去"', zh: '连动句（使用“去”）' }, explanation: { en: ['Indicates going to a place to do something. Structure: S + 去 + Place + V + O. Example: 我去学校看书。(Wǒ qù xuéxiào kànshū) - I go to school to read.'], vi: ['Chỉ việc đi đến một nơi để làm gì đó. Cấu trúc: S + 去 + Nơi chốn + V + O. Ví dụ: 我去学校看书。(Wǒ qù xuéxiào kànshū) - Tôi đến trường đọc sách.'], zh: ['表示去一个地方做某事。结构：S + 去 + 地点 + V + O。例如：我去学校看书。(Wǒ qù xuéxiào kànshū)。'] } }
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ['Check homework.'], vi: ['Kiểm tra bài tập về nhà.'], zh: ['检查家庭作业。'] } },
                    { type: 'During', description: { en: ['Review previous lessons.', 'New lesson: Vocabulary, Dialogue, Grammar.'], vi: ['Ôn tập bài cũ.', 'Bài mới: Từ vựng, Hội thoại, Ngữ pháp.'], zh: ['复习旧课。', '新课：词汇、对话、语法。'] } },
                    { type: 'Wrap-up', description: { en: ['Practice answering questions about dates.', 'Homework: Collect the names and birthdays of 3 people.'], vi: ['Thực hành trả lời các câu hỏi về ngày tháng.', 'BTVN: thu thập thông tin của 3 người bất kỳ: tên, ngày sinh nhật.'], zh: ['练习回答关于日期的问题。', '家庭作业：收集3个人的姓名和生日。'] } }
                ]
            }
        ]
      },
      {
        id: 7,
        title: { en: 'Unit 7: I\'d like some tea', vi: 'Bài 7: Tôi muốn uống trà', zh: '第七课：我想喝茶' },
        lessons: [
            {
                id: 701,
                title: { en: 'Lesson 9: Ordering and Buying', vi: 'Bài học 9: Gọi món và Mua sắm', zh: '第九课：点餐与购物' },
                aims: {
                    en: [
                        'Learn to use the modal verb "想" (xiǎng).',
                        'Learn to ask about price using "多少" (duōshao).',
                        'Learn to express amounts of money.',
                        'Learn the measure words "个" and "本".'
                    ],
                    vi: [
                        'Biết cách sử dụng động từ năng nguyện “想”.',
                        'Biết cách sử dụng câu hỏi có đại từ nghi vấn “多少”.',
                        'Biết cách diễn đạt số tiền.',
                        'Ghi nhớ lượng từ "个" và "本".'
                    ],
                    zh: [
                        '学习使用情态动词“想”。',
                        '学习使用疑问代词“多少”提问价格。',
                        '学习表达金额。',
                        '记住量词“个”和“本”。'
                    ]
                },
                vocabulary: [
                    { chinese: '想', pinyin: 'xiǎng', vietnamese: 'muốn, nghĩ', english: 'to want, to think' },
                    { chinese: '喝', pinyin: 'hē', vietnamese: 'uống', english: 'to drink' },
                    { chinese: '茶', pinyin: 'chá', vietnamese: 'trà', english: 'tea' },
                    { chinese: '吃', pinyin: 'chī', vietnamese: 'ăn', english: 'to eat' },
                    { chinese: '米饭', pinyin: 'mǐfàn', vietnamese: 'cơm', english: 'cooked rice' },
                    { chinese: '下午', pinyin: 'xiàwǔ', vietnamese: 'buổi chiều', english: 'afternoon' },
                    { chinese: '商店', pinyin: 'shāngdiàn', vietnamese: 'cửa hàng', english: 'shop, store' },
                    { chinese: '买', pinyin: 'mǎi', vietnamese: 'mua', english: 'to buy' },
                    { chinese: '个', pinyin: 'gè', vietnamese: '(lượng từ chung)', english: '(a common measure word)' },
                    { chinese: '杯子', pinyin: 'bēizi', vietnamese: 'cái cốc, cái ly', english: 'cup, glass' },
                    { chinese: '这', pinyin: 'zhè', vietnamese: 'này, đây', english: 'this' },
                    { chinese: '多少', pinyin: 'duōshao', vietnamese: 'bao nhiêu', english: 'how much, how many' },
                    { chinese: '钱', pinyin: 'qián', vietnamese: 'tiền', english: 'money' },
                    { chinese: '块', pinyin: 'kuài', vietnamese: 'đồng (đơn vị tiền tệ)', english: 'kuai (a unit of money)' },
                    { chinese: '那', pinyin: 'nà', vietnamese: 'kia, đó', english: 'that' },
                ],
                grammar: [
                    { title: { en: 'Modal Verb "想" (xiǎng)', vi: 'Động từ năng nguyện "想"', zh: '情态动词“想”' }, explanation: { en: ['"想" expresses a desire or wish. Structure: S + 想 + V (+ O). Example: 我想喝茶。(Wǒ xiǎng hē chá) - I want to drink tea.'], vi: ['"想" biểu thị mong muốn. Cấu trúc: S + 想 + V (+ O). Ví dụ: 我想喝茶。(Wǒ xiǎng hē chá) - Tôi muốn uống trà.'], zh: ['“想”表示愿望或希望。结构：S + 想 + V (+ O)。例如：我想喝茶。(Wǒ xiǎng hē chá)。'] } },
                    { title: { en: 'Question Word "多少" (duōshao)', vi: 'Đại từ nghi vấn "多少"', zh: '疑问代词“多少”' }, explanation: { en: ['"多少" asks about quantity or price (for numbers > 10). Example: 这个杯子多少钱？(Zhège bēizi duōshao qián?) - How much is this cup?'], vi: ['"多少" dùng để hỏi về số lượng hoặc giá cả (cho số > 10). Ví dụ: 这个杯子多少钱？(Zhège bēizi duōshao qián?) - Cái cốc này bao nhiêu tiền?'], zh: ['“多少”用来询问数量或价格（用于大于10的数字）。例如：这个杯子多少钱？(Zhège bēizi duōshao qián?)。'] } },
                    { title: { en: 'Expressing Money', vi: 'Cách diễn đạt số tiền', zh: '金额表达法' }, explanation: { en: ['The basic unit is "块" (kuài). Example: 三块钱 (sān kuài qián) - 3 yuan.'], vi: ['Đơn vị cơ bản là "块" (kuài). Ví dụ: 三块钱 (sān kuài qián) - 3 đồng.'], zh: ['基本单位是“块”(kuài)。例如：三块钱 (sān kuài qián)。'] } }
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ['Listen to a song about measure words.'], vi: ['Nghe bài hát về lượng từ.'], zh: ['听关于量词的歌曲。'] } },
                    { type: 'During', description: { en: ['Review previous lessons.', 'New lesson: Vocabulary, Dialogue, Grammar.'], vi: ['Ôn tập bài cũ.', 'Bài mới: Từ vựng, Hội thoại, Ngữ pháp.'], zh: ['复习旧课。', '新课：词汇、对话、语法。'] } },
                    { type: 'Wrap-up', description: { en: ['Role-play dialogues from the lesson.', 'Practice answering questions.'], vi: ['Đóng vai các nhân vật để đọc đoạn thoại.', 'Luyện tập trả lời các câu hỏi.'], zh: ['角色扮演课文中的对话。', '练习回答问题。'] } }
                ]
            }
        ]
      },
      {
        id: 8,
        title: { en: 'Unit 8: Where does your son work?', vi: 'Bài 8: Con trai bạn làm việc ở đâu?', zh: '第八课：你儿子在哪儿工作？' },
        lessons: [
            {
                id: 801,
                title: { en: 'Lesson 10: Locations and Occupations', vi: 'Bài học 10: Địa điểm và Nghề nghiệp', zh: '第十课：地点与职业' },
                aims: {
                    en: [
                        'Distinguish between the verb and preposition "在" (zài).',
                        'Ask questions with the question word "哪儿" (nǎr).',
                        'Use the particle "呢" (ne) to form follow-up questions.',
                        'Memorize the vocabulary of the lesson.'
                    ],
                    vi: [
                        'Phân biệt được động từ và giới từ của “在”.',
                        'Biết cách đặt câu hỏi có đại từ nghi vấn ”哪儿“.',
                        'Biết cách sử dụng trợ từ nghi vấn ”呢“.',
                        'Ghi nhớ từ vựng của bài.'
                    ],
                    zh: [
                        '区分动词和介词“在”。',
                        '学习使用疑问代词“哪儿”提问。',
                        '使用助词“呢”构成追问句。',
                        '记住本课的词汇。'
                    ]
                },
                vocabulary: [
                    { chinese: '小', pinyin: 'xiǎo', vietnamese: 'nhỏ, bé', english: 'small, little' },
                    { chinese: '猫', pinyin: 'māo', vietnamese: 'con mèo', english: 'cat' },
                    { chinese: '在', pinyin: 'zài', vietnamese: 'ở, tại', english: 'to be at, in, on' },
                    { chinese: '那儿', pinyin: 'nàr', vietnamese: 'chỗ đó, đằng kia', english: 'there' },
                    { chinese: '狗', pinyin: 'gǒu', vietnamese: 'con chó', english: 'dog' },
                    { chinese: '椅子', pinyin: 'yǐzi', vietnamese: 'cái ghế', english: 'chair' },
                    { chinese: '下面', pinyin: 'xiàmiàn', vietnamese: 'bên dưới', english: 'under, below' },
                    { chinese: '哪儿', pinyin: 'nǎr', vietnamese: 'ở đâu', english: 'where' },
                    { chinese: '工作', pinyin: 'gōngzuò', vietnamese: 'công việc, làm việc', english: 'work, to work' },
                    { chinese: '儿子', pinyin: 'érzi', vietnamese: 'con trai', english: 'son' },
                    { chinese: '医院', pinyin: 'yīyuàn', vietnamese: 'bệnh viện', english: 'hospital' },
                    { chinese: '医生', pinyin: 'yīshēng', vietnamese: 'bác sĩ', english: 'doctor' },
                    { chinese: '爸爸', pinyin: 'bàba', vietnamese: 'bố', english: 'father, dad' },
                ],
                grammar: [
                    { title: { en: 'Verb "在" (zài)', vi: 'Động từ "在"', zh: '动词“在”' }, explanation: { en: ['Indicates location. Structure: S + 在 + Location. Example: 我在家。(Wǒ zài jiā) - I am at home.'], vi: ['Chỉ vị trí. Cấu trúc: S + 在 + Nơi chốn. Ví dụ: 我在家。(Wǒ zài jiā) - Tôi ở nhà.'], zh: ['表示位置。结构：S + 在 + 地点。例如：我在家。(Wǒ zài jiā)。'] } },
                    { title: { en: 'Preposition "在" (zài)', vi: 'Giới từ "在"', zh: '介词“在”' }, explanation: { en: ['Indicates the location where an action takes place. Structure: S + 在 + Location + Verb. Example: 我在家吃饭。(Wǒ zài jiā chīfàn) - I eat at home.'], vi: ['Chỉ nơi chốn diễn ra hành động. Cấu trúc: S + 在 + Nơi chốn + Động từ. Ví dụ: 我在家吃饭。(Wǒ zài jiā chīfàn) - Tôi ăn cơm ở nhà.'], zh: ['表示动作发生的地点。结构：S + 在 + 地点 + 动词。例如：我在家吃饭。(Wǒ zài jiā chīfàn)。'] } },
                    { title: { en: 'Question Word "哪儿" (nǎr)', vi: 'Đại từ nghi vấn "哪儿"', zh: '疑问代词“哪儿”' }, explanation: { en: ['"哪儿" asks about location. Example: 你在哪儿？(Nǐ zài nǎr?) - Where are you?'], vi: ['"哪儿" dùng để hỏi về địa điểm. Ví dụ: 你在哪儿？(Nǐ zài nǎr?) - Bạn ở đâu?'], zh: ['“哪儿”用来询问地点。例如：你在哪儿？(Nǐ zài nǎr?)。'] } }
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ['Review "在" with a game.'], vi: ['Chơi game để ôn tập từ 在.'], zh: ['通过游戏复习“在”。'] } },
                    { type: 'During', description: { en: ['Review previous lessons.', 'New lesson: Vocabulary, Dialogue, Grammar.'], vi: ['Ôn tập bài cũ.', 'Bài mới: Từ vựng, Hội thoại, Ngữ pháp.'], zh: ['复习旧课。', '新课：词汇、对话、语法。'] } },
                    { type: 'Wrap-up', description: { en: ['Practice dialogues and answer questions.', 'Homework: Translate sentences.'], vi: ['Luyện tập hội thoại và trả lời câu hỏi.', 'BTVN: dịch các câu cho sẵn.'], zh: ['练习对话和回答问题。', '家庭作业：翻译句子。'] } }
                ]
            }
        ]
      },
      {
        id: 9,
        title: { en: 'Unit 9: Can I sit here?', vi: 'Bài 9: Tôi có thể ngồi đây không?', zh: '第九课：我能坐这儿吗？' },
        lessons: [
            {
                id: 901,
                title: { en: 'Lesson 11: Existence and Permission', vi: 'Bài học 11: Tồn tại và Sự cho phép', zh: '第十一课：存在与许可' },
                aims: {
                    en: [
                        'Learn to use "有" to express existence.',
                        'Learn to use the conjunction "和".',
                        'Learn to use the modal verb "能".',
                        'Learn to use the imperative sentence with "请".'
                    ],
                    vi: [
                        'Biết cách sử dụng câu có từ “有” để diễn tả sự tồn tại.',
                        'Biết cách đặt câu với liên từ “和”.',
                        'Biết cách sử dụng động từ năng nguyện "能".',
                        'Sử dụng được ngữ pháp câu cầu khiến với "请".'
                    ],
                    zh: [
                        '学习使用“有”字句表达存在。',
                        '学习使用连词“和”。',
                        '学习使用情态动词“能”。',
                        '能使用带“请”的祈使句。'
                    ]
                },
                vocabulary: [
                    { chinese: '桌子', pinyin: 'zhuōzi', vietnamese: 'cái bàn', english: 'table, desk' },
                    { chinese: '上', pinyin: 'shàng', vietnamese: 'trên', english: 'on, up, above' },
                    { chinese: '电脑', pinyin: 'diànnǎo', vietnamese: 'máy tính', english: 'computer' },
                    { chinese: '和', pinyin: 'hé', vietnamese: 'và', english: 'and' },
                    { chinese: '本', pinyin: 'běn', vietnamese: 'quyển (lượng từ)', english: '(measure word for books)' },
                    { chinese: '里', pinyin: 'lǐ', vietnamese: 'trong', english: 'in, inside' },
                    { chinese: '前面', pinyin: 'qiánmiàn', vietnamese: 'phía trước', english: 'front' },
                    { chinese: '后面', pinyin: 'hòumiàn', vietnamese: 'phía sau', english: 'back, behind' },
                    { chinese: '这儿', pinyin: 'zhèr', vietnamese: 'chỗ này, đây', english: 'here' },
                    { chinese: '没有', pinyin: 'méiyǒu', vietnamese: 'không có', english: 'to not have, there isn\'t' },
                    { chinese: '能', pinyin: 'néng', vietnamese: 'có thể', english: 'can, to be able to' },
                    { chinese: '坐', pinyin: 'zuò', vietnamese: 'ngồi', english: 'to sit' },
                ],
                grammar: [
                    { title: { en: 'The "有" sentence for existence', vi: 'Câu "有" diễn tả sự tồn tại', zh: '“有”字句（表存在）' }, explanation: { en: ['Indicates that something exists somewhere. Structure: Location + 有 + Noun. Example: 桌子上有一本书。(Zhuōzi shàng yǒu yì běn shū) - There is a book on the table.'], vi: ['Chỉ sự tồn tại của một vật ở đâu đó. Cấu trúc: Nơi chốn + 有 + Danh từ. Ví dụ: 桌子上有一本书。(Zhuōzi shàng yǒu yì běn shū) - Trên bàn có một quyển sách.'], zh: ['表示某地存在某物。结构：地点 + 有 + 名词。例如：桌子上有一本书。(Zhuōzi shàng yǒu yì běn shū)。'] } },
                    { title: { en: 'Conjunction "和" (hé)', vi: 'Liên từ "和"', zh: '连词“和”' }, explanation: { en: ['"和" connects two nouns or noun phrases. Example: 桌子上有电脑和书。(Zhuōzi shàng yǒu diànnǎo hé shū) - There is a computer and a book on the table.'], vi: ['"和" dùng để nối hai danh từ hoặc cụm danh từ. Ví dụ: 桌子上有电脑和书。(Zhuōzi shàng yǒu diànnǎo hé shū) - Trên bàn có máy tính và sách.'], zh: ['“和”用于连接两个名词或名词短语。例如：桌子上有电脑和书。(Zhuōzi shàng yǒu diànnǎo hé shū)。'] } },
                    { title: { en: 'Modal Verb "能" (néng)', vi: 'Động từ năng nguyện "能"', zh: '情态动词“能”' }, explanation: { en: ['"能" indicates permission or ability. Example: 我能坐这儿吗？(Wǒ néng zuò zhèr ma?) - Can I sit here?'], vi: ['"能" biểu thị sự cho phép hoặc khả năng. Ví dụ: 我能坐这儿吗？(Wǒ néng zuò zhèr ma?) - Tôi có thể ngồi đây không?'], zh: ['“能”表示许可或能力。例如：我能坐这儿吗？(Wǒ néng zuò zhèr ma?)。'] } }
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ['Game to review occupations and places.'], vi: ['Chơi game ôn tập nghề nghiệp và địa điểm.'], zh: ['通过游戏复习职业和地点。'] } },
                    { type: 'During', description: { en: ['Review previous lessons.', 'New lesson: Vocabulary, Dialogue, Grammar.'], vi: ['Ôn tập bài cũ.', 'Bài mới: Từ vựng, Hội thoại, Ngữ pháp.'], zh: ['复习旧课。', '新课：词汇、对话、语法。'] } },
                    { type: 'Wrap-up', description: { en: ['Answer questions and do exercises.', 'Homework from the workbook.'], vi: ['Trả lời câu hỏi và làm bài tập.', 'BTVN trong sách bài tập.'], zh: ['回答问题并做练习。', '做练习册里的家庭作业。'] } }
                ]
            }
        ]
      },
      {
        id: 10,
        title: { en: 'Unit 10: What time is it now?', vi: 'Bài 10: Bây giờ là mấy giờ?', zh: '第十课：现在几点？' },
        lessons: [
            {
                id: 1001,
                title: { en: 'Lesson 12: Telling Time', vi: 'Bài học 12: Nói về Thời gian', zh: '第十二课：谈论时间' },
                aims: {
                    en: [
                        'Learn to tell time in Chinese.',
                        'Learn to use time words as adverbials in a sentence.',
                        'Learn to use the noun "前" to express time.',
                        'Memorize the vocabulary of the lesson.'
                    ],
                    vi: [
                        'Biết cách diễn đạt giờ bằng tiếng Trung.',
                        'Biết sử dụng ngữ pháp khi từ chỉ thời gian làm trạng ngữ trong câu.',
                        'Biết cách sử dụng danh từ “前” để diễn đạt.',
                        'Ghi nhớ từ vựng của bài.'
                    ],
                    zh: [
                        '学习用中文表达时间。',
                        '学习使用时间词作状语。',
                        '学习使用名词“前”表达时间。',
                        '记住本课的词汇。'
                    ]
                },
                vocabulary: [
                    { chinese: '现在', pinyin: 'xiànzài', vietnamese: 'bây giờ', english: 'now' },
                    { chinese: '点', pinyin: 'diǎn', vietnamese: 'giờ', english: 'o\'clock' },
                    { chinese: '分', pinyin: 'fēn', vietnamese: 'phút', english: 'minute' },
                    { chinese: '中午', pinyin: 'zhōngwǔ', vietnamese: 'buổi trưa', english: 'noon' },
                    { chinese: '吃饭', pinyin: 'chīfàn', vietnamese: 'ăn cơm', english: 'to eat a meal' },
                    { chinese: '时候', pinyin: 'shíhou', vietnamese: 'lúc, khi', english: 'time, moment' },
                    { chinese: '回', pinyin: 'huí', vietnamese: 'về', english: 'to return' },
                    { chinese: '我们', pinyin: 'wǒmen', vietnamese: 'chúng tôi, chúng ta', english: 'we, us' },
                    { chinese: '电影', pinyin: 'diànyǐng', vietnamese: 'phim điện ảnh', english: 'movie' },
                    { chinese: '住', pinyin: 'zhù', vietnamese: 'sống, ở', english: 'to live, to stay' },
                    { chinese: '前', pinyin: 'qián', vietnamese: 'trước', english: 'before, front' },
                    { chinese: '北京', pinyin: 'Běijīng', vietnamese: 'Bắc Kinh', english: 'Beijing' },
                ],
                grammar: [
                    { title: { en: 'Telling Time', vi: 'Cách diễn tả thời gian', zh: '时间表达法' }, explanation: { en: ['Structure: Number + 点 (diǎn) + Number + 分 (fēn). Example: 现在八点十分。(Xiànzài bā diǎn shí fēn) - It\'s 8:10 now.'], vi: ['Cấu trúc: Số + 点 (diǎn) + Số + 分 (fēn). Ví dụ: 现在八点十分。(Xiànzài bā diǎn shí fēn) - Bây giờ là 8 giờ 10 phút.'], zh: ['结构：数字 + 点 (diǎn) + 数字 + 分 (fēn)。例如：现在八点十分。(Xiànzài bā diǎn shí fēn)。'] } },
                    { title: { en: 'Time Words as Adverbials', vi: 'Từ chỉ thời gian làm trạng ngữ', zh: '时间词作状语' }, explanation: { en: ['Time words can be placed before the subject or after the subject, but always before the verb. Example: 我中午回家。(Wǒ zhōngwǔ huí jiā) - I go home at noon.'], vi: ['Từ chỉ thời gian có thể đặt trước hoặc sau chủ ngữ, nhưng luôn đứng trước động từ. Ví dụ: 我中午回家。(Wǒ zhōngwǔ huí jiā) - Tôi về nhà vào buổi trưa.'], zh: ['时间词可以放在主语前或主语后，但总是在动词前。例如：我中午回家。(Wǒ zhōngwǔ huí jiā)。'] } },
                    { title: { en: 'The noun "前" (qián)', vi: 'Danh từ "前"', zh: '名词“前”' }, explanation: { en: ['Indicates time "before". Structure: Duration/Time Point + 前. Example: 三天前 (sān tiān qián) - three days ago.'], vi: ['Chỉ thời gian "trước". Cấu trúc: Khoảng thời gian/Mốc thời gian + 前. Ví dụ: 三天前 (sān tiān qián) - ba ngày trước.'], zh: ['表示“以前”的时间。结构：时间段/时间点 + 前。例如：三天前 (sān tiān qián)。'] } }
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ['Review numbers with a game.'], vi: ['Chơi game ôn lại số đếm.'], zh: ['通过游戏复习数字。'] } },
                    { type: 'During', description: { en: ['Review previous lessons.', 'New lesson: Vocabulary, Dialogue, Grammar.'], vi: ['Ôn tập bài cũ.', 'Bài mới: Từ vựng, Hội thoại, Ngữ pháp.'], zh: ['复习旧课。', '新课：词汇、对话、语法。'] } },
                    { type: 'Wrap-up', description: { en: ['Practice telling time and making schedules.', 'Homework from the workbook.'], vi: ['Luyện tập nói về thời gian và lập thời gian biểu.', 'BTVN trong sách bài tập.'], zh: ['练习说时间和制定时间表。', '做练习册里的家庭作业。'] } }
                ]
            }
        ]
      },
      {
        id: 11,
        title: { en: 'Unit 11: How is the weather tomorrow?', vi: 'Bài 11: Thời tiết ngày mai thế nào?', zh: '第十一课：明天天气怎么样？' },
        lessons: [
            {
                id: 1101,
                title: { en: 'Lesson 13: Weather and Health', vi: 'Bài học 13: Thời tiết và Sức khỏe', zh: '第十三课：天气与健康' },
                aims: {
                    en: [
                        'Learn to use "怎么样" to ask about conditions.',
                        'Learn to use the adverb "太".',
                        'Learn to use sentences with a subject-predicate phrase as the predicate.',
                        'Learn the second usage of the modal verb "会".'
                    ],
                    vi: [
                        'Biết cách dùng đại từ nghi vấn “怎么样” để hỏi.',
                        'Áp dụng được phó từ chỉ mức độ “太”.',
                        'Biết cách sử dụng câu có vị ngữ là kết cấu chủ - vị.',
                        'Biết thêm nghĩa mới của động từ năng nguyện “会”.'
                    ],
                    zh: [
                        '学习使用疑问代词“怎么样”询问情况。',
                        '学习使用副词“太”。',
                        '学习使用主谓短语作谓语的句子。',
                        '学习情态动词“会”的第二种用法。'
                    ]
                },
                vocabulary: [
                    { chinese: '天气', pinyin: 'tiānqì', vietnamese: 'thời tiết', english: 'weather' },
                    { chinese: '怎么样', pinyin: 'zěnmeyàng', vietnamese: 'thế nào', english: 'how is it' },
                    { chinese: '太', pinyin: 'tài', vietnamese: 'quá, lắm', english: 'too, excessively' },
                    { chinese: '热', pinyin: 'rè', vietnamese: 'nóng', english: 'hot' },
                    { chinese: '冷', pinyin: 'lěng', vietnamese: 'lạnh', english: 'cold' },
                    { chinese: '下雨', pinyin: 'xià yǔ', vietnamese: 'mưa', english: 'to rain' },
                    { chinese: '小姐', pinyin: 'xiǎojiě', vietnamese: 'cô, tiểu thư', english: 'Miss, young lady' },
                    { chinese: '来', pinyin: 'lái', vietnamese: 'đến', english: 'to come' },
                    { chinese: '身体', pinyin: 'shēntǐ', vietnamese: 'sức khỏe, cơ thể', english: 'body, health' },
                    { chinese: '爱', pinyin: 'ài', vietnamese: 'yêu, thích', english: 'to love' },
                    { chinese: '些', pinyin: 'xiē', vietnamese: 'vài, một ít', english: 'some, a few' },
                    { chinese: '水果', pinyin: 'shuǐguǒ', vietnamese: 'hoa quả', english: 'fruit' },
                    { chinese: '水', pinyin: 'shuǐ', vietnamese: 'nước', english: 'water' },
                ],
                grammar: [
                    { title: { en: 'Question Word "怎么样" (zěnmeyàng)', vi: 'Đại từ nghi vấn "怎么样"', zh: '疑问代词“怎么样”' }, explanation: { en: ['Used to ask about the condition or state of something. Example: 今天天气怎么样？(Jīntiān tiānqì zěnmeyàng?) - How is the weather today?'], vi: ['Dùng để hỏi về tình trạng hoặc trạng thái của một sự vật. Ví dụ: 今天天气怎么样？(Jīntiān tiānqì zěnmeyàng?) - Thời tiết hôm nay thế nào?'], zh: ['用于询问某事物的状况或状态。例如：今天天气怎么样？(Jīntiān tiānqì zěnmeyàng?)。'] } },
                    { title: { en: 'Adverb "太" (tài)', vi: 'Phó từ "太"', zh: '副词“太”' }, explanation: { en: ['Indicates excessiveness, often used in exclamatory sentences. Structure: 太 + Adj. + 了. Example: 太热了！(Tài rè le!) - It\'s too hot!'], vi: ['Chỉ sự quá mức, thường được dùng trong câu cảm thán. Cấu trúc: 太 + Tính từ + 了. Ví dụ: 太热了！(Tài rè le!) - Nóng quá!'], zh: ['表示程度过高，常用于感叹句。结构：太 + 形容词 + 了。例如：太热了！(Tài rè le!)。'] } },
                    { title: { en: 'Subject-Predicate Phrase as Predicate', vi: 'Câu có vị ngữ là kết cấu chủ - vị', zh: '主谓短语作谓语的句子' }, explanation: { en: ['A subject-predicate phrase can function as the predicate of a sentence. Example: 他身体很好。(Tā shēntǐ hěn hǎo) - His health is very good.'], vi: ['Một kết cấu chủ-vị có thể làm vị ngữ của câu. Ví dụ: 他身体很好。(Tā shēntǐ hěn hǎo) - Sức khỏe của anh ấy rất tốt.'], zh: ['主谓短语可以充当句子的谓语。例如：他身体很好。(Tā shēntǐ hěn hǎo)。'] } },
                    { title: { en: 'Modal Verb "会" (huì) for possibility', vi: 'Động từ năng nguyện "会" (chỉ khả năng)', zh: '情态动词“会”（表可能性）' }, explanation: { en: ['"会" can indicate a future possibility or likelihood. Example: 明天会下雨。(Míngtiān huì xià yǔ) - It will probably rain tomorrow.'], vi: ['"会" có thể chỉ một khả năng trong tương lai. Ví dụ: 明天会下雨。(Míngtiān huì xià yǔ) - Ngày mai có thể sẽ mưa.'], zh: ['“会”可以表示未来的可能性。例如：明天会下雨。(Míngtiān huì xià yǔ)。'] } }
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ['Check homework.'], vi: ['Kiểm bài tập về nhà.'], zh: ['检查家庭作业。'] } },
                    { type: 'During', description: { en: ['Review previous lessons.', 'New lesson: Vocabulary, Dialogue, Grammar.'], vi: ['Ôn tập bài cũ.', 'Bài mới: Từ vựng, Hội thoại, Ngữ pháp.'], zh: ['复习旧课。', '新课：词汇、对话、语法。'] } },
                    { type: 'Wrap-up', description: { en: ['Practice asking about weather and health.', 'Homework: Write a short paragraph about a day\'s schedule and weather.'], vi: ['Luyện tập hỏi về thời tiết và sức khỏe.', 'BTVN: Viết đoạn văn ngắn diễn tả lịch trình của một ngày và thời tiết.'], zh: ['练习询问天气和健康。', '家庭作业：写一段关于一天日程和天气的短文。'] } }
                ]
            }
        ]
      },
      {
        id: 12,
        title: { en: 'Unit 12: He is learning to cook Chinese food', vi: 'Bài 12: Anh ấy đang học nấu món ăn Trung Quốc', zh: '第十二课：他在学做中国菜呢' },
        lessons: [
            {
                id: 1201,
                title: { en: 'Lesson 14: Ongoing Actions', vi: 'Bài học 14: Hành động đang diễn ra', zh: '第十四课：进行中的动作' },
                aims: {
                    en: [
                        'Learn to use "在...呢" to express an ongoing action.',
                        'Learn how to say phone numbers.',
                        'Learn to use the modal particle "吧".',
                        'Learn basic telephone etiquette.'
                    ],
                    vi: [
                        'Biết cách dùng ”在......呢“để diễn tả hành động đang diễn ra.',
                        'Biết cách đọc số điện thoại.',
                        'Sử dụng được trợ từ ngữ khí ”吧“ trong giao tiếp.',
                        'Biết cách giao tiếp qua điện thoại bằng tiếng Trung.'
                    ],
                    zh: [
                        '学习使用“在……呢”表达正在进行的动作。',
                        '学习如何说电话号码。',
                        '学习使用语气助词“吧”。',
                        '学习基本的电话礼仪。'
                    ]
                },
                vocabulary: [
                    { chinese: '喂', pinyin: 'wèi', vietnamese: 'alô', english: 'hello (on the phone)' },
                    { chinese: '也', pinyin: 'yě', vietnamese: 'cũng', english: 'also, too' },
                    { chinese: '学习', pinyin: 'xuéxí', vietnamese: 'học, học tập', english: 'to study, to learn' },
                    { chinese: '上午', pinyin: 'shàngwǔ', vietnamese: 'buổi sáng', english: 'morning' },
                    { chinese: '睡觉', pinyin: 'shuìjiào', vietnamese: 'ngủ', english: 'to sleep' },
                    { chinese: '电视', pinyin: 'diànshì', vietnamese: 'ti vi', english: 'television' },
                    { chinese: '喜欢', pinyin: 'xǐhuan', vietnamese: 'thích', english: 'to like' },
                    { chinese: '给', pinyin: 'gěi', vietnamese: 'cho, gọi (điện thoại)', english: 'to give; to (someone)' },
                    { chinese: '打电话', pinyin: 'dǎ diànhuà', vietnamese: 'gọi điện thoại', english: 'to make a phone call' },
                    { chinese: '吧', pinyin: 'ba', vietnamese: '(trợ từ ngữ khí)', english: '(modal particle for suggestion)' },
                ],
                grammar: [
                    { title: { en: 'The structure "在...呢" for ongoing actions', vi: 'Cấu trúc "在...呢" diễn tả hành động đang diễn ra', zh: '“在……呢”结构（表动作进行）' }, explanation: { en: ['Indicates that an action is in progress. Structure: S + 在 + V + O + 呢. Example: 我在看电视呢。(Wǒ zài kàn diànshì ne) - I am watching TV.'], vi: ['Chỉ một hành động đang diễn ra. Cấu trúc: S + 在 + V + O + 呢. Ví dụ: 我在看电视呢。(Wǒ zài kàn diànshì ne) - Tôi đang xem ti vi.'], zh: ['表示动作正在进行。结构：S + 在 + V + O + 呢。例如：我在看电视呢。(Wǒ zài kàn diànshì ne)。'] } },
                    { title: { en: 'Saying Phone Numbers', vi: 'Cách đọc số điện thoại', zh: '电话号码的读法' }, explanation: { en: ['Phone numbers are read out digit by digit. "一" (yī) is often read as "yāo" to avoid confusion.'], vi: ['Số điện thoại được đọc từng chữ số một. "一" (yī) thường được đọc là "yāo" để tránh nhầm lẫn.'], zh: ['电话号码是逐位读出的。“一”(yī) 通常读作“yāo”以避免混淆。'] } },
                    { title: { en: 'Modal Particle "吧" (ba)', vi: 'Trợ từ ngữ khí "吧"', zh: '语气助词“吧”' }, explanation: { en: ['Used at the end of a sentence to make a suggestion or a request. Example: 我们走吧。(Wǒmen zǒu ba) - Let\'s go.'], vi: ['Dùng ở cuối câu để đưa ra lời đề nghị hoặc yêu cầu. Ví dụ: 我们走吧。(Wǒmen zǒu ba) - Chúng ta đi thôi.'], zh: ['用在句末表示建议或请求。例如：我们走吧。(Wǒmen zǒu ba)。'] } }
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ['Review homework by reading the prepared paragraphs.'], vi: ['Khởi động: đọc đoạn văn đã chuẩn bị trong bài tập về nhà.'], zh: ['通过朗读准备好的段落来复习家庭作业。'] } },
                    { type: 'During', description: { en: ['Review previous lessons.', 'New lesson: Vocabulary, Dialogue, Grammar.'], vi: ['Ôn tập bài cũ.', 'Bài mới: Từ vựng, Hội thoại, Ngữ pháp.'], zh: ['复习旧课。', '新课：词汇、对话、语法。'] } },
                    { type: 'Wrap-up', description: { en: ['Answer questions and do exercises.', 'Homework from the workbook.'], vi: ['Trả lời câu hỏi và làm bài tập.', 'BTVN trong sách bài tập.'], zh: ['回答问题并做练习。', '做练习册里的家庭作业。'] } }
                ]
            }
        ]
      },
      {
        id: 13,
        title: { en: 'Unit 13: She bought quite a few clothes', vi: 'Bài 13: Cô ấy đã mua không ít quần áo', zh: '第十三课：她买了不少衣服' },
        lessons: [
            {
                id: 1301,
                title: { en: 'Lesson 15: Completed Actions', vi: 'Bài học 15: Hành động đã hoàn thành', zh: '第十五课：已完成的动作' },
                aims: {
                    en: [
                        'Learn to use "了" to express a completed action.',
                        'Learn to use the modal particle "啊".',
                        'Learn to use the adverb "都".',
                        'Learn to use the noun "后".'
                    ],
                    vi: [
                        'Biết cách dùng ”了“ để diễn tả sự việc đã xảy ra hoặc đã hoàn thành.',
                        'Áp dụng trợ từ ngữ khí ”啊“ khi giao tiếp.',
                        'Sử dụng được phó từ "都".',
                        'Biết cách dùng danh từ “后”.'
                    ],
                    zh: [
                        '学习使用“了”表示已完成的动作。',
                        '学习使用语气助词“啊”。',
                        '学习使用副词“都”。',
                        '学习使用名词“后”。'
                    ]
                },
                vocabulary: [
                    { chinese: '东西', pinyin: 'dōngxi', vietnamese: 'đồ, thứ', english: 'thing, stuff' },
                    { chinese: '一点儿', pinyin: 'yìdiǎnr', vietnamese: 'một chút, một ít', english: 'a little bit' },
                    { chinese: '苹果', pinyin: 'píngguǒ', vietnamese: 'quả táo', english: 'apple' },
                    { chinese: '看见', pinyin: 'kànjiàn', vietnamese: 'nhìn thấy', english: 'to see' },
                    { chinese: '先生', pinyin: 'xiānsheng', vietnamese: 'ông, ngài', english: 'Mr., sir, husband' },
                    { chinese: '开', pinyin: 'kāi', vietnamese: 'lái (xe)', english: 'to drive' },
                    { chinese: '车', pinyin: 'chē', vietnamese: 'xe', english: 'car, vehicle' },
                    { chinese: '回来', pinyin: 'huílái', vietnamese: 'trở về', english: 'to come back' },
                    { chinese: '分钟', pinyin: 'fēnzhōng', vietnamese: 'phút', english: 'minute' },
                    { chinese: '后', pinyin: 'hòu', vietnamese: 'sau, sau khi', english: 'after, later' },
                    { chinese: '衣服', pinyin: 'yīfu', vietnamese: 'quần áo', english: 'clothes' },
                    { chinese: '漂亮', pinyin: 'piàoliang', vietnamese: 'xinh đẹp', english: 'beautiful, pretty' },
                    { chinese: '啊', pinyin: 'a', vietnamese: '(trợ từ ngữ khí)', english: '(modal particle for exclamation)' },
                    { chinese: '不少', pinyin: 'bùshǎo', vietnamese: 'không ít, nhiều', english: 'quite a lot' },
                    { chinese: '这些', pinyin: 'zhèxiē', vietnamese: 'những cái này', english: 'these' },
                    { chinese: '都', pinyin: 'dōu', vietnamese: 'đều', english: 'all, both' },
                ],
                grammar: [
                    { title: { en: 'The particle "了" for completed actions', vi: 'Trợ từ "了" diễn tả hành động đã hoàn thành', zh: '助词“了”（表动作完成）' }, explanation: { en: ['Placed after a verb to indicate that the action is completed. Example: 我吃饭了。(Wǒ chīfàn le) - I have eaten.'], vi: ['Đặt sau động từ để chỉ hành động đã hoàn thành. Ví dụ: 我吃饭了。(Wǒ chīfàn le) - Tôi ăn cơm rồi.'], zh: ['放在动词后表示动作的完成。例如：我吃饭了。(Wǒ chīfàn le)。'] } },
                    { title: { en: 'Modal Particle "啊" (a)', vi: 'Trợ từ ngữ khí "啊"', zh: '语气助词“啊”' }, explanation: { en: ['Used at the end of a sentence to express excitement or exclamation. Example: 好漂亮啊！(Hǎo piàoliang a!) - So beautiful!'], vi: ['Dùng ở cuối câu để biểu thị sự phấn khích hoặc cảm thán. Ví dụ: 好漂亮啊！(Hǎo piàoliang a!) - Đẹp quá!'], zh: ['用在句末表示兴奋或感叹。例如：好漂亮啊！(Hǎo piàoliang a!)。'] } },
                    { title: { en: 'Adverb "都" (dōu)', vi: 'Phó từ "都"', zh: '副词“都”' }, explanation: { en: ['Indicates "all" or "both", referring to the noun or pronoun preceding it. Example: 我们都是学生。(Wǒmen dōu shì xuésheng) - We are all students.'], vi: ['Chỉ "tất cả" hoặc "cả hai", đề cập đến danh từ hoặc đại từ đứng trước nó. Ví dụ: 我们都是学生。(Wǒmen dōu shì xuésheng) - Chúng tôi đều là học sinh.'], zh: ['表示“全部”或“两者都”，指代其前的名词或代词。例如：我们都是学生。(Wǒmen dōu shì xuésheng)。'] } },
                    { title: { en: 'The noun "后" (hòu)', vi: 'Danh từ "后"', zh: '名词“后”' }, explanation: { en: ['Indicates time "after". Structure: Duration/Time Point + 后. Example: 十分钟后 (shí fēnzhōng hòu) - after 10 minutes.'], vi: ['Chỉ thời gian "sau". Cấu trúc: Khoảng thời gian/Mốc thời gian + 后. Ví dụ: 十分钟后 (shí fēnzhōng hòu) - 10 phút sau.'], zh: ['表示“以后”的时间。结构：时间段/时间点 + 后。例如：十分钟后 (shí fēnzhōng hòu)。'] } }
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ['Check homework.'], vi: ['Kiểm bài tập về nhà.'], zh: ['检查家庭作业。'] } },
                    { type: 'During', description: { en: ['Review previous lessons.', 'New lesson: Vocabulary, Dialogue, Grammar.'], vi: ['Ôn tập bài cũ.', 'Bài mới: Từ vựng, Hội thoại, Ngữ pháp.'], zh: ['复习旧课。', '新课：词汇、对话、语法。'] } },
                    { type: 'Wrap-up', description: { en: ['Practice answering questions and do exercises.', 'Homework from the workbook.'], vi: ['Luyện tập trả lời các câu hỏi và làm bài tập.', 'BTVN trong sách bài tập.'], zh: ['练习回答问题并做练习。', '做练习册里的家庭作业。'] } }
                ]
            }
        ]
      },
      {
        id: 14,
        title: { en: 'Unit 14: I came here by plane', vi: 'Bài 14: Tôi đến bằng máy bay', zh: '第十四课：我是坐飞机来的' },
        lessons: [
            {
                id: 1401,
                title: { en: 'Lesson 16: Emphasizing Details', vi: 'Bài học 16: Nhấn mạnh Chi tiết', zh: '第十六课：强调细节' },
                aims: {
                    en: [
                        'Learn to use "是...的" to emphasize details of a past event.',
                        'Learn to express the means of transportation.',
                        'Review how to express dates.',
                        'Memorize the vocabulary of the lesson.'
                    ],
                    vi: [
                        'Sử dụng được “是......的” để nhấn mạnh khi giao tiếp.',
                        'Biết cách diễn đạt việc di chuyển bằng phương tiện gì.',
                        'Ôn lại cách diễn đạt thứ, ngày, tháng, năm.',
                        'Ghi nhớ từ vựng của bài.'
                    ],
                    zh: [
                        '学习使用“是……的”强调过去事件的细节。',
                        '学习表达交通方式。',
                        '复习日期的表达方式。',
                        '记住本课的词汇。'
                    ]
                },
                vocabulary: [
                    { chinese: '认识', pinyin: 'rènshi', vietnamese: 'quen, quen biết', english: 'to know, to recognize' },
                    { chinese: '年', pinyin: 'nián', vietnamese: 'năm', english: 'year' },
                    { chinese: '大学', pinyin: 'dàxué', vietnamese: 'đại học', english: 'university' },
                    { chinese: '饭店', pinyin: 'fàndiàn', vietnamese: 'nhà hàng, khách sạn', english: 'restaurant, hotel' },
                    { chinese: '出租车', pinyin: 'chūzūchē', vietnamese: 'xe taxi', english: 'taxi' },
                    { chinese: '一起', pinyin: 'yìqǐ', vietnamese: 'cùng nhau', english: 'together' },
                    { chinese: '高兴', pinyin: 'gāoxìng', vietnamese: 'vui vẻ', english: 'happy, glad' },
                    { chinese: '听', pinyin: 'tīng', vietnamese: 'nghe', english: 'to listen' },
                    { chinese: '飞机', pinyin: 'fēijī', vietnamese: 'máy bay', english: 'airplane' },
                ],
                grammar: [
                    { title: { en: 'The "是...的" construction', vi: 'Cấu trúc "是...的"', zh: '“是……的”结构' }, explanation: { en: ['Used to emphasize the time, place, or manner of a past action. Structure: S + 是 + (Emphasis) + V + 的. Example: 我是昨天来的。(Wǒ shì zuótiān lái de) - I came yesterday.'], vi: ['Dùng để nhấn mạnh thời gian, địa điểm hoặc cách thức của một hành động đã xảy ra. Cấu trúc: S + 是 + (Phần nhấn mạnh) + V + 的. Ví dụ: 我是昨天来的。(Wǒ shì zuótiān lái de) - Tôi đến vào hôm qua.'], zh: ['用于强调过去动作的时间、地点或方式。结构：S + 是 + (强调部分) + V + 的。例如：我是昨天来的。(Wǒ shì zuótiān lái de)。'] } },
                    { title: { en: 'Expressing Transportation', vi: 'Diễn đạt phương tiện di chuyển', zh: '交通方式的表达' }, explanation: { en: ['Structure: 坐 + (Transportation). Example: 我坐飞机去北京。(Wǒ zuò fēijī qù Běijīng) - I go to Beijing by plane.'], vi: ['Cấu trúc: 坐 + (Phương tiện). Ví dụ: 我坐飞机去北京。(Wǒ zuò fēijī qù Běijīng) - Tôi đi Bắc Kinh bằng máy bay.'], zh: ['结构：坐 + (交通工具)。例如：我坐飞机去北京。(Wǒ zuò fēijī qù Běijīng)。'] } }
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ['Check homework.'], vi: ['Kiểm bài tập về nhà.'], zh: ['检查家庭作业。'] } },
                    { type: 'During', description: { en: ['Review previous lessons.', 'New lesson: Vocabulary, Dialogue, Grammar.'], vi: ['Ôn tập bài cũ.', 'Bài mới: Từ vựng, Hội thoại, Ngữ pháp.'], zh: ['复习旧课。', '新课：词汇、对话、语法。'] } },
                    { type: 'Wrap-up', description: { en: ['Practice making sentences about transportation.', 'Prepare for the final test.'], vi: ['Hoạt động nhóm/cặp: đặt câu diễn đạt bạn dùng phương tiện gì để đi học.', 'Dặn dò: học bài để buổi sau làm test.'], zh: ['练习关于交通方式的句子。', '准备期末考试。'] } }
                ]
            }
        ]
      },
      {
        id: 15,
        title: { en: 'Unit 15: Final Review', vi: 'Bài 15: Ôn tập cuối kỳ', zh: '第十五课：期末复习' },
        lessons: [
            {
                id: 1501,
                title: { en: 'HSK 1 Test', vi: 'Bài kiểm tra HSK 1', zh: 'HSK 1 考试' },
                aims: {
                    en: ['Review all vocabulary and grammar points from HSK 1.', 'Assess listening, reading, and writing skills through a mock test.'],
                    vi: ['Ôn tập toàn bộ từ vựng và ngữ pháp HSK 1.', 'Đánh giá kỹ năng nghe, đọc, viết thông qua bài kiểm tra thử.'],
                    zh: ['复习HSK 1的所有词汇和语法点。', '通过模拟考试评估听、读、写技能。']
                },
                vocabulary: [
                    { chinese: '复习', pinyin: 'fùxí', vietnamese: 'ôn tập', english: 'to review' },
                    { chinese: '考试', pinyin: 'kǎoshì', vietnamese: 'kỳ thi, kiểm tra', english: 'exam, test' }
                ],
                grammar: [
                    { title: { en: 'Comprehensive Review', vi: 'Ôn tập tổng hợp', zh: '综合复习' }, explanation: { en: ['This lesson is dedicated to a comprehensive review of all grammar points covered in HSK 1.'], vi: ['Bài học này dành để ôn tập tổng hợp tất cả các điểm ngữ pháp đã học trong HSK 1.'], zh: ['本课致力于全面复习HSK 1中涵盖的所有语法点。'] } }
                ],
                activities: [
                    { type: 'Test', description: { en: ['Take a mock HSK 1 test covering listening, reading, and writing sections.'], vi: ['Làm bài kiểm tra thử HSK 1 bao gồm các phần nghe, đọc và viết.'], zh: ['参加HSK 1模拟考试，包括听力、阅读和写作部分。'] } }
                ]
            }
        ]
      }
    ],
  };