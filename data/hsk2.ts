import { HSKLevel } from '../types';

export const hsk2Data: HSKLevel = {
    level: 2,
    title: { en: 'HSK 2', vi: 'HSK 2', zh: 'HSK 2' },
    units: [
        {
            id: 6,
            title: { en: 'Unit 1: Going to Beijing for a trip in September', vi: 'Bài 1: Tháng 9 đi Bắc Kinh du lịch', zh: '第一单元: 九月去北京旅游' },
            lessons: [
                {
                    id: 601,
                    title: { en: 'Adverb of Degree "最"', vi: 'Phó từ chỉ mức độ "最"', zh: '程度副词“最”' },
                    aims: {
                        en: ['Learn to use the adverb of degree "最".', 'Write two learned Chinese characters.', 'Memorize vocabulary, strokes, and radicals.'],
                        vi: ['Biết cách sử dụng phó từ chỉ mức độ 最.', 'Viết được 2 nét chữ Hán đã học.', 'Ghi nhớ từ vựng, nét viết và bộ.'],
                        zh: ['学会使用程度副词“最”。', '会写两个学过的汉字。', '记住生词、笔画和部首。']
                    },
                    vocabulary: [
                        { chinese: '旅游', pinyin: 'lǚyóu', vietnamese: 'du lịch' },
                        { chinese: '觉得', pinyin: 'juéde', vietnamese: 'cảm thấy' },
                        { chinese: '最', pinyin: 'zuì', vietnamese: 'nhất' },
                        { chinese: '为什么', pinyin: 'wèishénme', vietnamese: 'tại sao' },
                        { chinese: '也', pinyin: 'yě', vietnamese: 'cũng' },
                        { chinese: '运动', pinyin: 'yùndòng', vietnamese: 'vận động' },
                        { chinese: '踢足球', pinyin: 'tī zúqiú', vietnamese: 'đá bóng' },
                        { chinese: '一起', pinyin: 'yìqǐ', vietnamese: 'cùng nhau' }
                    ],
                    grammar: [
                        { title: { en: 'Adverb of degree "最"', vi: 'Phó từ chỉ mức độ 最', zh: '程度副词“最”' }, explanation: { en: ['"最" is used before adjectives or verbs to indicate the highest degree.'], vi: ['"最" được dùng trước tính từ hoặc động từ để chỉ mức độ cao nhất.'], zh: ['“最”用在形容词或动词前，表示最高程度。']}},
                        { title: { en: 'Hanzi Strokes & Radicals', vi: 'Nét chữ Hán & Bộ thủ', zh: '汉字笔画与部首' }, explanation: { en: ['New strokes and radicals related to the lesson.', 'Radicals: 足 (foot) and 玉 (jade).'], vi: ['Nét và bộ thủ mới liên quan đến bài học.', 'Bộ thủ: túc (chân) và ngọc.'], zh: ['新笔画和部首。', '部首：足、玉。']}}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ['Review vocabulary and grammar with Kahoot/Quizlet.'], vi: ['Ôn tập từ vựng và ngữ pháp qua game Kahoot/Quizlet.'], zh: ['用Kahoot/Quizlet复习生词和语法。'] } },
                        { type: 'During', description: { en: ['Review: Vocabulary + Pinyin, Grammar + Speaking.', 'New lesson: Vocabulary, Dialogue, Grammar.'], vi: ['Ôn tập: Từ vựng + Pinyin, Ngữ pháp + nghe nói.', 'Bài mới: Từ vựng, Đoạn thoại, Ngữ pháp.'], zh: ['复习：生词+拼音，语法+口语。', '新课：生词、对话、语法。'] } },
                        { type: 'Wrap-up', description: { en: ['Praise the most interactive students.', 'Assign homework from the textbook.'], vi: ['Tuyên dương bạn được nhiều điểm tương tác nhất qua các hoạt động.', 'Dặn dò, BTVN: sách bài tập.'], zh: ['表扬互动最多的学生。', '布置课本练习作为家庭作业。'] } },
                    ]
                },
                {
                    id: 602,
                    title: { en: 'Modal Verb "要"', vi: 'Trợ động từ "要"', zh: '能愿动词“要”' },
                    aims: {
                        en: ['Learn to use the modal verb "要".', 'Learn to express approximate numbers.', 'Memorize new vocabulary.'],
                        vi: ['Học sinh sử dụng được trợ động từ 要.', 'Biết cách diễn đạt các số ước lượng.', 'Ghi nhớ từ vựng.'],
                        zh: ['学会使用能愿动词“要”。', '学会表达约数。', '记住生词。']
                    },
                    vocabulary: [
                        { chinese: '要', pinyin: 'yào', vietnamese: 'muốn, cần' },
                        { chinese: '新', pinyin: 'xīn', vietnamese: 'mới' },
                        { chinese: '它', pinyin: 'tā', vietnamese: 'nó' },
                        { chinese: '眼睛', pinyin: 'yǎnjing', vietnamese: 'mắt' },
                        { chinese: '花花', pinyin: 'huāhuā', vietnamese: 'hoa hoa (tên/nhiều hoa)' }
                    ],
                    grammar: [
                         { title: { en: 'Modal verb "要"', vi: 'Trợ động từ 要', zh: '能愿动词“要”' }, explanation: { en: ['Structure: S + 要 + V + O.', 'Question form: S + 要不要 + V + O?'], vi: ['Cấu trúc: S + 要 + V + O.', 'Câu hỏi: S + 要不要 + V + O?'], zh: ['结构：S + 要 + V + O。', '疑问句：S + 要不要 + V + O?']}},
                         { title: { en: 'Expressing approximate numbers', vi: 'Cách diễn tả số ước lượng', zh: '表达约数' }, explanation: { en: ['Using "几" for numbers under 10 (e.g., 几个人 - a few people).', 'Using "多" after a number to indicate "more than" (e.g., 十多个人 - more than 10 people).'], vi: ['Dùng "几" cho số lượng nhỏ hơn 10 (ví dụ: 几个人 - vài người).', 'Dùng "多" sau số từ để chỉ "hơn" (ví dụ: 十多个人 - hơn 10 người).'], zh: ['用“几”表示小于10的数字（例如：几个人）。', '用“多”在数词后表示“多于”（例如：十多个人）。']}}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ['Check homework.'], vi: ['Kiểm tra bài tập về nhà.'], zh: ['检查家庭作业。'] } },
                        { type: 'During', description: { en: ['Review: Vocab + Pinyin with Kahoot/Quizlet.', 'New lesson: Vocabulary, Dialogue, Grammar.'], vi: ['Ôn tập: Từ vựng + Pinyin bằng game Kahoot/Quizlet.', 'Bài mới: Từ vựng, Đoạn thoại, Ngữ pháp.'], zh: ['复习：用Kahoot/Quizlet复习生词和拼音。', '新课：生词、对话、语法。'] } },
                        { type: 'Wrap-up', description: { en: ['Answer questions about the dialogue on page 19.', 'Correct exercises on page 20.', 'Homework: Write 3-5 sentences about a place you want to go.'], vi: ['Trả lời các câu hỏi về đoạn thoại trang 19.', 'Làm và sửa bài tập trang 20.', 'BTVN: viết 3-5 câu để nói về một nơi bạn muốn đi.'], zh: ['回答第19页对话的问题。', '完成并订正第20页的练习。', '家庭作业：写3-5句话描述一个你想去的地方。'] } },
                    ]
                }
            ]
        },
        {
            id: 7,
            title: { en: 'Unit 2: I get up at 6 every day', vi: 'Bài 2: Tôi thức dậy lúc 6 giờ mỗi ngày', zh: '第二单元: 我每天六点起床' },
            lessons: [
                 {
                    id: 701,
                    title: { en: 'The pronoun "每" and questions with "是不是"', vi: 'Đại từ "每" và câu hỏi "是不是"', zh: '代词“每”和“是不是”问句' },
                    aims: {
                        en: ['Learn to use the pronoun "每".', 'Learn to ask questions with "是不是".', 'Learn to ask about quantity with "多".'],
                        vi: ['Biết cách dùng đại từ 每 trong giao tiếp.', 'Biết cách đặt câu hỏi với 是不是.', 'Biết cách trả lời câu hỏi với đại từ nghi vấn 多.'],
                        zh: ['学会在交流中使用代词“每”。', '学会用“是不是”提问。', '学会用疑问代词“多”回答问题。']
                    },
                    vocabulary: [
                        { chinese: '生病', pinyin: 'shēngbìng', vietnamese: 'bị bệnh' },
                        { chinese: '每', pinyin: 'měi', vietnamese: 'mỗi' },
                        { chinese: '早上', pinyin: 'zǎoshang', vietnamese: 'buổi sáng' },
                        { chinese: '跑步', pinyin: 'pǎobù', vietnamese: 'chạy bộ' },
                        { chinese: '起床', pinyin: 'qǐchuáng', vietnamese: 'thức dậy' },
                        { chinese: '药', pinyin: 'yào', vietnamese: 'thuốc' },
                        { chinese: '身体', pinyin: 'shēntǐ', vietnamese: 'cơ thể, sức khỏe' },
                        { chinese: '出院', pinyin: 'chūyuàn', vietnamese: 'xuất viện' },
                        { chinese: '高', pinyin: 'gāo', vietnamese: 'cao' },
                        { chinese: '米', pinyin: 'mǐ', vietnamese: 'mét' },
                        { chinese: '知道', pinyin: 'zhīdào', vietnamese: 'biết' },
                        { chinese: '休息', pinyin: 'xiūxi', vietnamese: 'nghỉ ngơi' },
                        { chinese: '忙', pinyin: 'máng', vietnamese: 'bận' },
                        { chinese: '时间', pinyin: 'shíjiān', vietnamese: 'thời gian' }
                    ],
                    grammar: [
                        { title: { en: 'Questions with 是不是', vi: 'Câu hỏi với 是不是', zh: '是不是问句' }, explanation: { en: ['Forms a yes-no question by adding "是不是" to a statement.'], vi: ['Thêm "是不是" vào một câu trần thuật để tạo thành câu hỏi có/không.'], zh: ['在陈述句中加入“是不是”构成是非疑问句。']}},
                        { title: { en: 'The pronoun "每" (every)', vi: 'Đại từ 每', zh: '代词“每”' }, explanation: { en: ['"每" is used before a measure word to mean "every". Example: 每天 (měitiān) - every day.'], vi: ['"每" được dùng trước lượng từ để có nghĩa là "mỗi". Ví dụ: 每天 (měitiān) - mỗi ngày.'], zh: ['“每”用在量词前表示“每一个”。例如：每天。']}},
                        { title: { en: 'The interrogative pronoun "多" (how)', vi: 'Đại từ nghi vấn 多', zh: '疑问代词“多”' }, explanation: { en: ['Used to ask about degree or extent. Example: 你多高？(Nǐ duō gāo?) - How tall are you?'], vi: ['Dùng để hỏi về mức độ. Ví dụ: 你多高？(Nǐ duō gāo?) - Bạn cao bao nhiêu?'], zh: ['用于询问程度。例如：你多高？']}}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ['Check homework.'], vi: ['Kiểm tra bài tập về nhà.'], zh: ['检查家庭作业。'] } },
                        { type: 'During', description: { en: ['Practice pronunciation with Kahoot/Quizlet.', 'Learn new vocabulary, grammar points, and dialogues.'], vi: ['Ôn tập phát âm qua Kahoot/Quizlet.', 'Học từ vựng, ngữ pháp và đoạn hội thoại mới.'], zh: ['用Kahoot/Quizlet练习发音。', '学习新词汇、语法点和对话。'] } },
                        { type: 'Wrap-up', description: { en: ['Practice exercises from page 27.', 'Homework: Answer the provided questions.'], vi: ['Làm và sửa bài tập trang 27.', 'BTVN: trả lời các câu hỏi dưới đây.'], zh: ['完成并订正第27页的练习。', '家庭作业：回答以下问题。'] } },
                    ]
                 }
            ]
        },
        {
            id: 8,
            title: { en: 'Unit 3: The red one on the left', vi: 'Bài 3: Cái màu đỏ bên trái', zh: '第三单元: 左边那个红色的' },
            lessons: [
                 {
                    id: 801,
                    title: { en: 'Structural particle "的" and "一下"', vi: 'Trợ từ kết cấu "的" và "一下"', zh: '结构助词“的”和“一下”' },
                    aims: {
                        en: ['Learn to use noun phrases with "的".', 'Learn how to use "一下" to moderate the tone of an action.', 'Learn how to use the modal particle "真".'],
                        vi: ['Biết cách sử dụng cụm từ với 的.', 'Biết cách dùng 一下 để diễn đạt.', 'Sử dụng được phó từ ngữ khí 真 khi giao tiếp.'],
                        zh: ['学会使用带“的”的名词短语。', '学会使用“一下”来缓和动作的语气。', '学会在交流中使用语气副词“真”。']
                    },
                    vocabulary: [
                        { chinese: '手表', pinyin: 'shǒubiǎo', vietnamese: 'đồng hồ đeo tay' },
                        { chinese: '千', pinyin: 'qiān', vietnamese: 'nghìn' },
                        { chinese: '报纸', pinyin: 'bàozhǐ', vietnamese: 'báo giấy' },
                        { chinese: '送', pinyin: 'sòng', vietnamese: 'tặng, đưa' },
                        { chinese: '一下', pinyin: 'yíxià', vietnamese: 'một chút' },
                        { chinese: '牛奶', pinyin: 'niúnǎi', vietnamese: 'sữa bò' },
                        { chinese: '房间', pinyin: 'fángjiān', vietnamese: 'căn phòng' },
                        { chinese: '丈夫', pinyin: 'zhàngfu', vietnamese: 'chồng' },
                        { chinese: '旁边', pinyin: 'pángbiān', vietnamese: 'bên cạnh' },
                        { chinese: '真', pinyin: 'zhēn', vietnamese: 'thật' },
                        { chinese: '粉色', pinyin: 'fěnsè', vietnamese: 'màu hồng' },
                        { chinese: '颜色', pinyin: 'yánsè', vietnamese: 'màu sắc' },
                        { chinese: '左边', pinyin: 'zuǒbiān', vietnamese: 'bên trái' },
                        { chinese: '红色', pinyin: 'hóngsè', vietnamese: 'màu đỏ' }
                    ],
                    grammar: [
                        { title: { en: 'Noun phrase with 的', vi: 'Cụm có từ 的', zh: '的字短语' }, explanation: { en: ['Structure: Modifier + 的 + Noun. The noun can be omitted if the context is clear.'], vi: ['Cấu trúc: Định ngữ + 的 + Danh từ. Danh từ có thể được lược bỏ nếu ngữ cảnh rõ ràng.'], zh: ['结构：修饰语 + 的 + 名词。如果上下文清楚，名词可以省略。']}},
                        { title: { en: 'Using 一下 (yíxià)', vi: 'Cách dùng 一下', zh: '“一下”的用法' }, explanation: { en: ['Placed after a verb to indicate a brief action, making the tone softer. Example: 看一下 (kàn yíxià) - have a look.'], vi: ['Đặt sau động từ để chỉ hành động diễn ra trong thời gian ngắn, làm cho giọng điệu nhẹ nhàng hơn. Ví dụ: 看一下 (kàn yíxià) - nhìn một chút.'], zh: ['放在动词后面，表示短暂的动作，使语气更柔和。例如：看一下。']}},
                        { title: { en: 'The modal adverb 真 (zhēn)', vi: 'Phó từ ngữ khí 真', zh: '语气副词“真”' }, explanation: { en: ['Used to express exclamation, meaning "really" or "truly". Example: 今天真热！(Jīntiān zhēn rè!) - It\'s really hot today!'], vi: ['Dùng để biểu thị sự cảm thán, có nghĩa là "thật". Ví dụ: 今天真热！(Jīntiān zhēn rè!) - Hôm nay thật nóng!'], zh: ['用于表示感叹，意思是“真的”。例如：今天真热！']}}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ['Answer questions from last week\'s homework.'], vi: ['Trả lời các câu hỏi của bài tập về nhà tuần trước.'], zh: ['回答上周家庭作业的问题。'] } },
                        { type: 'During', description: { en: ['Review vocabulary, pinyin, and grammar.', 'Learn new vocabulary, dialogues, and grammar.'], vi: ['Ôn tập từ vựng, pinyin và ngữ pháp.', 'Học từ vựng, đoạn hội thoại và ngữ pháp mới.'], zh: ['复习词汇、拼音和语法。', '学习新词汇、对话和语法。'] } },
                        { type: 'Wrap-up', description: { en: ['Answer questions about the dialogue.', 'Do exercises from page 35.', 'Homework: Use given words to make 3 sentences with the structure: position + color + possession.'], vi: ['Trả lời các câu hỏi về đoạn thoại.', 'Làm và sửa bài tập trang 35.', 'BTVN: dùng những từ cho sẵn để đặt 3 câu với ngữ pháp vị trí + màu sắc + sở hữu 的.'], zh: ['回答关于对话的问题。', '完成并订正第35页的练习。', '家庭作业：用给定的词语，使用“位置+颜色+所有格的”结构造三个句子。'] } },
                    ]
                 }
            ]
        },
        {
            id: 9,
            title: { en: 'Unit 4: He introduced this job', vi: 'Bài 4: Công việc này là do anh ấy giới thiệu', zh: '第四单元: 这个工作是他介绍的' },
            lessons: [
                 {
                    id: 901,
                    title: { en: 'The "是...的" construction', vi: 'Cấu trúc "是...的"', zh: '“是...的”结构' },
                    aims: {
                        en: ['Learn to use the "是...的" construction to emphasize details.', 'Learn to express time with "的时候".', 'Learn to use the adverb "已经".'],
                        vi: ['Biết sử dụng cấu trúc 是...的 để nhấn mạnh khi giao tiếp.', 'Biết cách diễn đạt thời gian bằng ......的时候.', 'Dùng được phó từ chỉ thời gian 已经.'],
                        zh: ['学会使用“是...的”结构在交流中进行强调。', '学会用“......的时候”表达时间。', '学会使用时间副词“已经”。']
                    },
                    vocabulary: [
                        { chinese: '生日', pinyin: 'shēngrì', vietnamese: 'sinh nhật' },
                        { chinese: '快乐', pinyin: 'kuàilè', vietnamese: 'vui vẻ' },
                        { chinese: '给', pinyin: 'gěi', vietnamese: 'cho, tặng' },
                        { chinese: '接', pinyin: 'jiē', vietnamese: 'nhận, đón' },
                        { chinese: '晚上', pinyin: 'wǎnshang', vietnamese: 'buổi tối' },
                        { chinese: '问', pinyin: 'wèn', vietnamese: 'hỏi' },
                        { chinese: '非常', pinyin: 'fēicháng', vietnamese: 'rất, vô cùng' },
                        { chinese: '开始', pinyin: 'kāishǐ', vietnamese: 'bắt đầu' },
                        { chinese: '已经', pinyin: 'yǐjīng', vietnamese: 'đã' },
                        { chinese: '长', pinyin: 'cháng', vietnamese: 'dài' },
                        { chinese: '两', pinyin: 'liǎng', vietnamese: 'hai' },
                        { chinese: '帮', pinyin: 'bāng', vietnamese: 'giúp đỡ' },
                        { chinese: '介绍', pinyin: 'jièshào', vietnamese: 'giới thiệu' }
                    ],
                    grammar: [
                        { title: { en: 'The "是...的" construction', vi: 'Câu trúc 是...的', zh: '是...的”结构' }, explanation: { en: ['Used to emphasize the time, place, or manner of a past action. Structure: S + 是 + [Emphasis] + Verb + 的.'], vi: ['Dùng để nhấn mạnh thời gian, địa điểm, hoặc cách thức của một hành động đã xảy ra. Cấu trúc: S + 是 + [Nhấn mạnh] + Động từ + 的.'], zh: ['用于强调过去动作的时间、地点或方式。结构：S + 是 + [强调部分] + 动词 + 的。']}},
                        { title: { en: 'Expressing time with 的时候', vi: 'Diễn tả thời gian với 的时候', zh: '用“的时候”表达时间' }, explanation: { en: ['Used after a verb or phrase to mean "when...".'], vi: ['Dùng sau động từ hoặc cụm từ để chỉ "khi...".'], zh: ['用在动词或短语后，表示“当......的时候”。']}},
                        { title: { en: 'The adverb 已经 (yǐjīng)', vi: 'Phó từ chỉ thời gian 已经', zh: '时间副词“已经”' }, explanation: { en: ['Indicates that an action has already happened. Often used with 了.'], vi: ['Chỉ một hành động đã xảy ra. Thường được dùng với 了.'], zh: ['表示动作已经发生。常与“了”连用。']}}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ['Collect homework.'], vi: ['Thu bài tập về nhà.'], zh: ['收家庭作业。'] } },
                        { type: 'During', description: { en: ['Review vocabulary and grammar.', 'Practice dialogues and learn new concepts.'], vi: ['Ôn tập từ vựng và ngữ pháp.', 'Thực hành hội thoại và học kiến thức mới.'], zh: ['复习词汇和语法。', '练习对话，学习新概念。'] } },
                        { type: 'Wrap-up', description: { en: ['Answer questions from page 43.', 'Review and assign homework.'], vi: ['Trả lời các câu hỏi về đoạn thoại trang 43.', 'Dặn dò học bài cũ.'], zh: ['回答第43页的问题。', '复习并布置家庭作业。'] } },
                    ]
                 }
            ]
        },
        {
            id: 10,
            title: { en: 'Unit 5: Let\'s just buy this one', vi: 'Bài 5: Mua cái này đi', zh: '第五单元: 就买这件吧' },
            lessons: [
                 {
                    id: 1001,
                    title: { en: 'Adverbs "就", "还", and "有点儿"', vi: 'Phó từ "就", "还", và "有点儿"', zh: '副词“就”, “还”, 和“有点儿”' },
                    aims: {
                        en: ['Learn to use the adverbs "就", "还", and "有点儿" in conversation.', 'Memorize vocabulary.'],
                        vi: ['Biết sử dụng các phó từ 就, 还, 有点儿 khi giao tiếp.', 'Ghi nhớ từ vựng và bộ.'],
                        zh: ['学会在对话中使用副词“就”、“还”和“有点儿”。', '记住生词和部首。']
                    },
                    vocabulary: [
                        { chinese: '外面', pinyin: 'wàimiàn', vietnamese: 'bên ngoài' },
                        { chinese: '准备', pinyin: 'zhǔnbèi', vietnamese: 'chuẩn bị' },
                        { chinese: '就', pinyin: 'jiù', vietnamese: 'thì, liền' },
                        { chinese: '鱼', pinyin: 'yú', vietnamese: 'cá' },
                        { chinese: '吧', pinyin: 'ba', vietnamese: '(trợ từ ngữ khí)' },
                        { chinese: '件', pinyin: 'jiàn', vietnamese: '(lượng từ cho quần áo)' },
                        { chinese: '还', pinyin: 'hái', vietnamese: 'vẫn, còn' },
                        { chinese: '可以', pinyin: 'kěyǐ', vietnamese: 'có thể, được' },
                        { chinese: '不错', pinyin: 'búcuò', vietnamese: 'không tồi, tốt' },
                        { chinese: '考试', pinyin: 'kǎoshì', vietnamese: 'kỳ thi' },
                        { chinese: '咖啡', pinyin: 'kāfēi', vietnamese: 'cà phê' },
                        { chinese: '对', pinyin: 'duì', vietnamese: 'với, đúng' },
                        { chinese: '以后', pinyin: 'yǐhòu', vietnamese: 'sau này' }
                    ],
                    grammar: [
                        { title: { en: 'The adverb 就 (jiù)', vi: 'Phó từ 就', zh: '副词“就”' }, explanation: { en: ['Indicates that an action happens early, quickly, or easily.'], vi: ['Chỉ hành động xảy ra sớm, nhanh hoặc dễ dàng.'], zh: ['表示动作发生得早、快或容易。']}},
                        { title: { en: 'The adverb 还 (hái)', vi: 'Phó từ ngữ khí 还', zh: '语气副词“还”' }, explanation: { en: ['Can mean "also" or "still", often expressing something is acceptable but not outstanding.'], vi: ['Có thể có nghĩa là "cũng" hoặc "vẫn", thường biểu thị điều gì đó có thể chấp nhận được nhưng không nổi bật.'], zh: ['可以表示“也”或“仍然”，常表示某事尚可但不出色。']}},
                        { title: { en: 'The adverb 有点儿 (yǒudiǎnr)', vi: 'Phó từ chỉ mức độ 有点儿', zh: '程度副词“有点儿”' }, explanation: { en: ['Means "a little bit", usually followed by an adjective with a negative connotation.'], vi: ['Có nghĩa là "hơi", thường đi sau là một tính từ mang hàm ý tiêu cực.'], zh: ['意思是“有一点”，通常后接带有负面含义的形容词。']}}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ['Review previous lesson (vocabulary, grammar).'], vi: ['Kiểm tra bài cũ (từ vựng, ngữ pháp).'], zh: ['复习上节课内容（词汇、语法）。'] } },
                        { type: 'During', description: { en: ['Review pronunciation.', 'Practice conversations.', 'Learn new material.'], vi: ['Ôn tập pinyin.', 'Thực hành hội thoại.', 'Học bài mới.'], zh: ['复习拼音。', '练习对话。', '学习新内容。'] } },
                        { type: 'Wrap-up', description: { en: ['Answer questions about the dialogue.', 'Do exercises from page 51.', 'Homework: Use the learned adverbs to make 3-5 sentences.'], vi: ['Trả lời các câu hỏi về đoạn thoại.', 'Làm và sửa bài tập trang 51.', 'BTVN: sử dụng các phó từ đã học để đặt câu (từ 3-5 câu).'], zh: ['回答对话相关问题。', '完成并订正第51页练习。', '家庭作业：使用所学副词造3-5个句子。'] } },
                    ]
                 }
            ]
        },
        {
            id: 11,
            title: { en: 'Unit 6: Why aren\'t you eating?', vi: 'Bài 6: Sao bạn không ăn?', zh: '第六单元: 你怎么不吃了' },
            lessons: [
                 {
                    id: 1101,
                    title: { en: 'The interrogative pronoun "怎么"', vi: 'Đại từ nghi vấn "怎么"', zh: '疑问代词“怎么”' },
                    aims: {
                        en: ['Learn to use the interrogative pronoun "怎么".', 'Learn to use verb reduplication.', 'Memorize vocabulary.'],
                        vi: ['Biết sử dụng đại từ nghi vấn 怎么 khi giao tiếp.', 'Biết cách dùng cấu trúc lặp lại từ.', 'Ghi nhớ từ vựng.'],
                        zh: ['学会在交流中使用疑问代词“怎么”。', '学会使用动词重叠结构。', '记住生词。']
                    },
                    vocabulary: [
                        { chinese: '门', pinyin: 'mén', vietnamese: 'cửa' },
                        { chinese: '外', pinyin: 'wài', vietnamese: 'bên ngoài' },
                        { chinese: '自行车', pinyin: 'zìxíngchē', vietnamese: 'xe đạp' },
                        { chinese: '羊肉', pinyin: 'yángròu', vietnamese: 'thịt cừu' },
                        { chinese: '好吃', pinyin: 'hǎochī', vietnamese: 'ngon' },
                        { chinese: '面条', pinyin: 'miàntiáo', vietnamese: 'mì sợi' }
                    ],
                    grammar: [
                        { title: { en: 'Interrogative pronoun 怎么 (zěnme)', vi: 'Đại từ nghi vấn 怎么', zh: '疑问代词“怎么”' }, explanation: { en: ['Used to ask "how" or "why". Structure: S + 怎么 + V/Adj?'], vi: ['Dùng để hỏi "thế nào" hoặc "tại sao". Cấu trúc: S + 怎么 + V/Adj?'], zh: ['用于询问“如何”或“为什么”。结构：S + 怎么 + V/Adj?']}},
                        { title: { en: 'Verb Reduplication', vi: 'Sự lặp lại động từ', zh: '动词重叠' }, explanation: { en: ['Reduplicating a verb suggests a casual, brief action. Example: 看看 (kànkan) - have a look.'], vi: ['Lặp lại động từ để chỉ hành động thông thường, ngắn gọn. Ví dụ: 看看 (kànkan) - nhìn xem.'], zh: ['动词重叠表示随意的、短暂的动作。例如：看看。']}}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ['Review previous lesson.'], vi: ['Kiểm tra bài cũ.'], zh: ['复习旧课。'] } },
                        { type: 'During', description: { en: ['Review pronunciation and practice conversation.', 'Learn new material.'], vi: ['Ôn tập phát âm và thực hành hội thoại.', 'Học bài mới.'], zh: ['复习发音和练习对话。', '学习新内容。'] } },
                        { type: 'Wrap-up', description: { en: ['Answer questions about the dialogue.', 'Group/pair activities to practice grammar.', 'Assign homework from the textbook.'], vi: ['Trả lời các câu hỏi về đoạn thoại.', 'Hoạt động nhóm/cặp: luyện tập ngữ pháp.', 'Dặn dò, BTVN: sách bài tập.'], zh: ['回答对话相关问题。', '小组/结对活动练习语法。', '布置课本作业。'] } },
                    ]
                 },
                 {
                    id: 1102,
                    title: { en: 'The "因为...所以..." construction', vi: 'Cấu trúc "因为...所以..."', zh: '“因为...所以...”结构' },
                    aims: {
                        en: ['Learn to use the "因为...所以..." construction to express cause and effect.', 'Memorize vocabulary, strokes, and radicals.'],
                        vi: ['Học sinh biết sử dụng cấu trúc 因为...所以...', 'Ghi nhớ từ vựng, nét viết và bộ.'],
                        zh: ['学会使用“因为...所以...”结构表达因果关系。', '记住生词、笔画和部首。']
                    },
                    vocabulary: [
                        { chinese: '打篮球', pinyin: 'dǎ lánqiú', vietnamese: 'chơi bóng rổ' },
                        { chinese: '因为', pinyin: 'yīnwèi', vietnamese: 'bởi vì' },
                        { chinese: '所以', pinyin: 'suǒyǐ', vietnamese: 'cho nên' },
                        { chinese: '游泳', pinyin: 'yóuyǒng', vietnamese: 'bơi' },
                        { chinese: '经常', pinyin: 'jīngcháng', vietnamese: 'thường xuyên' },
                        { chinese: '公斤', pinyin: 'gōngjīn', vietnamese: 'kilogram' },
                        { chinese: '姐姐', pinyin: 'jiějie', vietnamese: 'chị gái' }
                    ],
                    grammar: [
                        { title: { en: 'Construction 因为...所以... (yīnwèi...suǒyǐ...)', vi: 'Cấu trúc 因为...所以...', zh: '“因为...所以...”结构' }, explanation: { en: ['Expresses cause and effect, meaning "because...so...". Structure: 因为 + Cause, 所以 + Effect.'], vi: ['Diễn tả nguyên nhân và kết quả, có nghĩa là "bởi vì...cho nên...". Cấu trúc: 因为 + Nguyên nhân, 所以 + Kết quả.'], zh: ['表达因果关系，意思是“因为...所以...”。结构：因为 + 原因, 所以 + 结果。']}},
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ['Check homework.'], vi: ['Kiểm tra bài tập về nhà.'], zh: ['检查家庭作业。'] } },
                        { type: 'During', description: { en: ['Review and practice.', 'Learn new material.'], vi: ['Ôn tập và thực hành.', 'Học bài mới.'], zh: ['复习和练习。', '学习新内容。'] } },
                        { type: 'Wrap-up', description: { en: ['Group activity: use "因为...所以..." to make sentences.', 'Assign homework.'], vi: ['Hoạt động nhóm: sử dụng cấu trúc 因为...所以... để đặt câu.', 'Dặn dò, BTVN: sách bài tập.'], zh: ['小组活动：使用“因为...所以...”造句。', '布置作业。'] } },
                    ]
                 }
            ]
        },
        {
            id: 12,
            title: { en: 'Unit 7: Is your home far from the company?', vi: 'Bài 7: Nhà bạn có xa công ty không?', zh: '第七单元: 你家离公司远吗' },
            lessons: [
                 {
                    id: 1201,
                    title: { en: 'The verb "离" and particle "呢"', vi: 'Động từ "离" và trợ từ "呢"', zh: '动词“离”和助词“呢”' },
                    aims: {
                        en: ['Learn to use the adverb "还" in conversation.', 'Learn to use the verb "离" to express distance.', 'Learn to use the particle "呢".'],
                        vi: ['Biết sử dụng phó từ ngữ khí 还 khi giao tiếp.', 'Biết cách dùng động từ 离 để diễn tả khoảng cách.', 'Sử dụng được trợ từ ngữ khí 呢.'],
                        zh: ['学会在对话中使用语气副词“还”。', '学会用动词“离”表达距离。', '学会使用语气助词“呢”。']
                    },
                    vocabulary: [
                        { chinese: '教室', pinyin: 'jiàoshì', vietnamese: 'phòng học' },
                        { chinese: '机场', pinyin: 'jīchǎng', vietnamese: 'sân bay' },
                        { chinese: '路', pinyin: 'lù', vietnamese: 'đường' },
                        { chinese: '离', pinyin: 'lí', vietnamese: 'cách' },
                        { chinese: '公司', pinyin: 'gōngsī', vietnamese: 'công ty' },
                        { chinese: '远', pinyin: 'yuǎn', vietnamese: 'xa' },
                        { chinese: '公共汽车', pinyin: 'gōnggòng qìchē', vietnamese: 'xe buýt' },
                        { chinese: '小时', pinyin: 'xiǎoshí', vietnamese: 'tiếng đồng hồ' },
                        { chinese: '慢', pinyin: 'màn', vietnamese: 'chậm' },
                        { chinese: '快', pinyin: 'kuài', vietnamese: 'nhanh' }
                    ],
                    grammar: [
                        { title: { en: 'The verb 离 (lí)', vi: 'Động từ 离', zh: '动词“离”' }, explanation: { en: ['Used to express the distance between two places. Structure: A + 离 + B + (Adv) + Adj.'], vi: ['Dùng để diễn tả khoảng cách giữa hai nơi. Cấu trúc: A + 离 + B + (Phó từ) + Tính từ.'], zh: ['用于表达两地之间的距离。结构：A + 离 + B + (副词) + 形容词。']}},
                        { title: { en: 'The particle 呢 (ne)', vi: 'Trợ từ ngữ khí 呢', zh: '语气助词“呢”' }, explanation: { en: ['Used at the end of a sentence to indicate an ongoing action or state.'], vi: ['Dùng ở cuối câu để chỉ một hành động hoặc trạng thái đang diễn ra.'], zh: ['用在句末，表示动作或状态的持续。']}}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ['Check homework.'], vi: ['Kiểm tra bài tập về nhà.'], zh: ['检查作业。'] } },
                        { type: 'During', description: { en: ['Review and practice.', 'Learn new content.'], vi: ['Ôn tập và thực hành.', 'Học nội dung mới.'], zh: ['复习和练习。', '学习新内容。'] } },
                        { type: 'Wrap-up', description: { en: ['Answer questions about the dialogue.', 'Group activity: practice on page 69.', 'Assign homework.'], vi: ['Trả lời các câu hỏi về đoạn thoại.', 'Hoạt động nhóm: trang 69.', 'Dặn dò, BTVN: sách bài tập.'], zh: ['回答对话问题。', '小组活动：练习第69页。', '布置作业。'] } },
                    ]
                 },
                 {
                    id: 1202,
                    title: { en: 'The adverb "就"', vi: 'Phó từ "就"', zh: '副词“就”' },
                    aims: {
                        en: ['Learn to use the adverb "就" to indicate something happened early or quickly.', 'Memorize vocabulary and radicals.'],
                        vi: ['Học sinh biết sử dụng phó từ chỉ thời gian 就.', 'Ghi nhớ từ vựng và bộ.'],
                        zh: ['学会使用时间副词“就”表示事情发生得早或快。', '记住生词和部首。']
                    },
                    vocabulary: [
                        { chinese: '过', pinyin: 'guò', vietnamese: 'qua, đón' },
                        { chinese: '走', pinyin: 'zǒu', vietnamese: 'đi' },
                        { chinese: '到', pinyin: 'dào', vietnamese: 'đến' }
                    ],
                    grammar: [
                        { title: { en: 'The adverb 就 (jiù)', vi: 'Phó từ chỉ thời gian 就', zh: '时间副词“就”' }, explanation: { en: ['Indicates something happening sooner than expected. Structure: S + 就 + V + 了.'], vi: ['Chỉ một điều gì đó xảy ra sớm hơn dự kiến. Cấu trúc: S + 就 + V + 了.'], zh: ['表示某事比预期发生得早。结构：S + 就 + V + 了。']}},
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ['Check homework.'], vi: ['Kiểm tra bài tập về nhà.'], zh: ['检查作业。'] } },
                        { type: 'During', description: { en: ['Review and practice.', 'Learn new content.'], vi: ['Ôn tập và thực hành.', 'Học nội dung mới.'], zh: ['复习和练习。', '学习新内容。'] } },
                        { type: 'Wrap-up', description: { en: ['Answer questions from the dialogue.', 'Do exercises from page 67.', 'Assign homework.'], vi: ['Trả lời các câu hỏi về đoạn thoại (3, 4).', 'Làm và sửa bài tập trang 67.', 'Dặn dò, BTVN: sách bài tập.'], zh: ['回答对话问题。', '完成并订正第67页练习。', '布置作业。'] } },
                    ]
                 }
            ]
        },
        {
          id: 13,
          title: { en: 'Unit 8: Let me think about it and tell you later', vi: 'Bài 8: Để tôi nghĩ rồi nói bạn sau', zh: '第八单元: 让我想想再告诉你' },
          lessons: [
            {
              id: 1301,
              title: { en: "Question structure '..., 好吗?' & Adverb '再'", vi: "Cấu trúc câu hỏi '..., 好吗?' & Phó từ '再'", zh: "问句结构“..., 好吗?”和副词“再”" },
              aims: {
                  en: ["Learn to ask questions with '..., 好吗?'.", "Learn to use the adverb '再' in conversations.", "Memorize vocabulary."],
                  vi: ["Học sinh ghi nhớ câu hỏi có cấu trúc: ..., 好吗?.", "Áp dụng được phó từ 再 trong giao tiếp.", "Ghi nhớ từ vựng và bộ."],
                  zh: ["记住问句结构“..., 好吗?”。", "学会在对话中使用副词“再”。", "记住生词和部首。"]
              },
              vocabulary: [
                  { chinese: '在', pinyin: 'zài', vietnamese: 'đang, ở' },
                  { chinese: '让', pinyin: 'ràng', vietnamese: 'để, cho phép' },
                  { chinese: '告诉', pinyin: 'gàosu', vietnamese: 'nói cho biết' },
                  { chinese: '等', pinyin: 'děng', vietnamese: 'đợi' },
                  { chinese: '找', pinyin: 'zhǎo', vietnamese: 'tìm' },
                  { chinese: '事情', pinyin: 'shìqing', vietnamese: 'sự việc' },
              ],
              grammar: [
                  { title: { en: "Question structure with '..., 好吗?'", vi: "Cấu trúc câu hỏi với '..., 好吗?'", zh: "问句结构“..., 好吗?”" }, explanation: { en: ["Used at the end of a sentence to seek agreement or make a suggestion, similar to '..., okay?'."], vi: ["Dùng ở cuối câu để xin ý kiến hoặc đưa ra đề nghị, tương tự như '..., được không?'."], zh: ["用在句末，征求同意或提出建议，类似于“..., 好吗?”。"] }},
                  { title: { en: "The adverb '再' (zài)", vi: "Phó từ '再'", zh: "副词“再”" }, explanation: { en: ["Indicates the repetition or continuation of an action in the future. Structure: S + 再 + V (+O)."], vi: ["Chỉ sự lặp lại hoặc tiếp tục của một hành động trong tương lai. Cấu trúc: S + 再 + V (+O)."], zh: ["表示将来动作的重复或继续。结构：S + 再 + V (+O)。"] }}
              ],
              activities: [
                  { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                  { type: 'During', description: { en: ["Review vocabulary and pronunciation.", "Learn new grammar points and practice conversations."], vi: ["Ôn tập từ vựng và phát âm.", "Học ngữ pháp mới và thực hành hội thoại."], zh: ["复习生词和发音。", "学习新语法点并练习对话。"] } },
                  { type: 'Wrap-up', description: { en: ["Answer questions about the dialogue.", "Praise interactive students.", "Assign homework."], vi: ["Trả lời các câu hỏi về đoạn thoại (1, 2).", "Tuyên dương bạn được nhiều điểm tương tác nhất qua các hoạt động.", "Dặn dò, BTVN: sách bài tập."], zh: ["回答对话问题。", "表扬互动积极的学生。", "布置作业。"] } },
              ]
            },
            {
              id: 1302,
              title: { en: "Pivotal Sentences & Verb Reduplication", vi: "Câu kiêm ngữ & Lặp lại động từ", zh: "兼语句和动词重叠" },
              aims: {
                  en: ["Learn to use pivotal sentences.", "Learn to use verb reduplication to express a casual action.", "Memorize vocabulary."],
                  vi: ["Học sinh ghi nhớ ngữ pháp câu kiêm ngữ.", "Biết cách sử dụng sự lặp lại động từ để diễn đạt trong giao tiếp.", "Ghi nhớ từ vựng."],
                  zh: ["记住兼语句语法。", "学会在对话中使用动词重叠来表达。", "记住生词。"]
              },
              vocabulary: [
                  { chinese: '服务员', pinyin: 'fúwùyuán', vietnamese: 'nhân viên phục vụ' },
                  { chinese: '白', pinyin: 'bái', vietnamese: 'trắng' },
                  { chinese: '黑', pinyin: 'hēi', vietnamese: 'đen' },
                  { chinese: '贵', pinyin: 'guì', vietnamese: 'đắt' },
              ],
              grammar: [
                  { title: { en: "Pivotal Sentence", vi: "Câu kiêm ngữ", zh: "兼语句" }, explanation: { en: ["A sentence where the object of the first verb is also the subject of the second verb. Structure: S + V1 + O/S2 + V2 (+O2)."], vi: ["Câu có tân ngữ của động từ thứ nhất đồng thời là chủ ngữ của động từ thứ hai. Cấu trúc: S + V1 + O/S2 + V2 (+O2)."], zh: ["第一个动词的宾语同时是第二个动词的主语的句子。结构：S + V1 + O/S2 + V2 (+O2)。"] }},
                  { title: { en: "Reduplication of Verbs", vi: "Sự lặp lại động từ", zh: "动词重叠" }, explanation: { en: ["Single-syllable verbs can be reduplicated (V+V), and two-syllable verbs can be reduplicated (AB+AB) to indicate a short, casual action."], vi: ["Động từ một âm tiết có thể lặp lại (V+V), và động từ hai âm tiết có thể lặp lại (AB+AB) để chỉ một hành động ngắn, ngẫu nhiên."], zh: ["单音节动词可以重叠(V+V)，双音节动词可以重叠(AB+AB)，表示短暂、随意的动作。"] }}
              ],
              activities: [
                  { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                  { type: 'During', description: { en: ["Review vocabulary and pronunciation.", "Learn new grammar and practice with examples."], vi: ["Ôn tập từ vựng và phát âm.", "Học ngữ pháp mới và luyện tập với ví dụ."], zh: ["复习生词和发音。", "学习新语法并用例子练习。"] } },
                  { type: 'Wrap-up', description: { en: ["Answer questions about the dialogue (3, 4).", "Do exercises on page 76.", "Homework: Use learned verbs to practice reduplication."], vi: ["Trả lời các câu hỏi về đoạn thoại (3, 4).", "Làm và sửa bài tập trang 76.", "Dặn dò, BTVN: sử dụng những động từ đã học để áp dụng cấu trúc lặp lại động từ."], zh: ["回答对话问题(3, 4)。", "完成并订正76页的练习。", "作业：用学过的动词练习重叠。"] } },
              ]
            }
          ]
        },
        {
            id: 14,
            title: { en: "Unit 9: There were too many questions, I didn't finish", vi: 'Bài 9: Nhiều câu hỏi quá, tôi làm không hết', zh: '第九单元: 题太多，我没做完' },
            lessons: [
                {
                    id: 1401,
                    title: { en: 'Preposition "从" and Ordinal Numbers', vi: 'Giới từ "从" và số thứ tự', zh: '介词“从”和序数词' },
                    aims: {
                        en: ['Learn to use the preposition "从".', 'Learn to express ordinal numbers.', 'Memorize vocabulary and radicals.'],
                        vi: ['Biết cách sử dụng giới từ 从.', 'Biết cách diễn đạt thứ tự.', 'Ghi nhớ từ vựng và bộ.'],
                        zh: ['学会使用介词“从”。', '学会表达序数。', '记住生词和部首。']
                    },
                    vocabulary: [
                        { chinese: '错', pinyin: 'cuò', vietnamese: 'sai' },
                        { chinese: '从', pinyin: 'cóng', vietnamese: 'từ' },
                        { chinese: '跳舞', pinyin: 'tiàowǔ', vietnamese: 'nhảy múa' },
                        { chinese: '第一', pinyin: 'dì yī', vietnamese: 'thứ nhất' },
                        { chinese: '希望', pinyin: 'xīwàng', vietnamese: 'hy vọng' },
                        { chinese: '问题', pinyin: 'wèntí', vietnamese: 'vấn đề, câu hỏi' },
                        { chinese: '欢迎', pinyin: 'huānyíng', vietnamese: 'hoan nghênh' }
                    ],
                    grammar: [
                        { title: { en: 'The preposition "从" (cóng)', vi: 'Giới từ "从"', zh: '介词“从”' }, explanation: { en: ['Indicates a starting point in time or space. Structure: 从 + A + 到 + B.'], vi: ['Chỉ điểm xuất phát về thời gian hoặc không gian. Cấu trúc: 从 + A + 到 + B.'], zh: ['表示时间或空间的起点。结构：从 + A + 到 + B。']}},
                        { title: { en: 'Ordinal Numbers', vi: 'Số thứ tự', zh: '序数词' }, explanation: { en: ['Formed by adding "第" (dì) before a number. Structure: 第 + Number + Measure Word + Noun.'], vi: ['Được hình thành bằng cách thêm "第" (dì) trước một số. Cấu trúc: 第 + Số + Lượng từ + Danh từ.'], zh: ['通过在数字前加“第”构成。结构：第 + 数字 + 量词 + 名词。']}}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ['Check homework.'], vi: ['Kiểm tra bài tập về nhà.'], zh: ['检查作业。'] } },
                        { type: 'During', description: { en: ['Learn new vocabulary and grammar.', 'Practice with sentence examples.'], vi: ['Học từ vựng và ngữ pháp mới.', 'Luyện tập với các ví dụ câu.'], zh: ['学习新词汇和语法。', '用例句练习。'] } },
                        { type: 'Wrap-up', description: { en: ['Answer questions about the dialogue.', 'Assign homework.'], vi: ['Trả lời các câu hỏi về đoạn thoại.', 'Dặn dò, BTVN: sách bài tập.'], zh: ['回答对话问题。', '布置作业。'] } },
                    ]
                },
                {
                    id: 1402,
                    title: { en: 'Resultative Complement', vi: 'Bổ ngữ kết quả', zh: '结果补语' },
                    aims: {
                        en: ['Learn to use resultative complements to describe the result of an action.', 'Memorize vocabulary.'],
                        vi: ['Biết cách sử dụng bổ ngữ chỉ kết quả để diễn đạt.', 'Ghi nhớ từ vựng.'],
                        zh: ['学会使用结果补语来描述动作的结果。', '记住生词。']
                    },
                    vocabulary: [
                        { chinese: '上班', pinyin: 'shàngbān', vietnamese: 'đi làm' },
                        { chinese: '懂', pinyin: 'dǒng', vietnamese: 'hiểu' },
                        { chinese: '完', pinyin: 'wán', vietnamese: 'xong' },
                        { chinese: '题', pinyin: 'tí', vietnamese: 'câu hỏi, đề' }
                    ],
                    grammar: [
                        { title: { en: 'Resultative Complement', vi: 'Bổ ngữ kết quả', zh: '结果补语' }, explanation: { en: ['A complement that follows a verb to indicate the result of the action. Affirmative: S + V + Resultative Complement (+ O). Negative: S + 没有 + V + Resultative Complement (+ O).'], vi: ['Bổ ngữ đi sau động từ để chỉ kết quả của hành động. Khẳng định: S + V + Bổ ngữ kết quả (+ O). Phủ định: S + 没有 + V + Bổ ngữ kết quả (+ O).'], zh: ['跟在动词后面表示动作结果的补语。肯定式：S + V + 结果补语 (+ O)。否定式：S + 没有 + V + 结果补语 (+ O)。']}},
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ['Check homework.'], vi: ['Kiểm tra bài tập về nhà.'], zh: ['检查作业。'] } },
                        { type: 'During', description: { en: ['Learn new vocabulary and grammar.', 'Practice with sentence examples.'], vi: ['Học từ vựng và ngữ pháp mới.', 'Luyện tập với các ví dụ câu.'], zh: ['学习新词汇和语法。', '用例句练习。'] } },
                        { type: 'Wrap-up', description: { en: ['Do exercises on page 84.', 'Homework: make 3-5 sentences with resultative complements.'], vi: ['Làm và sửa bài tập trang 84.', 'BTVN: đặt 3-5 câu với bổ ngữ chỉ kết quả.'], zh: ['完成并订正第84页的练习。', '家庭作业：用结果补语造3-5个句子。'] } },
                    ]
                }
            ]
        },
        {
            id: 15,
            title: { en: "Unit 10: Stop looking, the phone is on the table", vi: 'Bài 10: Đừng tìm nữa, điện thoại ở trên bàn', zh: '第十单元: 别找了，手机在桌子上呢' },
            lessons: [
                {
                    id: 1501,
                    title: { en: 'Imperative Sentences and the Preposition "对"', vi: 'Câu cầu khiến và giới từ "对"', zh: '祈使句和介词“对”' },
                    aims: {
                        en: ['Learn to use imperative sentences.', 'Learn to use the preposition "对".', 'Memorize vocabulary and radicals.'],
                        vi: ['Biết cách dùng cấu trúc câu cầu khiến.', 'Biết sử dụng ngữ pháp với giới từ 对.', 'Ghi nhớ từ vựng và bộ.'],
                        zh: ['学会使用祈使句。', '学会使用介词“对”。', '记住生词和部首。']
                    },
                    vocabulary: [
                        { chinese: '课', pinyin: 'kè', vietnamese: 'bài học' },
                        { chinese: '帮助', pinyin: 'bāngzhù', vietnamese: 'giúp đỡ' },
                        { chinese: '别', pinyin: 'bié', vietnamese: 'đừng' },
                        { chinese: '哥哥', pinyin: 'gēge', vietnamese: 'anh trai' },
                        { chinese: '鸡蛋', pinyin: 'jīdàn', vietnamese: 'trứng gà' },
                        { chinese: '西瓜', pinyin: 'xīguā', vietnamese: 'dưa hấu' },
                        { chinese: '正在', pinyin: 'zhèngzài', vietnamese: 'đang' },
                        { chinese: '手机', pinyin: 'shǒujī', vietnamese: 'điện thoại di động' },
                        { chinese: '洗', pinyin: 'xǐ', vietnamese: 'rửa, giặt' }
                    ],
                    grammar: [
                        { title: { en: 'Imperative Sentences', vi: 'Câu cầu khiến', zh: '祈使句' }, explanation: { en: ['Used to make requests or give commands. Common forms include "别 + V" (don\'t do...) and "请 + V" (please do...).'], vi: ['Dùng để đưa ra yêu cầu hoặc mệnh lệnh. Các dạng phổ biến bao gồm "别 + V" (đừng...) và "请 + V" (mời/vui lòng...).'], zh: ['用于提出请求或下达命令。常见形式有“别 + V”（不要做……）和“请 + V”（请做……）。']}},
                        { title: { en: 'The preposition "对" (duì)', vi: 'Giới từ "对"', zh: '介词“对”' }, explanation: { en: ['Indicates the target of an action or attitude, meaning "to" or "for". Example: 他对我很好 (He is very good to me).'], vi: ['Chỉ đối tượng của hành động hoặc thái độ, có nghĩa là "đối với". Ví dụ: 他对我很好 (Anh ấy đối với tôi rất tốt).'], zh: ['表示动作或态度的对象，意思是“向”或“对于”。例如：他对我很好。']}},
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ['Check homework.'], vi: ['Kiểm tra bài tập về nhà.'], zh: ['检查作业。'] } },
                        { type: 'During', description: { en: ['Learn new vocabulary and grammar.', 'Practice with dialogues.'], vi: ['Học từ vựng và ngữ pháp mới.', 'Luyện tập với các đoạn hội thoại.'], zh: ['学习新词汇和语法。', '用对话练习。'] } },
                        { type: 'Wrap-up', description: { en: ['Do exercises on page 91.', 'Assign homework.'], vi: ['Làm và sửa bài tập trang 91.', 'Dặn dò, BTVN: sách bài tập.'], zh: ['完成并订正第91页的练习。', '布置作业。'] } },
                    ]
                }
            ]
        },
        {
            id: 16,
            title: { en: 'Unit 11: He is three years older than me', vi: 'Bài 11: Anh ấy lớn hơn tôi ba tuổi', zh: '第十一单元: 他比我大三岁' },
            lessons: [
                {
                    id: 1601,
                    title: { en: 'Verb Phrases as Attributives & "比" Sentences (Part 1)', vi: 'Cụm động từ làm định ngữ & Câu so sánh "比" (Phần 1)', zh: '动词短语作定语和“比”字句（一）' },
                    aims: {
                        en: ['Learn to use verb/verb phrases as attributives.', 'Learn to make comparisons with "比".', 'Memorize vocabulary.'],
                        vi: ['Sử dụng được cấu trúc có động từ/cụm động từ làm định ngữ.', 'Biết cách diễn đạt ngữ pháp so sánh với từ 比.', 'Ghi nhớ từ vựng.'],
                        zh: ['学会使用动词/动词短语作定语。', '学会用“比”进行比较。', '记住生词。']
                    },
                    vocabulary: [
                        { chinese: '唱歌', pinyin: 'chànggē', vietnamese: 'ca hát' },
                        { chinese: '男', pinyin: 'nán', vietnamese: 'nam' },
                        { chinese: '女', pinyin: 'nǚ', vietnamese: 'nữ' },
                        { chinese: '孩子', pinyin: 'háizi', vietnamese: 'đứa trẻ' },
                        { chinese: '右边', pinyin: 'yòubiān', vietnamese: 'bên phải' },
                        { chinese: '比', pinyin: 'bǐ', vietnamese: 'so với' }
                    ],
                    grammar: [
                        { title: { en: 'Verb/Verb Phrase as Attributive', vi: 'Động từ/Cụm động từ làm định ngữ', zh: '动词/动词短语作定语' }, explanation: { en: ['A verb or verb phrase can be placed before "的" to modify a noun. Example: 唱歌的女孩 (the girl who is singing).'], vi: ['Một động từ hoặc cụm động từ có thể được đặt trước "的" để bổ nghĩa cho danh từ. Ví dụ: 唱歌的女孩 (cô gái đang hát).'], zh: ['动词或动词短语可以放在“的”前来修饰名词。例如：唱歌的女孩。']}},
                        { title: { en: 'The "比" sentence (1)', vi: 'Câu có từ "比" (1)', zh: '“比”字句（一）' }, explanation: { en: ['Used for comparison. Structure: A + 比 + B + Adj. To specify the difference: A + 比 + B + Adj + Numeral-Measure Word Phrase.'], vi: ['Dùng để so sánh. Cấu trúc: A + 比 + B + Tính từ. Để chỉ rõ sự khác biệt: A + 比 + B + Tính từ + Cụm số-lượng từ.'], zh: ['用于比较。结构：A + 比 + B + 形容词。要指明差异：A + 比 + B + 形容词 + 数量短语。']}},
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ['Check homework.'], vi: ['Kiểm tra bài tập về nhà.'], zh: ['检查作业。'] } },
                        { type: 'During', description: { en: ['Learn new vocabulary and grammar.', 'Practice comparisons.'], vi: ['Học từ vựng và ngữ pháp mới.', 'Thực hành so sánh.'], zh: ['学习新词汇和语法。', '练习比较。'] } },
                        { type: 'Wrap-up', description: { en: ['Practice activity on page 101.', 'Assign homework.'], vi: ['Hoạt động trang 101.', 'Dặn dò, BTVN: sách bài tập.'], zh: ['练习第101页的活动。', '布置作业。'] } },
                    ]
                },
                {
                    id: 1602,
                    title: { en: 'The Modal Verb "可能"', vi: 'Trợ động từ "可能"', zh: '能愿动词“可能”' },
                    aims: {
                        en: ['Learn to use the modal verb "可能".', 'Memorize vocabulary and radicals.'],
                        vi: ['Biết cách dùng trợ động từ 可能.', 'Ghi nhớ từ vựng và bộ.'],
                        zh: ['学会使用能愿动词“可能”。', '记住生词和部首。']
                    },
                    vocabulary: [
                        { chinese: '便宜', pinyin: 'piányi', vietnamese: 'rẻ' },
                        { chinese: '说话', pinyin: 'shuōhuà', vietnamese: 'nói chuyện' },
                        { chinese: '可能', pinyin: 'kěnéng', vietnamese: 'có thể, khả năng' },
                        { chinese: '去年', pinyin: 'qùnián', vietnamese: 'năm ngoái' },
                        { chinese: '姓', pinyin: 'xìng', vietnamese: 'họ' }
                    ],
                    grammar: [
                        { title: { en: 'The Modal Verb "可能" (kěnéng)', vi: 'Trợ động từ "可能"', zh: '能愿动词“可能”' }, explanation: { en: ['Indicates possibility, meaning "may" or "might". Structure: S + 可能 + V/Adj.'], vi: ['Chỉ khả năng, có nghĩa là "có thể". Cấu trúc: S + 可能 + V/Adj.'], zh: ['表示可能性，意思是“也许”或“可能”。结构：S + 可能 + V/形容词。']}},
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ['Check homework.'], vi: ['Kiểm tra bài tập về nhà.'], zh: ['检查作业。'] } },
                        { type: 'During', description: { en: ['Learn new vocabulary and grammar.', 'Practice with examples.'], vi: ['Học từ vựng và ngữ pháp mới.', 'Luyện tập với ví dụ.'], zh: ['学习新词汇和语法。', '用例子练习。'] } },
                        { type: 'Wrap-up', description: { en: ['Do exercises on page 100.', 'Assign homework.'], vi: ['Làm và sửa bài tập trang 100.', 'Dặn dò, BTVN: sách bài tập.'], zh: ['完成并订正第100页的练习。', '布置作业。'] } },
                    ]
                }
            ]
        },
        {
            id: 17,
            title: { en: "Unit 12: You're wearing too little", vi: 'Bài 12: Bạn mặc ít quá', zh: '第十二单元: 你穿得太少了' },
            lessons: [
                {
                    id: 1701,
                    title: { en: 'Complement of State & "比" Sentences (Part 2)', vi: 'Bổ ngữ trạng thái & Câu "比" (Phần 2)', zh: '状态补语和“比”字句（二）' },
                    aims: {
                        en: ['Learn to use the complement of state.', 'Learn more complex "比" comparison sentences.', 'Memorize vocabulary and radicals.'],
                        vi: ['Biết sử dụng bổ ngữ chỉ trạng thái để diễn đạt.', 'Biết cách sử dụng ngữ pháp so sánh với từ 比 (phần 2).', 'Ghi nhớ từ vựng và bộ.'],
                        zh: ['学会使用状态补语。', '学习更复杂的“比”字句。', '记住生词和部首。']
                    },
                    vocabulary: [
                        { chinese: '得', pinyin: 'de', vietnamese: '(trợ từ)' },
                        { chinese: '妻子', pinyin: 'qīzi', vietnamese: 'vợ' },
                        { chinese: '雪', pinyin: 'xuě', vietnamese: 'tuyết' },
                        { chinese: '零', pinyin: 'líng', vietnamese: 'số không' },
                        { chinese: '度', pinyin: 'dù', vietnamese: 'độ' },
                        { chinese: '穿', pinyin: 'chuān', vietnamese: 'mặc' },
                        { chinese: '进', pinyin: 'jìn', vietnamese: 'vào' },
                        { chinese: '弟弟', pinyin: 'dìdi', vietnamese: 'em trai' },
                        { chinese: '近', pinyin: 'jìn', vietnamese: 'gần' }
                    ],
                    grammar: [
                        { title: { en: 'Complement of State', vi: 'Bổ ngữ chỉ trạng thái', zh: '状态补语' }, explanation: { en: ['Describes the state or manner of an action. Structure: S + V + 得 + Adj. If there is an object: S + V + O + V + 得 + Adj.'], vi: ['Miêu tả trạng thái hoặc cách thức của một hành động. Cấu trúc: S + V + 得 + Adj. Nếu có tân ngữ: S + V + O + V + 得 + Adj.'], zh: ['描述动作的状态或方式。结构：S + V + 得 + 形容词。如果有宾语：S + V + O + V + 得 + 形容词。']}},
                        { title: { en: 'The "比" sentence (2)', vi: 'Câu có từ "比" (2)', zh: '“比”字句（二）' }, explanation: { en: ['Comparing the manner of an action. Structure: A + 比 + B + V + 得 + Adj. or A + V + 得 + 比 + B + Adj.'], vi: ['So sánh cách thức của một hành động. Cấu trúc: A + 比 + B + V + 得 + Adj. hoặc A + V + 得 + 比 + B + Adj.'], zh: ['比较动作的方式。结构：A + 比 + B + V + 得 + 形容词。或 A + V + 得 + 比 + B + 形容词。']}},
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ['Check homework.'], vi: ['Kiểm tra bài tập về nhà.'], zh: ['检查作业。'] } },
                        { type: 'During', description: { en: ['Learn new vocabulary and grammar.', 'Practice describing actions.'], vi: ['Học từ vựng và ngữ pháp mới.', 'Thực hành miêu tả hành động.'], zh: ['学习新词汇和语法。', '练习描述动作。'] } },
                        { type: 'Wrap-up', description: { en: ['Do exercises on page 108.', 'Assign homework.'], vi: ['Làm và sửa bài tập trang 108.', 'Dặn dò, BTVN: sách bài tập.'], zh: ['完成并订正第108页的练习。', '布置作业。'] } },
                    ]
                }
            ]
        },
        {
            id: 18,
            title: { en: 'Unit 13: The door is open', vi: 'Bài 13: Cửa đang mở', zh: '第十三单元: 门开着呢' },
            lessons: [
                {
                    id: 1801,
                    title: { en: 'The Dynamic Particle "着"', vi: 'Trợ từ động thái "着"', zh: '动态助词“着”' },
                    aims: {
                        en: ['Learn to use the dynamic particle "着" to indicate a continuous state.', 'Memorize vocabulary and radicals.'],
                        vi: ['Biết cách diễn đạt với trợ từ động thái 着.', 'Ghi nhớ từ vựng và bộ.'],
                        zh: ['学会使用动态助词“着”表示持续状态。', '记住生词和部首。']
                    },
                    vocabulary: [
                        { chinese: '着', pinyin: 'zhe', vietnamese: '(trợ từ)' },
                        { chinese: '手', pinyin: 'shǒu', vietnamese: 'tay' },
                        { chinese: '拿', pinyin: 'ná', vietnamese: 'cầm, lấy' },
                        { chinese: '铅笔', pinyin: 'qiānbǐ', vietnamese: 'bút chì' },
                        { chinese: '班', pinyin: 'bān', vietnamese: 'lớp' },
                        { chinese: '笑', pinyin: 'xiào', vietnamese: 'cười' }
                    ],
                    grammar: [
                        { title: { en: 'The Dynamic Particle "着" (zhe)', vi: 'Trợ từ động thái "着"', zh: '动态助词“着”' }, explanation: { en: ['Indicates the continuation of an action or state. Structure: S + V + 着 (+ O).'], vi: ['Chỉ sự tiếp diễn của một hành động hoặc trạng thái. Cấu trúc: S + V + 着 (+ O).'], zh: ['表示动作或状态的持续。结构：S + V + 着 (+ O)。']}},
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ['Check homework.'], vi: ['Kiểm tra bài tập về nhà.'], zh: ['检查作业。'] } },
                        { type: 'During', description: { en: ['Learn new vocabulary and grammar.', 'Describe pictures using "着".'], vi: ['Học từ vựng và ngữ pháp mới.', 'Miêu tả tranh dùng "着".'], zh: ['学习新词汇和语法。', '用“着”描述图片。'] } },
                        { type: 'Wrap-up', description: { en: ['Answer questions about the dialogue.', 'Assign homework.'], vi: ['Trả lời các câu hỏi về đoạn thoại.', 'Dặn dò, BTVN: sách bài tập.'], zh: ['回答对话问题。', '布置作业。'] } },
                    ]
                },
                {
                    id: 1802,
                    title: { en: 'Rhetorical Question "不是...吗?" & Preposition "往"', vi: 'Câu hỏi tu từ "不是...吗?" & Giới từ "往"', zh: '反问句“不是...吗?”和介词“往”' },
                    aims: {
                        en: ['Learn to use the rhetorical question "不是...吗?".', 'Learn to use the preposition "往" to indicate direction.', 'Memorize vocabulary.'],
                        vi: ['Biết cách sử dụng câu hỏi có cấu trúc: 不是...吗?', 'Sử dụng được giới từ 往 khi giao tiếp.', 'Ghi nhớ từ vựng.'],
                        zh: ['学会使用反问句“不是...吗?”。', '学会使用介词“往”表示方向。', '记住生词。']
                    },
                    vocabulary: [
                        { chinese: '长', pinyin: 'zhǎng', vietnamese: 'trưởng, lớn' },
                        { chinese: '宾馆', pinyin: 'bīnguǎn', vietnamese: 'khách sạn' },
                        { chinese: '一直', pinyin: 'yìzhí', vietnamese: 'thẳng, luôn' },
                        { chinese: '往', pinyin: 'wǎng', vietnamese: 'về phía' },
                        { chinese: '路口', pinyin: 'lùkǒu', vietnamese: 'ngã đường' }
                    ],
                    grammar: [
                        { title: { en: 'Rhetorical Question "不是...吗?"', vi: 'Câu hỏi tu từ "不是...吗?"', zh: '反问句“不是...吗?”' }, explanation: { en: ['A rhetorical question used to confirm a fact or express surprise, similar to "Isn\'t it...?".'], vi: ['Một câu hỏi tu từ được sử dụng để xác nhận một sự thật hoặc bày tỏ sự ngạc nhiên, tương tự như "Chẳng phải là... sao?".'], zh: ['用于确认事实或表示惊讶的反问句，类似于“难道不是……吗？”。']}},
                        { title: { en: 'The preposition "往" (wǎng)', vi: 'Giới từ "往"', zh: '介词“往”' }, explanation: { en: ['Indicates direction, meaning "towards". Structure: 往 + Direction + Verb.'], vi: ['Chỉ phương hướng, có nghĩa là "về phía". Cấu trúc: 往 + Phương hướng + Động từ.'], zh: ['表示方向，意思是“向”。结构：往 + 方向 + 动词。']}},
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ['Check homework.'], vi: ['Kiểm tra bài tập về nhà.'], zh: ['检查作业。'] } },
                        { type: 'During', description: { en: ['Learn new vocabulary and grammar.', 'Practice asking for directions.'], vi: ['Học từ vựng và ngữ pháp mới.', 'Thực hành hỏi đường.'], zh: ['学习新词汇和语法。', '练习问路。'] } },
                        { type: 'Wrap-up', description: { en: ['Do exercises on page 116.', 'Assign homework.'], vi: ['Làm và sửa bài tập trang 116.', 'Dặn dò, BTVN: sách bài tập.'], zh: ['完成并订正第116页的练习。', '布置作业。'] } },
                    ]
                }
            ]
        },
        {
            id: 19,
            title: { en: 'Unit 14: Have you seen that movie?', vi: 'Bài 14: Bạn đã xem phim đó chưa?', zh: '第十四单元: 你看过那个电影吗' },
            lessons: [
                {
                    id: 1901,
                    title: { en: 'The Dynamic Particle "过" & "虽然...但是..."', vi: 'Trợ từ động thái "过" & "虽然...但是..."', zh: '动态助词“过”和“虽然...但是...”' },
                    aims: {
                        en: ['Learn to use the dynamic particle "过" to talk about past experiences.', 'Learn to use the conjunction "虽然...但是...".', 'Memorize vocabulary.'],
                        vi: ['Biết cách sử dụng trợ từ động thái 过 trong giao tiếp.', 'Biết cách dùng cấu trúc: 虽然...但是 để diễn đạt.', 'Ghi nhớ từ vựng.'],
                        zh: ['学会使用动态助词“过”谈论过去经历。', '学会使用连词“虽然...但是...”。', '记住生词。']
                    },
                    vocabulary: [
                        { chinese: '有意思', pinyin: 'yǒu yìsi', vietnamese: 'thú vị' },
                        { chinese: '但是', pinyin: 'dànshì', vietnamese: 'nhưng' },
                        { chinese: '虽然', pinyin: 'suīrán', vietnamese: 'tuy' },
                        { chinese: '次', pinyin: 'cì', vietnamese: 'lần' },
                        { chinese: '玩儿', pinyin: 'wánr', vietnamese: 'chơi' },
                        { chinese: '晴', pinyin: 'qíng', vietnamese: 'trời trong' },
                        { chinese: '百', pinyin: 'bǎi', vietnamese: 'trăm' }
                    ],
                    grammar: [
                        { title: { en: 'The Dynamic Particle "过" (guò)', vi: 'Trợ từ động thái "过"', zh: '动态助词“过”' }, explanation: { en: ['Indicates a past experience. Affirmative: S + V + 过 + O. Negative: S + 没有 + V + 过 + O.'], vi: ['Chỉ một kinh nghiệm trong quá khứ. Khẳng định: S + V + 过 + O. Phủ định: S + 没有 + V + 过 + O.'], zh: ['表示过去的经历。肯定式：S + V + 过 + O。否定式：S + 没有 + V + 过 + O。']}},
                        { title: { en: 'The structure "虽然...但是..."', vi: 'Cấu trúc "虽然...但是..."', zh: '“虽然...但是...”结构' }, explanation: { en: ['Means "although...but...". Structure: 虽然 + Clause 1, 但是 + Clause 2.'], vi: ['Có nghĩa là "tuy...nhưng...". Cấu trúc: 虽然 + Vế 1, 但是 + Vế 2.'], zh: ['意思是“虽然……但是……”。结构：虽然 + 分句1，但是 + 分句2。']}},
                        { title: { en: 'The Frequency Complement "次" (cì)', vi: 'Bổ ngữ tần suất "次"', zh: '频率补语“次”' }, explanation: { en: ['Indicates the number of times an action has occurred. Structure: S + V + 过 + (Number + 次) + O.'], vi: ['Chỉ số lần một hành động đã xảy ra. Cấu trúc: S + V + 过 + (Số + 次) + O.'], zh: ['表示动作发生的次数。结构：S + V + 过 + (数量 + 次) + O。']}},
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ['Check homework.'], vi: ['Kiểm tra bài tập về nhà.'], zh: ['检查作业。'] } },
                        { type: 'During', description: { en: ['Learn new vocabulary and grammar.', 'Talk about past experiences.'], vi: ['Học từ vựng và ngữ pháp mới.', 'Nói về những trải nghiệm trong quá khứ.'], zh: ['学习新词汇和语法。', '谈论过去的经历。'] } },
                        { type: 'Wrap-up', description: { en: ['Prepare a 3-5 sentence paragraph about an experience.', 'Assign homework.'], vi: ['Chuẩn bị một đoạn văn từ 3-5 câu, nói về một trải nghiệm nào đó.', 'Dặn dò, BTVN: sách bài tập.'], zh: ['准备一个3-5句话的段落，描述一次经历。', '布置作业。'] } },
                    ]
                }
            ]
        },
        {
            id: 20,
            title: { en: "Unit 15: New Year is coming", vi: 'Bài 15: Năm mới sắp đến rồi', zh: '第十五单元: 新年就要到了' },
            lessons: [
                {
                    id: 2001,
                    title: { en: 'The "要...了" and "都...了" Structures', vi: 'Cấu trúc "要...了" và "都...了"', zh: '“要...了”和“都...了”结构' },
                    aims: {
                        en: ['Learn to use "要...了" to indicate an imminent action.', 'Learn to use "都...了" to express complaint or emphasis.', 'Memorize vocabulary and radicals.'],
                        vi: ['Biết cách áp dụng cấu trúc diễn tả trạng thái của hành động 要...了.', 'Biết cách sử dụng cấu trúc 都...了 để diễn đạt.', 'Ghi nhớ từ vựng và bộ.'],
                        zh: ['学会使用“要...了”表示即将发生的动作。', '学会使用“都...了”表达抱怨或强调。', '记住生词和部首。']
                    },
                    vocabulary: [
                        { chinese: '新年', pinyin: 'xīnnián', vietnamese: 'năm mới' },
                        { chinese: '票', pinyin: 'piào', vietnamese: 'vé' },
                        { chinese: '火车站', pinyin: 'huǒchēzhàn', vietnamese: 'ga tàu hỏa' },
                        { chinese: '大家', pinyin: 'dàjiā', vietnamese: 'mọi người' },
                        { chinese: '更', pinyin: 'gèng', vietnamese: 'càng' },
                        { chinese: '妹妹', pinyin: 'mèimei', vietnamese: 'em gái' },
                        { chinese: '阴', pinyin: 'yīn', vietnamese: 'âm u' }
                    ],
                    grammar: [
                        { title: { en: 'The "要...了" structure', vi: 'Cấu trúc "要...了"', zh: '“要...了”结构' }, explanation: { en: ['Indicates that an action is about to happen. Can be preceded by "快" or "就". Structure: (快/就)要 + V + 了.'], vi: ['Chỉ một hành động sắp xảy ra. Có thể có "快" hoặc "就" đứng trước. Cấu trúc: (快/就)要 + V + 了.'], zh: ['表示动作即将发生。前面可以加“快”或“就”。结构：(快/就)要 + V + 了。']}},
                        { title: { en: 'The "都...了" structure', vi: 'Cấu trúc "都...了"', zh: '“都...了”结构' }, explanation: { en: ['Used to emphasize a situation, often with a tone of complaint or surprise. Structure: 都 + ... + 了.'], vi: ['Dùng để nhấn mạnh một tình huống, thường với giọng phàn nàn hoặc ngạc nhiên. Cấu trúc: 都 + ... + 了.'], zh: ['用于强调情况，常带有抱怨或惊讶的语气。结构：都 + ... + 了。']}},
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ['Check homework.'], vi: ['Kiểm tra bài tập về nhà.'], zh: ['检查作业。'] } },
                        { type: 'During', description: { en: ['Learn new vocabulary and grammar.', 'Practice making sentences.'], vi: ['Học từ vựng và ngữ pháp mới.', 'Thực hành đặt câu.'], zh: ['学习新词汇和语法。', '练习造句。'] } },
                        { type: 'Wrap-up', description: { en: ['Do exercises on page 131.', 'Review for the final test.'], vi: ['Làm và sửa bài tập trang 131.', 'Dặn dò học bài cũ để làm test.'], zh: ['完成并订正第131页的练习。', '复习以备期末考试。'] } },
                    ]
                }
            ]
        },
        {
            id: 21,
            title: { en: 'Final Test', vi: 'Kiểm tra cuối kỳ', zh: '期末考试' },
            lessons: [
                {
                    id: 2101,
                    title: { en: 'Test Structure Overview', vi: 'Tổng quan cấu trúc đề thi', zh: '考试结构概述' },
                    aims: {
                        en: ['Understand the format and sections of the HSK 2 final test.'],
                        vi: ['Nắm vững cấu trúc và các phần của bài thi cuối kỳ HSK 2.'],
                        zh: ['了解HSK 2期末考试的形式和各个部分。']
                    },
                    vocabulary: [],
                    grammar: [
                        { title: { en: 'Listening Section', vi: 'Phần Nghe', zh: '听力部分' }, explanation: { en: ['Part 1: 5 items. Listen to a sentence and judge if it matches the picture (True/False).', 'Part 2: 5 items. Listen to a dialogue and a question, then choose the correct answer.'], vi: ['Phần 1: 5 câu. Nghe một câu và phán đoán xem nó có khớp với hình ảnh không (Đúng/Sai).', 'Phần 2: 5 câu. Nghe một đoạn hội thoại và một câu hỏi, sau đó chọn câu trả lời đúng.'], zh: ['第一部分：5题。听句子，判断与图片是否相符（对/错）。', '第二部分：5题。听对话和问题，然后选择正确的答案。']}},
                        { title: { en: 'Reading Section', vi: 'Phần Đọc', zh: '阅读部分' }, explanation: { en: ['Part 1: 5 items. Match questions with corresponding answers.', 'Part 2: 10 items. 5 questions on short passages, 5 fill-in-the-blank questions.'], vi: ['Phần 1: 5 câu. Nối câu hỏi với câu trả lời tương ứng.', 'Phần 2: 10 câu. 5 câu hỏi về các đoạn văn ngắn, 5 câu điền vào chỗ trống.'], zh: ['第一部分：5题。将问题与相应的答案配对。', '第二部分：10题。5个关于短文的问题，5个填空题。']}},
                        { title: { en: 'Writing Section', vi: 'Phần Viết', zh: '书写部分' }, explanation: { en: ['Part 1: 5 items. Answer questions in Chinese.', 'Part 2: 5 items. Arrange the given words to form a complete sentence.', 'Part 3: 5 items. Translate 3 sentences from Chinese to Vietnamese, and 2 from Vietnamese to Chinese.'], vi: ['Phần 1: 5 câu. Trả lời câu hỏi bằng tiếng Trung.', 'Phần 2: 5 câu. Sắp xếp các từ cho sẵn để tạo thành một câu hoàn chỉnh.', 'Phần 3: 5 câu. Dịch 3 câu từ tiếng Trung sang tiếng Việt và 2 câu từ tiếng Việt sang tiếng Trung.'], zh: ['第一部分：5题。用中文回答问题。', '第二部分：5题。将给定的词语排列成一个完整的句子。', '第三部分：5题。将3个汉语句子翻译成越南语，2个越南语句子翻译成汉语。']}},
                    ],
                    activities: [
                        { type: 'Practice', description: { en: ['Take a mock test to familiarize with the format.'], vi: ['Làm bài thi thử để làm quen với cấu trúc.'], zh: ['进行模拟考试以熟悉考试形式。'] } },
                    ]
                }
            ]
        }
    ]
  };