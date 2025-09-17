import { HSKLevel } from '../types';

export const hsk4Data: HSKLevel = {
    level: 4,
    title: { en: 'HSK 4', vi: 'HSK 4', zh: 'HSK 4' },
    units: [
        {
            id: 36,
            title: { en: 'Unit 1: Simple Love', vi: 'Bài 1: Tình yêu đơn giản', zh: '第一单元: 简单的爱情' },
            lessons: [
                {
                    id: 3601,
                    title: { en: "Structure '不仅...而且...'", vi: "Cấu trúc '不仅...而且...'", zh: "结构“不仅...而且...”" },
                    aims: {
                        en: ["Use the structure '不仅...也/还/而且...' to connect clauses.", "Use the adverbs '从来' and '刚'.", "Differentiate between '刚' and '刚才'."],
                        vi: ["Học sinh biết cách sử dụng 不仅...也/还/而且 để diễn đạt.", "Sử dụng được phó từ 从来.", "Phân biệt được 刚 với 刚才."],
                        zh: ["学会使用“不仅...也/还/而且...”来表达。", "会用副词“从来”。", "区分“刚”和“刚才”。"]
                    },
                    vocabulary: [
                        { chinese: '法律', pinyin: 'fǎlǜ', vietnamese: 'pháp luật', english: 'law' },
                        { chinese: '俩', pinyin: 'liǎ', vietnamese: 'hai (người)', english: 'two (people)' },
                        { chinese: '印象', pinyin: 'yìnxiàng', vietnamese: 'ấn tượng', english: 'impression' },
                        { chinese: '深', pinyin: 'shēn', vietnamese: 'sâu', english: 'deep' },
                        { chinese: '熟悉', pinyin: 'shúxī', vietnamese: 'quen thuộc', english: 'to be familiar with' },
                        { chinese: '不仅', pinyin: 'bùjǐn', vietnamese: 'không những', english: 'not only' },
                        { chinese: '性格', pinyin: 'xìnggé', vietnamese: 'tính cách', english: 'personality' },
                        { chinese: '开玩笑', pinyin: 'kāi wánxiào', vietnamese: 'đùa, nói đùa', english: 'to joke' },
                        { chinese: '从来', pinyin: 'cónglái', vietnamese: 'từ trước đến nay', english: 'always, from the beginning' },
                        { chinese: '最好', pinyin: 'zuìhǎo', vietnamese: 'tốt nhất', english: 'best' },
                        { chinese: '共同', pinyin: 'gòngtóng', vietnamese: 'chung', english: 'common' },
                        { chinese: '适合', pinyin: 'shìhé', vietnamese: 'phù hợp', english: 'to suit' },
                        { chinese: '幸福', pinyin: 'xìngfú', vietnamese: 'hạnh phúc', english: 'happy; happiness' },
                        { chinese: '生活', pinyin: 'shēnghuó', vietnamese: 'cuộc sống', english: 'life; to live' },
                        { chinese: '刚', pinyin: 'gāng', vietnamese: 'vừa, mới', english: 'just; recently' },
                        { chinese: '浪漫', pinyin: 'làngmàn', vietnamese: 'lãng mạn', english: 'romantic' },
                        { chinese: '够', pinyin: 'gòu', vietnamese: 'đủ', english: 'to be enough' },
                        { chinese: '缺点', pinyin: 'quēdiǎn', vietnamese: 'khuyết điểm', english: 'shortcoming' },
                        { chinese: '接受', pinyin: 'jiēshòu', vietnamese: 'chấp nhận', english: 'to accept' },
                        { chinese: '李进', pinyin: 'Lǐ Jìn', vietnamese: 'Lý Tiến', english: 'Li Jin (name)' },
                    ],
                    grammar: [
                        { title: { en: "Structure: 不仅...也/还/而且...", vi: "Cấu trúc: 不仅...也/还/而且...", zh: "结构：不仅...也/还/而且..." }, explanation: { en: ["Means 'not only... but also...'."], vi: ["Có nghĩa là 'không những... mà còn...'."], zh: ["意思是“不但...而且...”。"] }},
                        { title: { en: "Adverb '从来' (cónglái)", vi: "Phó từ 从来", zh: "副词“从来”" }, explanation: { en: ["Usually used in negative sentences to mean 'never'."], vi: ["Thường dùng trong câu phủ định với nghĩa 'chưa bao giờ'."], zh: ["通常用在否定句中表示“从未”。"] }},
                        { title: { en: "Adverb '刚' (gāng)", vi: "Phó từ 刚", zh: "副词“刚”" }, explanation: { en: ["Indicates an action that happened a short time ago."], vi: ["Chỉ hành động xảy ra cách đây không lâu."], zh: ["表示动作在不久前发生。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Review HSK3 vocabulary and grammar with Kahoot/Quizlet."], vi: ["Ôn tập từ vựng + ngữ pháp tổng hợp (HSK3) qua game Kahoot/Quizzlet."], zh: ["通过Kahoot/Quizlet复习HSK3词汇和语法。"] } },
                        { type: 'During', description: { en: ["Review pronunciation and grammar.", "Learn new vocabulary and dialogue."], vi: ["Ôn tập phát âm và ngữ pháp.", "Học từ vựng và hội thoại mới."], zh: ["复习发音和语法。", "学习新词汇和对话。"] } },
                        { type: 'Wrap-up', description: { en: ["Answer questions from page 15, 16.", "Homework: Create sentences with '刚', '刚才', '不仅...而且...', and '从来'."], vi: ["Trả lời câu hỏi trang 15, 16.", "BTVN: Đặt câu với 刚, 刚才, 'Không những...mà còn', và 从来."], zh: ["回答第15、16页的问题。", "作业：用“刚”、“刚才”、“不仅...而且...”和“从来”造句。"] } },
                    ]
                },
                {
                    id: 3602,
                    title: { en: "Structure '即使...也...'", vi: "Cấu trúc '即使...也...'", zh: "结构“即使...也...”" },
                    aims: {
                        en: ["Use the structure '即使...也...' to express concession.", "Learn to use directional nouns with '上'.", "Memorize new vocabulary."],
                        vi: ["Học sinh biết cách dùng cấu trúc 即使...也... để diễn đạt.", "Biết cách sử dụng danh từ chỉ phương vị 上.", "Ghi nhớ từ vựng."],
                        zh: ["学会用“即使...也...”结构表达让步。", "学会使用方位名词“上”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '羡慕', pinyin: 'xiànmù', vietnamese: 'ngưỡng mộ', english: 'to envy; to admire' },
                        { chinese: '爱情', pinyin: 'àiqíng', vietnamese: 'tình yêu', english: 'love (between couples)' },
                        { chinese: '星星', pinyin: 'xīngxing', vietnamese: 'ngôi sao', english: 'star' },
                        { chinese: '即使', pinyin: 'jíshǐ', vietnamese: 'cho dù', english: 'even if' },
                        { chinese: '加班', pinyin: 'jiābān', vietnamese: 'tăng ca', english: 'to work overtime' },
                        { chinese: '亮', pinyin: 'liàng', vietnamese: 'sáng', english: 'bright; to shine' },
                        { chinese: '感动', pinyin: 'gǎndòng', vietnamese: 'cảm động', english: 'to move; to touch (emotionally)' },
                        { chinese: '自然', pinyin: 'zìrán', vietnamese: 'tự nhiên', english: 'naturally' },
                        { chinese: '原因', pinyin: 'yuányīn', vietnamese: 'nguyên nhân', english: 'reason' },
                        { chinese: '互相', pinyin: 'hùxiāng', vietnamese: 'lẫn nhau', english: 'mutually' },
                        { chinese: '吸引', pinyin: 'xīyǐn', vietnamese: 'thu hút', english: 'to attract' },
                        { chinese: '幽默', pinyin: 'yōumò', vietnamese: 'hài hước', english: 'humorous' },
                        { chinese: '脾气', pinyin: 'píqi', vietnamese: 'tính khí', english: 'temper' },
                    ],
                    grammar: [
                        { title: { en: "Structure: 即使...也...", vi: "Cấu trúc: 即使...也...", zh: "结构：即使...也..." }, explanation: { en: ["Means 'even if... still...'.", "Introduces a hypothetical concession."], vi: ["Có nghĩa là 'cho dù... cũng...'.", "Giới thiệu một mệnh đề giả định nhượng bộ."], zh: ["意思是“即使...也...”。", "引出假设的让步。"] }},
                        { title: { en: "Locational Noun '(在)...上'", vi: "Danh từ chỉ phương vị (在)...上", zh: "方位名词(在)...上" }, explanation: { en: ["Indicates 'on' a surface or scope. E.g., 在工作上 (in terms of work)."], vi: ["Chỉ 'trên' một bề mặt hoặc phạm vi. Vd. 在工作上 (trong công việc)."], zh: ["表示在某个表面或范围内。例如：在工作上。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                        { type: 'During', description: { en: ["Review vocabulary and pronunciation.", "Learn new grammar points and practice conversations."], vi: ["Ôn tập từ vựng và phát âm.", "Học ngữ pháp mới và thực hành hội thoại."], zh: ["复习生词和发音。", "学习新语法点并练习对话。"] } },
                        { type: 'Wrap-up', description: { en: ["Do exercises on page 19, 20.", "Homework: Write a paragraph about your ideal partner."], vi: ["Làm và sửa bài tập trang 19, 20.", "BTVN: Viết một đoạn văn về chủ đề 'bạn trai/bạn gái lý tưởng của bạn là người như thế nào?'"], zh: ["完成并订正19, 20页的练习。", "作业：写一段关于你理想中的男/女朋友的短文。"] } },
                    ]
                }
            ]
        },
        {
            id: 37,
            title: { en: 'Unit 2: A True Friend', vi: 'Bài 2: Người bạn thực sự', zh: '第二单元: 真正的朋友' },
            lessons: [
                {
                    id: 3701,
                    title: { en: "Adverbs '正好', '差不多' and Conjunction '尽管'", vi: "Phó từ '正好', '差不多' và Liên từ '尽管'", zh: "副词“正好”、“差不多”和连词“尽管”" },
                    aims: {
                        en: ["Learn to use the adverb '正好'.", "Learn to use the adverb '差不多'.", "Learn to use the conjunction '尽管'."],
                        vi: ["Học sinh biết cách dùng 正好 khi giao tiếp.", "Biết cách sử dụng phó từ 差不多.", "Dùng được liên từ 尽管 để diễn đạt."],
                        zh: ["学会在交际中使用副词“正好”。", "学会使用副词“差不多”。", "学会使用连词“尽管”表达。"]
                    },
                    vocabulary: [
                        { chinese: '适应', pinyin: 'shìyìng', vietnamese: 'thích ứng', english: 'to adapt' },
                        { chinese: '交', pinyin: 'jiāo', vietnamese: 'kết giao (bạn bè)', english: 'to make (friends)' },
                        { chinese: '平时', pinyin: 'píngshí', vietnamese: 'bình thường', english: 'normally' },
                        { chinese: '逛', pinyin: 'guàng', vietnamese: 'dạo chơi', english: 'to stroll' },
                        { chinese: '短信', pinyin: 'duǎnxìn', vietnamese: 'tin nhắn', english: 'text message' },
                        { chinese: '正好', pinyin: 'zhènghǎo', vietnamese: 'vừa hay, đúng lúc', english: 'just right, opportune' },
                        { chinese: '聚会', pinyin: 'jùhuì', vietnamese: 'tụ họp', english: 'gathering' },
                        { chinese: '联系', pinyin: 'liánxì', vietnamese: 'liên lạc', english: 'to contact' },
                        { chinese: '差不多', pinyin: 'chàbuduō', vietnamese: 'gần như, xấp xỉ', english: 'almost, nearly' },
                        { chinese: '专门', pinyin: 'zhuānmén', vietnamese: 'chuyên môn, riêng', english: 'specialized' },
                        { chinese: '毕业', pinyin: 'bìyè', vietnamese: 'tốt nghiệp', english: 'to graduate' },
                        { chinese: '麻烦', pinyin: 'máfan', vietnamese: 'phiền phức', english: 'troublesome' },
                        { chinese: '好像', pinyin: 'hǎoxiàng', vietnamese: 'dường như', english: 'to seem like' },
                        { chinese: '重新', pinyin: 'chóngxīn', vietnamese: 'làm lại', english: 'again, re-' },
                        { chinese: '尽管', pinyin: 'jǐnguǎn', vietnamese: 'cứ, mặc dù', english: 'although' },
                        { chinese: '真正', pinyin: 'zhēnzhèng', vietnamese: 'thực sự', english: 'real, true' },
                        { chinese: '友谊', pinyin: 'yǒuyì', vietnamese: 'tình bạn', english: 'friendship' },
                    ],
                    grammar: [
                        { title: { en: "Adverb '正好' (zhènghǎo)", vi: "Phó từ 正好", zh: "副词“正好”" }, explanation: { en: ["Indicates something is happening at just the right time, size, or amount."], vi: ["Chỉ một sự việc xảy ra đúng lúc, kích thước hoặc số lượng vừa vặn."], zh: ["表示事情发生的时机、大小或数量正好。"] }},
                        { title: { en: "Adverb '差不多' (chàbuduō)", vi: "Phó từ 差不多", zh: "副词“差不多”" }, explanation: { en: ["Means 'almost' or 'nearly'. Can be used to compare similarities."], vi: ["Có nghĩa là 'gần như' hoặc 'xấp xỉ'. Có thể dùng để so sánh sự tương đồng."], zh: ["意思是“几乎”或“将近”。可用于比较相似之处。"] }},
                        { title: { en: "Conjunction '尽管' (jǐnguǎn)", vi: "Liên từ 尽管", zh: "连词“尽管”" }, explanation: { en: ["Means 'although' or 'even though', introducing a concessive clause."], vi: ["Có nghĩa là 'mặc dù', giới thiệu một mệnh đề nhượng bộ."], zh: ["意思是“虽然”或“即使”，引出让步状语从句。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Answer the question on page 28.", "Homework: review."], vi: ["Trả lời câu hỏi trang 28.", "Dặn dò học bài cũ."], zh: ["回答第28页的问题。", "作业：复习。"] } },
                    ]
                },
                {
                    id: 3702,
                    title: { en: "Adverb '却' and Conjunction '而'", vi: "Phó từ '却' và Liên từ '而'", zh: "副词“却”和连词“而”" },
                    aims: {
                        en: ["Learn to use the adverb '却'.", "Learn to use the conjunction '而'.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách sử dụng phó từ 却 và liên từ 而 khi giao tiếp.", "Ghi nhớ từ vựng."],
                        zh: ["学会在交际中使用副词“却”和连词“而”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '丰富', pinyin: 'fēngfù', vietnamese: 'phong phú', english: 'rich, abundant' },
                        { chinese: '无聊', pinyin: 'wúliáo', vietnamese: 'nhàm chán', english: 'boring' },
                        { chinese: '讨厌', pinyin: 'tǎoyàn', vietnamese: 'ghét', english: 'to dislike' },
                        { chinese: '却', pinyin: 'què', vietnamese: 'lại, nhưng', english: 'but, yet' },
                        { chinese: '周围', pinyin: 'zhōuwéi', vietnamese: 'xung quanh', english: 'surroundings' },
                        { chinese: '交流', pinyin: 'jiāoliú', vietnamese: 'giao lưu', english: 'to exchange, to communicate' },
                        { chinese: '理解', pinyin: 'lǐjiě', vietnamese: 'hiểu', english: 'to understand' },
                        { chinese: '镜子', pinyin: 'jìngzi', vietnamese: 'gương', english: 'mirror' },
                        { chinese: '而', pinyin: 'ér', vietnamese: 'mà, nhưng', english: 'and, but' },
                        { chinese: '当', pinyin: 'dāng', vietnamese: 'khi', english: 'when' },
                        { chinese: '困难', pinyin: 'kùnnan', vietnamese: 'khó khăn', english: 'difficulty' },
                        { chinese: '及时', pinyin: 'jíshí', vietnamese: 'kịp thời', english: 'in time' },
                        { chinese: '陪', pinyin: 'péi', vietnamese: 'đi cùng', english: 'to accompany' },
                    ],
                    grammar: [
                        { title: { en: "Adverb '却' (què)", vi: "Phó từ 却", zh: "副词“却”" }, explanation: { en: ["Indicates a contrast or something unexpected, meaning 'but' or 'yet'."], vi: ["Chỉ sự tương phản hoặc điều gì đó bất ngờ, có nghĩa là 'nhưng' hoặc 'lại'."], zh: ["表示转折或出乎意料，意思是“但是”或“却”。"] }},
                        { title: { en: "Conjunction '而' (ér)", vi: "Liên từ 而", zh: "连词“而”" }, explanation: { en: ["Used to connect two clauses, indicating contrast, transition, or addition."], vi: ["Dùng để nối hai mệnh đề, chỉ sự tương phản, chuyển tiếp hoặc bổ sung."], zh: ["用于连接两个分句，表示转折、过渡或补充。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Review old material."], vi: ["Kiểm tra bài cũ."], zh: ["复习旧知识。"] } },
                        { type: 'During', description: { en: ["Review pronunciation and grammar.", "Learn new vocabulary and practice dialogues."], vi: ["Ôn tập phát âm và ngữ pháp.", "Học từ vựng mới và thực hành hội thoại."], zh: ["复习发音和语法。", "学习新词汇并练习对话。"] } },
                        { type: 'Wrap-up', description: { en: ["Do exercises from page 31, 32.", "Homework: Write a paragraph on 'What do you think a true friend is?'"], vi: ["Làm và sửa bài tập trang 31, 32.", "Dặn dò, BTVN: viết 1 đoạn văn về chủ đề 'bạn cho rằng người bạn thực sự là gì?'"], zh: ["完成并订正31, 32页的练习。", "作业：写一篇关于“你认为什么是真正的朋友”的短文。"] } },
                    ]
                }
            ]
        },
        {
            id: 38,
            title: { en: "Unit 3: The manager has a good impression of me", vi: "Bài 3: Giám đốc có ấn tượng tốt về tôi", zh: "第三单元: 经理对我印象不错" },
            lessons: [
                {
                    id: 3801,
                    title: { en: "Adverbs '挺', '本来' and pronoun '另外'", vi: "Phó từ '挺', '本来' và đại từ '另外'", zh: "副词“挺”、“本来”和代词“另外”" },
                    aims: {
                        en: ["Use adverbs '挺' and '本来'.", "Differentiate '另外' and '另'.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách sử dụng phó từ 挺 và 本来.", "Biết cách phân biệt 另外 và 另.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用副词“挺”和“本来”。", "区分“另外”和“另”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '挺', pinyin: 'tǐng', vietnamese: 'rất, khá', english: 'quite, rather' },
                        { chinese: '紧张', pinyin: 'jǐnzhāng', vietnamese: 'căng thẳng', english: 'nervous' },
                        { chinese: '信心', pinyin: 'xìnxīn', vietnamese: 'tự tin', english: 'confidence' },
                        { chinese: '能力', pinyin: 'nénglì', vietnamese: 'năng lực', english: 'ability' },
                        { chinese: '招聘', pinyin: 'zhāopìn', vietnamese: 'tuyển dụng', english: 'to recruit' },
                        { chinese: '提供', pinyin: 'tígōng', vietnamese: 'cung cấp', english: 'to provide' },
                        { chinese: '负责', pinyin: 'fùzé', vietnamese: 'phụ trách', english: 'to be responsible for' },
                        { chinese: '本来', pinyin: 'běnlái', vietnamese: 'vốn dĩ', english: 'originally' },
                        { chinese: '应聘', pinyin: 'yìngpìn', vietnamese: 'ứng tuyển', english: 'to apply for a job' },
                        { chinese: '材料', pinyin: 'cáiliào', vietnamese: 'tài liệu', english: 'material' },
                        { chinese: '符合', pinyin: 'fúhé', vietnamese: 'phù hợp', english: 'to accord with' },
                        { chinese: '通知', pinyin: 'tōngzhī', vietnamese: 'thông báo', english: 'to inform' },
                        { chinese: '律师', pinyin: 'lǜshī', vietnamese: 'luật sư', english: 'lawyer' },
                        { chinese: '专业', pinyin: 'zhuānyè', vietnamese: 'chuyên ngành', english: 'major, specialty' },
                        { chinese: '另外', pinyin: 'lìngwài', vietnamese: 'ngoài ra', english: 'in addition' },
                        { chinese: '收入', pinyin: 'shōurù', vietnamese: 'thu nhập', english: 'income' },
                        { chinese: '咱们', pinyin: 'zánmen', vietnamese: 'chúng ta', english: 'we (inclusive)' },
                        { chinese: '安排', pinyin: 'ānpái', vietnamese: 'sắp xếp', english: 'to arrange' },
                    ],
                    grammar: [
                        { title: { en: "Adverb '挺' (tǐng)", vi: "Phó từ 挺", zh: "副词“挺”" }, explanation: { en: ["Means 'quite', used before adjectives or verbs."], vi: ["Có nghĩa là 'khá', dùng trước tính từ hoặc động từ."], zh: ["意思是“相当”，用在形容词或动词前。"] }},
                        { title: { en: "Adverb '本来' (běnlái)", vi: "Phó từ 本来", zh: "副词“本来”" }, explanation: { en: ["Indicates 'originally' or 'at first'."], vi: ["Chỉ 'vốn dĩ' hoặc 'ban đầu'."], zh: ["表示“原来”或“起初”。"] }},
                        { title: { en: "Pronoun '另外' (lìngwài)", vi: "Đại từ 另外", zh: "代词“另外”" }, explanation: { en: ["Means 'in addition' or 'besides'. Compare with 另 which is used before a measure word."], vi: ["Có nghĩa là 'ngoài ra'. So sánh với 另 được dùng trước lượng từ."], zh: ["意思是“此外”。与用在量词前的“另”比较。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Answer questions from page 40.", "Homework: Answer questions from the table on page 46."], vi: ["Trả lời câu hỏi trang 40.", "Dặn dò, BTVN: trả lời các câu hỏi của bảng 46."], zh: ["回答第40页的问题。", "作业：回答第46页表格中的问题。"] } },
                    ]
                },
                {
                    id: 3802,
                    title: { en: "Structure '首先...其次...' and Conjunction '不管'", vi: "Cấu trúc '首先...其次...' và Liên từ '不管'", zh: "“首先...其次...”结构和连词“不管”" },
                    aims: {
                        en: ["Use the structure '首先...其次...' to list points.", "Use the conjunction '不管'.", "Memorize vocabulary."],
                        vi: ["Học sinh biết sử dụng cấu trúc 首先...其次...", "Sử dụng được liên từ 不管.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用“首先...其次...”结构列点。", "会用连词“不管”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '首先', pinyin: 'shǒuxiān', vietnamese: 'đầu tiên', english: 'first of all' },
                        { chinese: '正式', pinyin: 'zhèngshì', vietnamese: 'chính thức', english: 'formal' },
                        { chinese: '留', pinyin: 'liú', vietnamese: 'lưu lại, để lại', english: 'to leave (a message)' },
                        { chinese: '其次', pinyin: 'qícì', vietnamese: 'thứ hai', english: 'secondly' },
                        { chinese: '诚实', pinyin: 'chéngshí', vietnamese: 'thành thật', english: 'honest' },
                        { chinese: '改变', pinyin: 'gǎibiàn', vietnamese: 'thay đổi', english: 'to change' },
                        { chinese: '感觉', pinyin: 'gǎnjué', vietnamese: 'cảm giác', english: 'feeling' },
                        { chinese: '判断', pinyin: 'pànduàn', vietnamese: 'phán đoán', english: 'to judge' },
                        { chinese: '顾客', pinyin: 'gùkè', vietnamese: 'khách hàng', english: 'customer' },
                        { chinese: '准时', pinyin: 'zhǔnshí', vietnamese: 'đúng giờ', english: 'on time' },
                        { chinese: '不管', pinyin: 'bùguǎn', vietnamese: 'bất kể', english: 'no matter' },
                        { chinese: '与', pinyin: 'yǔ', vietnamese: 'và, với', english: 'with' },
                        { chinese: '约会', pinyin: 'yuēhuì', vietnamese: 'hẹn hò', english: 'appointment, date' },
                    ],
                    grammar: [
                        { title: { en: "Structure: 首先..., 其次...", vi: "Cấu trúc: 首先..., 其次...", zh: "结构：首先...，其次..." }, explanation: { en: ["Means 'firstly..., secondly...' used to list reasons or steps in order."], vi: ["Có nghĩa là 'thứ nhất..., thứ hai...' dùng để liệt kê lý do hoặc các bước theo thứ tự."], zh: ["意思是“第一...，第二...”，用于按顺序列出原因或步骤。"] }},
                        { title: { en: "Conjunction '不管' (bùguǎn)", vi: "Liên từ 不管", zh: "连词“不管”" }, explanation: { en: ["Means 'no matter' or 'regardless of'. Often used with question words like 谁, 什么, 怎么样."], vi: ["Có nghĩa là 'bất kể' hoặc 'dù'. Thường đi với các từ để hỏi như 谁, 什么, 怎么样."], zh: ["意思是“无论”或“不管”。常与谁、什么、怎么样等疑问词连用。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Review old material."], vi: ["Kiểm tra bài cũ."], zh: ["复习旧知识。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Do exercises from page 44, 45.", "Homework: Write a paragraph about your impression of someone."], vi: ["Làm và sửa bài tập trang 44, 45.", "Dặn dò, BTVN: viết 1 đoạn văn về chủ đề 'ấn tượng của bạn về một người'."], zh: ["完成并订正44, 45页的练习。", "作业：写一篇关于你对某人印象的短文。"] } },
                    ]
                }
            ]
        },
        {
            id: 39,
            title: { en: "Unit 4: Don't be too anxious to make money", vi: "Bài 4: Đừng quá vội vàng kiếm tiền", zh: "第四单元: 不要太着急赚钱" },
            lessons: [
                {
                    id: 3901,
                    title: { en: "Verb '以为' and Adverb '并'", vi: "Động từ '以为' và Phó từ '并'", zh: "动词“以为”和副词“并”" },
                    aims: {
                        en: ["Use the verb '以为' to express speculation.", "Use the adverb '并'.", "Differentiate '原来' and '本来'.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách sử dụng động từ 以为 để diễn đạt sự suy đoán.", "Biết cách dùng phó từ 并.", "Phân biệt được 原来 và 本来.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用动词“以为”表达推测。", "会用副词“并”。", "区分“原来”和“本来”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '提', pinyin: 'tí', vietnamese: 'nhắc đến', english: 'to mention' },
                        { chinese: '以为', pinyin: 'yǐwéi', vietnamese: 'cho rằng', english: 'to think (mistakenly)' },
                        { chinese: '份', pinyin: 'fèn', vietnamese: 'phần, suất', english: 'portion, share' },
                        { chinese: '完全', pinyin: 'wánquán', vietnamese: 'hoàn toàn', english: 'completely' },
                        { chinese: '赚', pinyin: 'zhuàn', vietnamese: 'kiếm (tiền)', english: 'to earn' },
                        { chinese: '调查', pinyin: 'diàochá', vietnamese: 'điều tra', english: 'to investigate' },
                        { chinese: '原来', pinyin: 'yuánlái', vietnamese: 'thì ra, vốn dĩ', english: 'originally, as a matter of fact' },
                        { chinese: '计划', pinyin: 'jìhuà', vietnamese: 'kế hoạch', english: 'plan' },
                        { chinese: '提前', pinyin: 'tíqián', vietnamese: 'làm sớm hơn', english: 'to do in advance' },
                        { chinese: '保证', pinyin: 'bǎozhèng', vietnamese: 'đảm bảo', english: 'to guarantee' },
                        { chinese: '提醒', pinyin: 'tíxǐng', vietnamese: 'nhắc nhở', english: 'to remind' },
                        { chinese: '乱', pinyin: 'luàn', vietnamese: 'loạn, bừa bãi', english: 'messy, in disorder' },
                        { chinese: '生意', pinyin: 'shēngyì', vietnamese: 'kinh doanh', english: 'business' },
                        { chinese: '谈', pinyin: 'tán', vietnamese: 'nói chuyện, đàm phán', english: 'to talk, to negotiate' },
                        { chinese: '并', pinyin: 'bìng', vietnamese: 'đồng thời, và', english: 'and, furthermore' },
                        { chinese: '积累', pinyin: 'jīlěi', vietnamese: 'tích lũy', english: 'to accumulate' },
                        { chinese: '经验', pinyin: 'jīngyàn', vietnamese: 'kinh nghiệm', english: 'experience' },
                        { chinese: '一切', pinyin: 'yīqiè', vietnamese: 'tất cả', english: 'all, every' },
                    ],
                    grammar: [
                        { title: { en: "Verb '以为' (yǐwéi)", vi: "Động từ 以为", zh: "动词“以为”" }, explanation: { en: ["Means 'to think (mistakenly)'. Used when the speaker's assumption turns out to be wrong."], vi: ["Có nghĩa là 'cho rằng (nhầm lẫn)'. Dùng khi giả định của người nói hóa ra sai."], zh: ["意思是“认为（错误地）”。用于说话者的假设被证明是错误的情况。"] }},
                        { title: { en: "Adverb '并' (bìng)", vi: "Phó từ 并", zh: "副词“并”" }, explanation: { en: ["Used to emphasize a negation or to connect two actions/states, meaning 'and', 'furthermore', or 'actually'."], vi: ["Dùng để nhấn mạnh sự phủ định hoặc nối hai hành động/trạng thái, có nghĩa là 'và', 'hơn nữa', hoặc 'thực ra'."], zh: ["用于强调否定或连接两个动作/状态，意思是“而且”、“并且”或“其实”。"] }},
                        { title: { en: "Comparison of '原来' and '本来'", vi: "So sánh Nguyên lai và Bản lai", zh: "比较“原来”和“本来”" }, explanation: { en: ["'原来' indicates a sudden realization or discovery of a hidden truth. '本来' indicates the original situation or intention."], vi: ["'原来' chỉ sự nhận ra đột ngột hoặc phát hiện ra sự thật ẩn giấu. '本来' chỉ tình huống hoặc ý định ban đầu."], zh: ["“原来”表示突然的领悟或发现隐藏的真相。“本来”表示最初的情况或意图。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Answer questions from page 54.", "Homework: Review old material."], vi: ["Trả lời câu hỏi trang 54.", "Dặn dò học bài cũ."], zh: ["回答第54页的问题。", "作业：复习旧知识。"] } },
                    ]
                },
                {
                    id: 3902,
                    title: { en: "Preposition '按照' and Adverb '甚至'", vi: "Giới từ '按照' và Phó từ '甚至'", zh: "介词“按照”和副词“甚至”" },
                    aims: {
                        en: ["Learn to use the preposition '按照'.", "Learn to use the adverb '甚至'.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách sử dụng giới từ 按照.", "Sử dụng được phó từ 甚至.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用介词“按照”。", "会用副词“甚至”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '按照', pinyin: 'ànzhào', vietnamese: 'dựa theo, căn cứ vào', english: 'according to' },
                        { chinese: '成功', pinyin: 'chénggōng', vietnamese: 'thành công', english: 'success; to succeed' },
                        { chinese: '顺利', pinyin: 'shùnlì', vietnamese: 'thuận lợi', english: 'smoothly, successfully' },
                        { chinese: '感谢', pinyin: 'gǎnxiè', vietnamese: 'cảm ơn', english: 'to thank' },
                        { chinese: '消息', pinyin: 'xiāoxi', vietnamese: 'tin tức', english: 'news, information' },
                        { chinese: '按时', pinyin: 'ànshí', vietnamese: 'đúng giờ', english: 'on time' },
                        { chinese: '奖金', pinyin: 'jiǎngjīn', vietnamese: 'tiền thưởng', english: 'bonus' },
                        { chinese: '工资', pinyin: 'gōngzī', vietnamese: 'tiền lương', english: 'salary' },
                        { chinese: '方法', pinyin: 'fāngfǎ', vietnamese: 'phương pháp', english: 'method' },
                        { chinese: '知识', pinyin: 'zhīshi', vietnamese: 'kiến thức', english: 'knowledge' },
                        { chinese: '不得不', pinyin: 'bùdébù', vietnamese: 'không thể không', english: 'have to, cannot but' },
                        { chinese: '甚至', pinyin: 'shènzhì', vietnamese: 'thậm chí', english: 'even, so much so that' },
                        { chinese: '责任', pinyin: 'zérèn', vietnamese: 'trách nhiệm', english: 'responsibility' },
                    ],
                    grammar: [
                        { title: { en: "Preposition '按照' (ànzhào)", vi: "Giới từ 按照", zh: "介词“按照”" }, explanation: { en: ["Means 'according to' or 'in accordance with'. Used to indicate the basis or standard for an action."], vi: ["Có nghĩa là 'dựa theo' hoặc 'căn cứ vào'. Dùng để chỉ cơ sở hoặc tiêu chuẩn cho một hành động."], zh: ["意思是“根据”或“依照”。用于表示行动的依据或标准。"] }},
                        { title: { en: "Adverb '甚至' (shènzhì)", vi: "Phó từ 甚至", zh: "副词“甚至”" }, explanation: { en: ["Means 'even' or 'so much so that'. Used to emphasize an extreme case or unexpected situation."], vi: ["Có nghĩa là 'thậm chí' hoặc 'đến nỗi'. Dùng để nhấn mạnh một trường hợp cực đoan hoặc tình huống bất ngờ."], zh: ["意思是“甚至”或“以至于”。用于强调极端情况或意外情况。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check old material."], vi: ["Kiểm tra bài cũ."], zh: ["复习旧知识。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Do exercises from page 57, 58.", "Homework: Write a paragraph about what kind of job you want to find after graduation."], vi: ["Làm và sửa bài tập trang 57, 58.", "BTVN: viết 1 đoạn văn về chủ đề 'tốt nghiệp xong bạn muốn tìm công việc như thế nào?'"], zh: ["完成并订正57, 58页的练习。", "作业：写一篇关于毕业后你想找什么样的工作的短文。"] } },
                    ]
                }
            ]
        },
        {
            id: 40,
            title: { en: "Unit 5: Only buy the right one, not the expensive one", vi: "Bài 5: Chỉ mua cái phù hợp, không mua cái đắt", zh: "第五单元: 只买对的, 不买贵的" },
            lessons: [
                {
                    id: 4001,
                    title: { en: "Adverbs '肯定', '再说', '实际'", vi: "Phó từ '肯定', '再说', '实际'", zh: "副词“肯定”、“再说”、“实际”" },
                    aims: {
                        en: ["Use the adverbs '肯定', '再说', '实际' in communication.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách sử dụng các từ: 肯定, 再说, 实际 khi giao tiếp.", "Ghi nhớ từ vựng."],
                        zh: ["学会在交际中使用副词“肯定”、“再说”、“实际”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '家具', pinyin: 'jiājù', vietnamese: 'đồ đạc, nội thất', english: 'furniture' },
                        { chinese: '沙发', pinyin: 'shāfā', vietnamese: 'ghế sofa', english: 'sofa' },
                        { chinese: '打折', pinyin: 'dǎzhé', vietnamese: 'giảm giá', english: 'to give a discount' },
                        { chinese: '价格', pinyin: 'jiàgé', vietnamese: 'giá cả', english: 'price' },
                        { chinese: '肯定', pinyin: 'kěndìng', vietnamese: 'chắc chắn', english: 'definitely, certainly' },
                        { chinese: '流行', pinyin: 'liúxíng', vietnamese: 'phổ biến, thịnh hành', english: 'popular, fashionable' },
                        { chinese: '顺便', pinyin: 'shùnbiàn', vietnamese: 'tiện thể', english: 'conveniently, by the way' },
                        { chinese: '台', pinyin: 'tái', vietnamese: 'cái (máy)', english: 'measure word for machines' },
                        { chinese: '光', pinyin: 'guāng', vietnamese: 'chỉ, hết', english: 'only, nothing left' },
                        { chinese: '实在', pinyin: 'shízài', vietnamese: 'thật sự, quả thực', english: 'indeed, really' },
                        { chinese: '制冷', pinyin: 'zhìlěng', vietnamese: 'làm lạnh', english: 'to refrigerate' },
                        { chinese: '效果', pinyin: 'xiàoguǒ', vietnamese: 'hiệu quả', english: 'effect, result' },
                        { chinese: '现金', pinyin: 'xiànjīn', vietnamese: 'tiền mặt', english: 'cash' },
                        { chinese: '邀请', pinyin: 'yāoqǐng', vietnamese: 'mời', english: 'to invite' },
                        { chinese: '葡萄', pinyin: 'pútao', vietnamese: 'nho', english: 'grape' },
                        { chinese: '艺术', pinyin: 'yìshù', vietnamese: 'nghệ thuật', english: 'art' },
                        { chinese: '广告', pinyin: 'guǎnggào', vietnamese: 'quảng cáo', english: 'advertisement' },
                        { chinese: '味道', pinyin: 'wèidao', vietnamese: 'mùi vị', english: 'taste, flavor' },
                        { chinese: '有点', pinyin: 'yǒudiǎn', vietnamese: 'hơi, một chút', english: 'a bit, somewhat' },
                    ],
                    grammar: [
                        { title: { en: "Adverb '肯定' (kěndìng)", vi: "Phó từ 肯定", zh: "副词“肯定”" }, explanation: { en: ["Means 'certainly' or 'definitely'. Used to express strong affirmation or certainty."], vi: ["Có nghĩa là 'chắc chắn' hoặc 'nhất định'. Dùng để diễn tả sự khẳng định mạnh mẽ hoặc chắc chắn."], zh: ["意思是“一定”或“无疑”。用于表示强烈的肯定或确定。"] }},
                        { title: { en: "Adverb '再说' (zàishuō)", vi: "Phó từ 再说", zh: "副词“再说”" }, explanation: { en: ["Means 'furthermore' or 'in addition'. Used to add another reason or point."], vi: ["Có nghĩa là 'hơn nữa' hoặc 'ngoài ra'. Dùng để bổ sung một lý do hoặc điểm khác."], zh: ["意思是“此外”或“另外”。用于补充另一个理由或观点。"] }},
                        { title: { en: "Adverb '实际' (shíjì)", vi: "Phó từ 实际", zh: "副词“实际”" }, explanation: { en: ["Means 'actually' or 'in reality'. Used to indicate the true situation."], vi: ["Có nghĩa là 'thực tế' hoặc 'trên thực tế'. Dùng để chỉ tình hình thực sự."], zh: ["意思是“实际上”或“事实上”。用于表示真实情况。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Answer questions from page 65.", "Homework: Make 3 sentences using the 3 learned grammar points."], vi: ["Trả lời câu hỏi trang 65.", "Dặn dò, BTVN: đặt 3 câu có sử dụng 3 ngữ pháp đã học."], zh: ["回答第65页的问题。", "作业：用所学的3个语法点造3个句子。"] } },
                    ]
                },
                {
                    id: 4002,
                    title: { en: "Structure '对...来说' and Adverb '尤其'", vi: "Cấu trúc '对...来说' và Phó từ '尤其'", zh: "结构“对...来说”和副词“尤其”" },
                    aims: {
                        en: ["Use the structure '对...来说'.", "Differentiate '尤其' and '特别'.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách sử dụng cấu trúc 对......来说.", "Phân biệt được 尤其 và 特别.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用“对...来说”结构。", "区分“尤其”和“特别”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '考虑', pinyin: 'kǎolǜ', vietnamese: 'xem xét, cân nhắc', english: 'to consider' },
                        { chinese: '标准', pinyin: 'biāozhǔn', vietnamese: 'tiêu chuẩn', english: 'standard' },
                        { chinese: '样子', pinyin: 'yàngzi', vietnamese: 'kiểu dáng, vẻ ngoài', english: 'style, appearance' },
                        { chinese: '年龄', pinyin: 'niánlíng', vietnamese: 'tuổi tác', english: 'age' },
                        { chinese: '浪费', pinyin: 'làngfèi', vietnamese: 'lãng phí', english: 'to waste' },
                        { chinese: '购物', pinyin: 'gòuwù', vietnamese: 'mua sắm', english: 'shopping' },
                        { chinese: '尤其', pinyin: 'yóuqí', vietnamese: 'đặc biệt là', english: 'especially' },
                        { chinese: '收到', pinyin: 'shōudào', vietnamese: 'nhận được', english: 'to receive' },
                        { chinese: '任何', pinyin: 'rènhé', vietnamese: 'bất kỳ', english: 'any, whatever' },
                        { chinese: '寄', pinyin: 'jì', vietnamese: 'gửi', english: 'to mail, to send' },
                    ],
                    grammar: [
                        { title: { en: "Structure: 对......来说", vi: "Cấu trúc: 对......来说", zh: "结构：对......来说" }, explanation: { en: ["Means 'as far as... is concerned' or 'to...'. Used to introduce a perspective."], vi: ["Có nghĩa là 'đối với... mà nói' hoặc 'về phần...'. Dùng để giới thiệu một quan điểm."], zh: ["意思是“对...而言”或“就...来说”。用于引入一个观点。"] }},
                        { title: { en: "Adverb '尤其' (yóuqí)", vi: "Phó từ 尤其", zh: "副词“尤其”" }, explanation: { en: ["Means 'especially' or 'particularly'. Used to emphasize a specific item or situation."], vi: ["Có nghĩa là 'đặc biệt là' hoặc 'nhất là'. Dùng để nhấn mạnh một mục hoặc tình huống cụ thể."], zh: ["意思是“特别是”或“尤其”。用于强调某个具体项目或情况。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Do exercises from page 69, 70.", "Homework: Translate the following sentences."], vi: ["Làm và sửa bài tập trang 69, 70.", "BTVN: dịch các câu sau."], zh: ["完成并订正69, 70页的练习。", "作业：翻译以下句子。"] } },
                    ]
                }
            ]
        },
        {
            id: 41,
            title: { en: "Unit 6: You get what you pay for", vi: "Bài 6: Tiền nào của nấy", zh: "第六单元: 一分钱一分货" },
            lessons: [
                {
                    id: 4101,
                    title: { en: "Adverb '竟然' and Measure Word '倍'", vi: "Phó từ '竟然' và Lượng từ '倍'", zh: "副词“竟然”和量词“倍”" },
                    aims: {
                        en: ["Use the adverb '竟然'.", "Apply the measure word '倍' when expressing.", "Differentiate '值得' and '值'.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách sử dụng phó từ 竟然.", "Áp dụng được lượng từ 倍 khi diễn đạt.", "Phân biệt được 值得 và 值.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用副词“竟然”。", "会用量词“倍”进行表达。", "区分“值得”和“值”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '果汁', pinyin: 'guǒzhī', vietnamese: 'nước ép trái cây', english: 'fruit juice' },
                        { chinese: '售货员', pinyin: 'shòuhuòyuán', vietnamese: 'nhân viên bán hàng', english: 'salesperson' },
                        { chinese: '袜子', pinyin: 'wàzi', vietnamese: 'tất, vớ', english: 'socks' },
                        { chinese: '打扰', pinyin: 'dǎrǎo', vietnamese: 'làm phiền', english: 'to disturb' },
                        { chinese: '竟然', pinyin: 'jìngrán', vietnamese: 'ngạc nhiên, không ngờ', english: 'unexpectedly, to one\'s surprise' },
                        { chinese: '西红柿', pinyin: 'xīhóngshì', vietnamese: 'cà chua', english: 'tomato' },
                        { chinese: '百分之', pinyin: 'bǎifēnzhī', vietnamese: 'phần trăm', english: 'percent' },
                        { chinese: '倍', pinyin: 'bèi', vietnamese: 'lần, gấp', english: 'times, fold' },
                        { chinese: '皮肤', pinyin: 'pífū', vietnamese: 'da', english: 'skin' },
                        { chinese: '好处', pinyin: 'hǎochu', vietnamese: 'lợi ích', english: 'benefit' },
                        { chinese: '尝', pinyin: 'cháng', vietnamese: 'nếm', english: 'to taste' },
                        { chinese: '轻', pinyin: 'qīng', vietnamese: 'nhẹ', english: 'light' },
                        { chinese: '方面', pinyin: 'fāngmiàn', vietnamese: 'phương diện', english: 'aspect, side' },
                        { chinese: '值得', pinyin: 'zhíde', vietnamese: 'đáng giá', english: 'to be worth' },
                        { chinese: '活动', pinyin: 'huódòng', vietnamese: 'hoạt động', english: 'activity' },
                        { chinese: '内', pinyin: 'nèi', vietnamese: 'trong, bên trong', english: 'inside, within' },
                        { chinese: '免费', pinyin: 'miǎnfèi', vietnamese: 'miễn phí', english: 'free of charge' },
                        { chinese: '修理', pinyin: 'xiūlǐ', vietnamese: 'sửa chữa', english: 'to repair' },
                    ],
                    grammar: [
                        { title: { en: "Adverb '竟然' (jìngrán)", vi: "Phó từ 竟然", zh: "副词“竟然”" }, explanation: { en: ["Means 'unexpectedly' or 'to one's surprise'. Used to express surprise or disbelief."], vi: ["Có nghĩa là 'ngạc nhiên' hoặc 'không ngờ'. Dùng để diễn tả sự ngạc nhiên hoặc không tin được."], zh: ["意思是“出乎意料”或“竟然”。用于表达惊讶或难以置信。"] }},
                        { title: { en: "Measure Word '倍' (bèi)", vi: "Lượng từ 倍", zh: "量词“倍”" }, explanation: { en: ["Used to indicate multiplication, meaning 'times' or 'fold'."], vi: ["Dùng để chỉ sự nhân lên, có nghĩa là 'lần' hoặc 'gấp'."], zh: ["用于表示倍数，意思是“倍”或“几倍”。"] }},
                        { title: { en: "Comparison of '值得' and '值'", vi: "So sánh '值得' và '值'", zh: "比较“值得”和“值”" }, explanation: { en: ["'值得' means 'to be worth (doing/having)' and is followed by a verb or noun. '值' means 'to be worth (a certain amount)' or 'to be worth it'."], vi: ["'值得' có nghĩa là 'đáng (làm/có)' và theo sau là động từ hoặc danh từ. '值' có nghĩa là 'có giá trị (một số tiền nhất định)' hoặc 'đáng giá'."], zh: ["“值得”表示“值得（做/拥有）”，后面跟动词或名词。“值”表示“值（某个金额）”或“值得”。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Answer questions from page 79.", "Homework: Activity 2 on page 85."], vi: ["Trả lời câu hỏi trang 79.", "BTVN: hoạt động 2 trang 85."], zh: ["回答第79页的问题。", "作业：第85页活动2。"] } },
                    ]
                },
                {
                    id: 4102,
                    title: { en: "Noun '其中' and Directional Noun '下'", vi: "Danh từ '其中' và Danh từ phương vị '下'", zh: "名词“其中”和方位名词“下”" },
                    aims: {
                        en: ["Use the noun '其中'.", "Use the directional noun '下'.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách sử dụng danh từ 其中.", "Biết cách sử dụng danh từ chỉ phương vị 下.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用名词“其中”。", "学会使用方位名词“下”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '支持', pinyin: 'zhīchí', vietnamese: 'ủng hộ, hỗ trợ', english: 'to support' },
                        { chinese: '举行', pinyin: 'jǔxíng', vietnamese: 'tổ chức', english: 'to hold (a meeting, event)' },
                        { chinese: '满', pinyin: 'mǎn', vietnamese: 'đầy, đủ', english: 'full, satisfied' },
                        { chinese: '其中', pinyin: 'qízhōng', vietnamese: 'trong đó', english: 'among them, of which' },
                        { chinese: '小说', pinyin: 'xiǎoshuō', vietnamese: 'tiểu thuyết', english: 'novel, fiction' },
                        { chinese: '会员卡', pinyin: 'huìyuánkǎ', vietnamese: 'thẻ thành viên', english: 'membership card' },
                        { chinese: '所有', pinyin: 'suǒyǒu', vietnamese: 'tất cả', english: 'all, every' },
                        { chinese: '获得', pinyin: 'huòdé', vietnamese: 'đạt được, giành được', english: 'to obtain, to gain' },
                        { chinese: '情况', pinyin: 'qíngkuàng', vietnamese: 'tình hình', english: 'situation, circumstances' },
                        { chinese: '例如', pinyin: 'lìrú', vietnamese: 'ví dụ', english: 'for example' },
                        { chinese: '举办', pinyin: 'jǔbàn', vietnamese: 'tổ chức, tiến hành', english: 'to hold (an event)' },
                        { chinese: '各', pinyin: 'gè', vietnamese: 'các, mỗi', english: 'each, every' },
                        { chinese: '降低', pinyin: 'jiàngdī', vietnamese: 'giảm bớt', english: 'to reduce, to lower' },
                    ],
                    grammar: [
                        { title: { en: "Noun '其中' (qízhōng)", vi: "Danh từ 其中", zh: "名词“其中”" }, explanation: { en: ["Means 'among them' or 'of which'. Used to indicate a part of a whole."], vi: ["Có nghĩa là 'trong đó' hoặc 'trong số đó'. Dùng để chỉ một phần của một tổng thể."], zh: ["意思是“其中”或“其中之一”。用于表示整体的一部分。"] }},
                        { title: { en: "Locational Noun '(在)...下'", vi: "Danh từ chỉ phương vị (在)...下", zh: "方位名词(在)...下" }, explanation: { en: ["Indicates 'under' or 'in the context of'. E.g., 在老师的指导下 (under the teacher's guidance)."], vi: ["Chỉ 'dưới' hoặc 'trong bối cảnh'. Vd. 在老师的指导下 (dưới sự hướng dẫn của giáo viên)."], zh: ["表示“在...之下”或“在...的背景下”。例如：在老师的指导下。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check old material."], vi: ["Kiểm tra bài cũ."], zh: ["复习旧知识。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Answer questions about the dialogue.", "Do and correct exercises from page 83, 84.", "Homework: Write a paragraph about your shopping habits."], vi: ["Trả lời các câu hỏi về đoạn thoại.", "Làm và sửa bài tập trang 83, 84.", "BTVN: Viết 1 đoạn văn về chủ đề 'thói quen mua sắm của bạn'."], zh: ["回答对话中的问题。", "完成并订正83, 84页的练习。", "作业：写一篇关于你的购物习惯的短文。"] } },
                    ]
                }
            ]
        },
        {
            id: 42,
            title: { en: "Unit 7: The best doctor is yourself", vi: "Bài 7: Bác sĩ tốt nhất là chính mình", zh: "第七单元: 最好的医生是自己" },
            lessons: [
                {
                    id: 4201,
                    title: { en: "Verb '估计' and Separable Verbs", vi: "Động từ '估计' và Động từ ly hợp", zh: "动词“估计”和离合词" },
                    aims: {
                        en: ["Use the verb '估计' to express speculation.", "Differentiate '估计' and '可能'.", "Use the verb '来不及' to express.", "Know how to repeat separable verbs.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách sử dụng động từ 估计 để diễn đạt sự suy đoán.", "Học sinh phân biệt được 估计 và 可能.", "Sử dụng được động từ 来不及 để diễn đạt.", "Biết cách lặp lại các động từ ly hợp.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用动词“估计”表达推测。", "区分“估计”和“可能”。", "会用动词“来不及”表达。", "学会离合词的重复。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '流血', pinyin: 'liúxuè', vietnamese: 'chảy máu', english: 'to bleed' },
                        { chinese: '擦', pinyin: 'cā', vietnamese: 'lau, chùi', english: 'to wipe, to rub' },
                        { chinese: '气候', pinyin: 'qìhòu', vietnamese: 'khí hậu', english: 'climate' },
                        { chinese: '估计', pinyin: 'gūjì', vietnamese: 'ước tính, đoán', english: 'to estimate, to guess' },
                        { chinese: '咳嗽', pinyin: 'késou', vietnamese: 'ho', english: 'to cough' },
                        { chinese: '严重', pinyin: 'yánzhòng', vietnamese: 'nghiêm trọng', english: 'serious, severe' },
                        { chinese: '窗户', pinyin: 'chuānghu', vietnamese: 'cửa sổ', english: 'window' },
                        { chinese: '空气', pinyin: 'kōngqì', vietnamese: 'không khí', english: 'air' },
                        { chinese: '抽烟', pinyin: 'chōuyān', vietnamese: 'hút thuốc', english: 'to smoke' },
                        { chinese: '动作', pinyin: 'dòngzuò', vietnamese: 'động tác', english: 'action, movement' },
                        { chinese: '帅', pinyin: 'shuài', vietnamese: 'đẹp trai', english: 'handsome' },
                        { chinese: '出现', pinyin: 'chūxiàn', vietnamese: 'xuất hiện', english: 'to appear, to emerge' },
                        { chinese: '后悔', pinyin: 'hòuhuǐ', vietnamese: 'hối hận', english: 'to regret' },
                        { chinese: '来不及', pinyin: 'láibují', vietnamese: 'không kịp', english: 'there\'s not enough time' },
                        { chinese: '反对', pinyin: 'fǎnduì', vietnamese: 'phản đối', english: 'to oppose' },
                        { chinese: '大夫', pinyin: 'dàifu', vietnamese: 'bác sĩ', english: 'doctor' },
                        { chinese: '植物', pinyin: 'zhíwù', vietnamese: 'thực vật', english: 'plant' },
                        { chinese: '研究', pinyin: 'yánjiū', vietnamese: 'nghiên cứu', english: 'to research' },
                        { chinese: '超过', pinyin: 'chāoguò', vietnamese: 'vượt quá', english: 'to exceed' },
                        { chinese: '散步', pinyin: 'sànbù', vietnamese: 'đi dạo', english: 'to take a walk' },
                    ],
                    grammar: [
                        { title: { en: "Verb '估计' (gūjì)", vi: "Động từ 估计", zh: "动词“估计”" }, explanation: { en: ["Means 'to estimate' or 'to guess'. Used to express a rough judgment or prediction."], vi: ["Có nghĩa là 'ước tính' hoặc 'đoán'. Dùng để diễn tả một phán đoán hoặc dự đoán sơ bộ."], zh: ["意思是“估计”或“猜测”。用于表达粗略的判断或预测。"] }},
                        { title: { en: "Verb '来不及' (láibují)", vi: "Động từ 来不及", zh: "动词“来不及”" }, explanation: { en: ["Means 'there's not enough time (to do something)'. Indicates that an action cannot be completed due to lack of time."], vi: ["Có nghĩa là 'không kịp (làm gì đó)'. Chỉ một hành động không thể hoàn thành do thiếu thời gian."], zh: ["意思是“来不及（做某事）”。表示因时间不足而无法完成某事。"] }},
                        { title: { en: "Repetition of Separable Verbs", vi: "Sự lặp lại của động từ ly hợp", zh: "离合词的重复" }, explanation: { en: ["Some verbs in Chinese can be separated and repeated (e.g., 散散步) to indicate a brief or casual action."], vi: ["Một số động từ trong tiếng Trung có thể tách ra và lặp lại (ví dụ: 散散步) để chỉ một hành động ngắn gọn hoặc ngẫu nhiên."], zh: ["汉语中有些动词可以拆开重复（例如：散散步），表示动作的短暂或随意。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Choose a few students to read their homework for the class to guess the time mentioned in the sentence."], vi: ["Chọn 1 vài học sinh đọc phần bài tập về nhà đã chuẩn bị để cả lớp đoán thời gian được nhắc đến trong câu đó."], zh: ["选择几名学生朗读作业，让全班同学猜测句子中提到的时间。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Answer questions from page 91.", "Homework: Fill in the blanks with given words."], vi: ["Trả lời câu hỏi trang 91.", "BTVN: Điền mệnh đề vào chỗ trống với từ được cho."], zh: ["回答第91页的问题。", "作业：用给定词语填空。"] } },
                    ]
                },
                {
                    id: 4202,
                    title: { en: "Conjunction '要是' and Structure '既...又/也/还...'", vi: "Liên từ '要是' và Cấu trúc '既...又/也/还...'", zh: "连词“要是”和结构“既...又/也/还...”" },
                    aims: {
                        en: ["Use the conjunction '要是'.", "Use the structure '既...又/也/还...'.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách sử dụng liên từ 要是.", "Biết cách sử dụng cấu trúc 既......又/也/还.......", "Ghi nhớ từ vựng."],
                        zh: ["学会使用连词“要是”。", "学会使用“既...又/也/还...”结构。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '指', pinyin: 'zhǐ', vietnamese: 'chỉ, ngón tay', english: 'to point, finger' },
                        { chinese: '精神', pinyin: 'jīngshén', vietnamese: 'tinh thần, năng lượng', english: 'spirit, energy' },
                        { chinese: '教授', pinyin: 'jiàoshòu', vietnamese: 'giáo sư', english: 'professor' },
                        { chinese: '数字', pinyin: 'shùzì', vietnamese: 'chữ số, con số', english: 'number, figure' },
                        { chinese: '说明', pinyin: 'shuōmíng', vietnamese: 'giải thích, chứng minh', english: 'to explain, to show' },
                        { chinese: '要是', pinyin: 'yàoshi', vietnamese: 'nếu như', english: 'if, in case' },
                        { chinese: '既', pinyin: 'jì', vietnamese: 'vừa... vừa...', english: 'both... and...' },
                        { chinese: '减肥', pinyin: 'jiǎnféi', vietnamese: 'giảm cân', english: 'to lose weight' },
                        { chinese: '辛苦', pinyin: 'xīnkǔ', vietnamese: 'vất vả, cực khổ', english: 'hard, laborious' },
                        { chinese: '肚子', pinyin: 'dùzi', vietnamese: 'bụng', english: 'belly, stomach' },
                        { chinese: '感情', pinyin: 'gǎnqíng', vietnamese: 'tình cảm', english: 'feeling, emotion' },
                        { chinese: '烦恼', pinyin: 'fánnǎo', vietnamese: 'phiền não, lo lắng', english: 'to be annoyed, worries' },
                        { chinese: '掉', pinyin: 'diào', vietnamese: 'rơi, rụng', english: 'to fall, to drop' },
                    ],
                    grammar: [
                        { title: { en: "Conjunction '要是' (yàoshi)", vi: "Liên từ 要是", zh: "连词“要是”" }, explanation: { en: ["Means 'if' or 'in case'. Used to introduce a conditional clause."], vi: ["Có nghĩa là 'nếu như' hoặc 'trong trường hợp'. Dùng để giới thiệu một mệnh đề điều kiện."], zh: ["意思是“如果”或“万一”。用于引出条件状语从句。"] }},
                        { title: { en: "Structure: 既......又/也/还...", vi: "Cấu trúc: 既......又/也/还...", zh: "结构：既......又/也/还..." }, explanation: { en: ["Means 'both... and...' or 'not only... but also...'. Used to connect two parallel clauses or adjectives."], vi: ["Có nghĩa là 'vừa... vừa...' hoặc 'không những... mà còn...'. Dùng để nối hai mệnh đề hoặc tính từ song song."], zh: ["意思是“既...又...”或“不仅...而且...”。用于连接两个并列的分句或形容词。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Answer questions from page 94.", "Homework: Write a paragraph about your daily habits."], vi: ["Trả lời các câu hỏi trang 94.", "BTVN: Viết 1 đoạn văn về chủ đề 'nói về thói quen hàng ngày của bạn'."], zh: ["回答第94页的问题。", "作业：写一篇关于你日常习惯的短文。"] } },
                    ]
                }
            ]
        },
        {
            id: 43,
            title: { en: "Unit 8: Life is not lacking in beauty", vi: "Bài 8: Cuộc sống không thiếu cái đẹp", zh: "第八单元: 生活中不缺少美" },
            lessons: [
                {
                    id: 4301,
                    title: { en: "Verb '使' and Conjunction '只要'", vi: "Động từ '使' và Liên từ '只要'", zh: "动词“使”和连词“只要”" },
                    aims: {
                        en: ["Use the verb '使'.", "Use the conjunction '只要'.", "Use the adverb '可不是'.", "Memorize vocabulary and radicals."],
                        vi: ["Học sinh biết cách sử dụng động từ 使.", "Biết cách dùng liên từ 只要.", "Biết cách dùng phó từ 可不是.", "Ghi nhớ từ vựng và bộ."],
                        zh: ["学会使用动词“使”。", "会用连词“只要”。", "会用副词“可不是”。", "记住生词和部首。"]
                    },
                    vocabulary: [
                        { chinese: '巧克力', pinyin: 'qiǎokèlì', vietnamese: 'sô cô la', english: 'chocolate' },
                        { chinese: '亲戚', pinyin: 'qīnqi', vietnamese: 'họ hàng', english: 'relative' },
                        { chinese: '伤心', pinyin: 'shāngxīn', vietnamese: 'đau lòng, buồn bã', english: 'sad, heartbroken' },
                        { chinese: '使', pinyin: 'shǐ', vietnamese: 'khiến, làm cho', english: 'to make, to cause' },
                        { chinese: '心情', pinyin: 'xīnqíng', vietnamese: 'tâm trạng', english: 'mood, state of mind' },
                        { chinese: '愉快', pinyin: 'yúkuài', vietnamese: 'vui vẻ', english: 'happy, pleasant' },
                        { chinese: '景色', pinyin: 'jǐngsè', vietnamese: 'cảnh sắc', english: 'scenery, view' },
                        { chinese: '放松', pinyin: 'fàngsōng', vietnamese: 'thư giãn', english: 'to relax' },
                        { chinese: '压力', pinyin: 'yālì', vietnamese: 'áp lực', english: 'pressure' },
                        { chinese: '回忆', pinyin: 'huíyì', vietnamese: 'hồi ức, nhớ lại', english: 'to recall, memory' },
                        { chinese: '发生', pinyin: 'fāshēng', vietnamese: 'xảy ra', english: 'to happen, to occur' },
                        { chinese: '成为', pinyin: 'chéngwéi', vietnamese: 'trở thành', english: 'to become' },
                        { chinese: '只要', pinyin: 'zhǐyào', vietnamese: 'chỉ cần', english: 'as long as, provided that' },
                        { chinese: '师傅', pinyin: 'shīfu', vietnamese: 'thợ, sư phụ', english: 'master, skilled worker' },
                        { chinese: '大使馆', pinyin: 'dàshǐguǎn', vietnamese: 'đại sứ quán', english: 'embassy' },
                        { chinese: '堵车', pinyin: 'dǔchē', vietnamese: 'tắc đường', english: 'traffic jam' },
                        { chinese: '距离', pinyin: 'jùlí', vietnamese: 'khoảng cách', english: 'distance' },
                        { chinese: '耐心', pinyin: 'nàixīn', vietnamese: 'kiên nhẫn', english: 'patience' },
                    ],
                    grammar: [
                        { title: { en: "Verb '使' (shǐ)", vi: "Động từ 使", zh: "动词“使”" }, explanation: { en: ["Means 'to make', 'to cause', or 'to enable'. Used to indicate a cause-and-effect relationship."], vi: ["Có nghĩa là 'khiến', 'làm cho' hoặc 'cho phép'. Dùng để chỉ mối quan hệ nhân quả."], zh: ["意思是“使”、“让”或“能够”。用于表示因果关系。"] }},
                        { title: { en: "Conjunction '只要' (zhǐyào)", vi: "Liên từ 只要", zh: "连词“只要”" }, explanation: { en: ["Means 'as long as' or 'provided that'. Used to introduce a necessary condition."], vi: ["Có nghĩa là 'chỉ cần' hoặc 'miễn là'. Dùng để giới thiệu một điều kiện cần thiết."], zh: ["意思是“只要”或“只要...就”。用于引出必要条件。"] }},
                        { title: { en: "Adverb '可不是' (kěbùshì)", vi: "Phó từ 可不是", zh: "副词“可不是”" }, explanation: { en: ["Means 'exactly' or 'that's right'. Used to express agreement or confirmation."], vi: ["Có nghĩa là 'đúng vậy' hoặc 'chính xác'. Dùng để diễn tả sự đồng ý hoặc xác nhận."], zh: ["意思是“可不是”或“正是”。用于表示同意或确认。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Answer questions from page 102.", "Homework: Review old material."], vi: ["Trả lời câu hỏi trang 102.", "Dặn dò học bài cũ."], zh: ["回答第102页的问题。", "作业：复习旧知识。"] } },
                    ]
                },
                {
                    id: 4302,
                    title: { en: "Conjunction '因此' and Adverb '往往'", vi: "Liên từ '因此' và Phó từ '往往'", zh: "连词“因此”和副词“往往”" },
                    aims: {
                        en: ["Use the conjunction '因此'.", "Differentiate '往往' and '经常'.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách dùng liên từ 因此.", "Phân biệt được 往往 và 经常.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用连词“因此”。", "区分“往往”和“经常”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '生命', pinyin: 'shēngmìng', vietnamese: 'sinh mệnh, sự sống', english: 'life' },
                        { chinese: '缺少', pinyin: 'quēshǎo', vietnamese: 'thiếu', english: 'to lack, to be short of' },
                        { chinese: '到处', pinyin: 'dàochù', vietnamese: 'khắp nơi', english: 'everywhere' },
                        { chinese: '态度', pinyin: 'tàidu', vietnamese: 'thái độ', english: 'attitude' },
                        { chinese: '因此', pinyin: 'yīncǐ', vietnamese: 'do đó, vì vậy', english: 'therefore, so' },
                        { chinese: '科学', pinyin: 'kēxué', vietnamese: 'khoa học', english: 'science' },
                        { chinese: '证明', pinyin: 'zhèngmíng', vietnamese: 'chứng minh', english: 'to prove, to certify' },
                        { chinese: '往往', pinyin: 'wǎngwǎng', vietnamese: 'thường, hay', english: 'often, usually (implies regularity)' },
                        { chinese: '阳光', pinyin: 'yángguāng', vietnamese: 'ánh nắng', english: 'sunshine' },
                        { chinese: '积极', pinyin: 'jījí', vietnamese: 'tích cực', english: 'positive, active' },
                        { chinese: '特点', pinyin: 'tèdiǎn', vietnamese: 'đặc điểm', english: 'characteristic, feature' },
                    ],
                    grammar: [
                        { title: { en: "Conjunction '因此' (yīncǐ)", vi: "Liên từ 因此", zh: "连词“因此”" }, explanation: { en: ["Means 'therefore' or 'as a result'. Used to indicate a cause-and-effect relationship."], vi: ["Có nghĩa là 'do đó' hoặc 'vì vậy'. Dùng để chỉ mối quan hệ nhân quả."], zh: ["意思是“因此”或“所以”。用于表示因果关系。"] }},
                        { title: { en: "Adverb '往往' (wǎngwǎng)", vi: "Phó từ 往往", zh: "副词“往往”" }, explanation: { en: ["Means 'often' or 'usually'. Used to describe situations that regularly happen under certain conditions."], vi: ["Có nghĩa là 'thường' hoặc 'hay'. Dùng để miêu tả những tình huống thường xuyên xảy ra trong những điều kiện nhất định."], zh: ["意思是“常常”或“通常”。用于描述在特定条件下经常发生的情况。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check old material."], vi: ["Kiểm tra bài cũ."], zh: ["复习旧知识。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Do exercises from page 104, 105.", "Homework: Write a paragraph about what you do to make yourself feel better when you are in a bad mood."], vi: ["Làm và sửa bài tập trang 104, 105.", "BTVN: viết 1 đoạn văn về chủ đề 'khi tâm trạng không tốt bạn sẽ làm gì để tâm trạng trở nên tốt hơn?'"], zh: ["完成并订正104, 105页的练习。", "作业：写一篇关于心情不好时如何让自己心情变好的短文。"] } },
                    ]
                }
            ]
        },
        {
            id: 44,
            title: { en: "Unit 9: The sunshine is always after the storm", vi: "Bài 9: Nắng ấm luôn đến sau mưa bão", zh: "第九单元: 阳光总在风雨后" },
            lessons: [
                {
                    id: 4401,
                    title: { en: "Adverb '难道' and Preposition '通过'", vi: "Phó từ '难道' và Giới từ '通过'", zh: "副词“难道”和介词“通过”" },
                    aims: {
                        en: ["Use the adverb '难道'.", "Use '通过'.", "Differentiate '通过' and '经过'.", "Use '可是' in communication.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách sử dụng phó từ 难道.", "Biết cách sử dụng Through.", "Phân biệt được Through và After.", "Dùng được 可是 khi giao tiếp.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用副词“难道”。", "会用“通过”。", "区分“通过”和“经过”。", "会用“可是”进行交际。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '饼干', pinyin: 'bǐnggān', vietnamese: 'bánh quy', english: 'biscuit, cracker' },
                        { chinese: '难道', pinyin: 'nándào', vietnamese: 'chẳng lẽ', english: 'could it be that...?' },
                        { chinese: '得', pinyin: 'děi', vietnamese: 'phải', english: 'must, have to' },
                        { chinese: '坚持', pinyin: 'jiānchí', vietnamese: 'kiên trì', english: 'to persist in' },
                        { chinese: '放弃', pinyin: 'fàngqì', vietnamese: 'từ bỏ', english: 'to give up' },
                        { chinese: '主意', pinyin: 'zhǔyì', vietnamese: 'ý kiến, ý định', english: 'idea, plan' },
                        { chinese: '网球', pinyin: 'wǎngqiú', vietnamese: 'quần vợt', english: 'tennis' },
                        { chinese: '国际', pinyin: 'guójì', vietnamese: 'quốc tế', english: 'international' },
                        { chinese: '轻松', pinyin: 'qīngsōng', vietnamese: 'thoải mái, nhẹ nhàng', english: 'relaxed, easy' },
                        { chinese: '赢', pinyin: 'yíng', vietnamese: 'thắng', english: 'to win' },
                        { chinese: '随便', pinyin: 'suíbiàn', vietnamese: 'tùy tiện, tùy ý', english: 'casual, informal' },
                        { chinese: '汗', pinyin: 'hàn', vietnamese: 'mồ hôi', english: 'sweat' },
                        { chinese: '通过', pinyin: 'tōngguò', vietnamese: 'thông qua, vượt qua', english: 'through, to pass through' },
                        { chinese: '篇', pinyin: 'piān', vietnamese: 'bài, thiên (văn)', english: 'measure word for articles, chapters' },
                        { chinese: '作家', pinyin: 'zuòjiā', vietnamese: 'nhà văn', english: 'writer' },
                        { chinese: '当时', pinyin: 'dāngshí', vietnamese: 'lúc đó, khi đó', english: 'at that time' },
                        { chinese: '正确', pinyin: 'zhèngquè', vietnamese: 'chính xác, đúng đắn', english: 'correct, right' },
                        { chinese: '理想', pinyin: 'lǐxiǎng', vietnamese: 'lý tưởng', english: 'ideal' },
                    ],
                    grammar: [
                        { title: { en: "Adverb '难道' (nándào)", vi: "Phó từ 难道", zh: "副词“难道”" }, explanation: { en: ["Used in rhetorical questions to express surprise, doubt, or to challenge a statement, meaning 'could it be that...?' or 'do you mean to say...?'"], vi: ["Dùng trong câu hỏi tu từ để diễn tả sự ngạc nhiên, nghi ngờ hoặc thách thức một phát biểu, có nghĩa là 'chẳng lẽ...?' hoặc 'lẽ nào...?'"], zh: ["用于反问句，表示惊讶、怀疑或反驳，意思是“难道...吗？”或“难道说...吗？”"] }},
                        { title: { en: "Preposition '通过' (tōngguò)", vi: "Giới từ 通过", zh: "介词“通过”" }, explanation: { en: ["Means 'through', 'by means of', or 'via'. Used to indicate the channel, method, or means by which something is achieved."], vi: ["Có nghĩa là 'thông qua', 'bằng cách' hoặc 'qua'. Dùng để chỉ kênh, phương pháp hoặc phương tiện để đạt được điều gì đó."], zh: ["意思是“通过”、“凭借”或“经由”。用于表示实现某事的途径、方法或手段。"] }},
                        { title: { en: "Comparison of '通过' and '经过'", vi: "So sánh '通过' và '经过'", zh: "比较“通过”和“经过”" }, explanation: { en: ["'通过' emphasizes passing through a barrier or by means of something. '经过' emphasizes the process of passing through a place or time."], vi: ["'通过' nhấn mạnh việc đi qua một rào cản hoặc bằng một phương tiện nào đó. '经过' nhấn mạnh quá trình đi qua một địa điểm hoặc thời gian."], zh: ["“通过”强调穿过障碍或通过某种方式。“经过”强调经过某个地点或时间的过程。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Answer questions from page 116.", "Homework: textbook."], vi: ["Trả lời câu hỏi trang 116.", "BTVN: sách bài tập."], zh: ["回答第116页的问题。", "作业：课本。"] } },
                    ]
                },
                {
                    id: 4402,
                    title: { en: "Noun '结果' and Verb '上'", vi: "Danh từ '结果' và Động từ '上'", zh: "名词“结果”和动词“上”" },
                    aims: {
                        en: ["Use the noun '结果' to express results.", "Use the verb '上' to express reaching or being sufficient in quantity or degree.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách sử dụng từ 结果 để diễn đạt kết quả.", "Biết cách sử dụng động từ 上 để diễn tả ý đạt đến hoặc đủ về số lượng hay mức độ.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用名词“结果”表达结果。", "学会使用动词“上”表达达到或数量或程度足够。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '勇敢', pinyin: 'yǒnggǎn', vietnamese: 'dũng cảm', english: 'brave' },
                        { chinese: '结果', pinyin: 'jiéguǒ', vietnamese: 'kết quả', english: 'result, outcome' },
                        { chinese: '失败', pinyin: 'shībài', vietnamese: 'thất bại', english: 'to fail, failure' },
                        { chinese: '过程', pinyin: 'guòchéng', vietnamese: 'quá trình', english: 'process' },
                        { chinese: '至少', pinyin: 'zhìshǎo', vietnamese: 'ít nhất', english: 'at least' },
                        { chinese: '总结', pinyin: 'zǒngjié', vietnamese: 'tổng kết, đúc kết', english: 'to summarize, summary' },
                        { chinese: '取', pinyin: 'qǔ', vietnamese: 'lấy, đạt được', english: 'to take, to get' },
                        { chinese: '经历', pinyin: 'jīnglì', vietnamese: 'trải qua, kinh nghiệm', english: 'to experience, experience' },
                        { chinese: '许多', pinyin: 'xǔduō', vietnamese: 'nhiều', english: 'many, much' },
                        { chinese: '区别', pinyin: 'qūbié', vietnamese: 'khác biệt', english: 'difference' },
                        { chinese: '暂时', pinyin: 'zànshí', vietnamese: 'tạm thời', english: 'temporary, for the time being' },
                        { chinese: '面对', pinyin: 'miànduì', vietnamese: 'đối mặt', english: 'to face, to confront' },
                    ],
                    grammar: [
                        { title: { en: "Noun '结果' (jiéguǒ)", vi: "Danh từ 结果", zh: "名词“结果”" }, explanation: { en: ["Means 'result' or 'outcome'. Used to indicate the consequence of an action or event."], vi: ["Có nghĩa là 'kết quả' hoặc 'hậu quả'. Dùng để chỉ hậu quả của một hành động hoặc sự kiện."], zh: ["意思是“结果”或“后果”。用于表示动作或事件的后果。"] }},
                        { title: { en: "Verb '上' (shàng)", vi: "Động từ 上", zh: "动词“上”" }, explanation: { en: ["Can indicate reaching a certain level, quantity, or degree, or starting an action."], vi: ["Có thể chỉ đạt đến một mức độ, số lượng hoặc trình độ nhất định, hoặc bắt đầu một hành động."], zh: ["可以表示达到某个水平、数量或程度，或开始某个动作。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Do exercises from page 120, 121.", "Homework: textbook."], vi: ["Làm và sửa bài tập trang 120, 121.", "BTVN: sách bài tập."], zh: ["完成并订正120, 121页的练习。", "作业：课本。"] } },
                    ]
                }
            ]
        },
        {
            id: 45,
            title: { en: "Unit 10: The standard of happiness", vi: "Bài 10: Tiêu chuẩn của hạnh phúc", zh: "第十单元: 幸福的标准" },
            lessons: [
                {
                    id: 4501,
                    title: { en: "Adverbs '不过', '确实' and Structure '在...看来'", vi: "Phó từ '不过', '确实' và Cấu trúc '在...看来'", zh: "副词“不过”、“确实”和结构“在...看来”" },
                    aims: {
                        en: ["Differentiate '不过' and '但是'.", "Use '确实' to express.", "Use the structure '在...看来'.", "Memorize vocabulary and radicals."],
                        vi: ["Học sinh biết cách phân biệt 不过 và 但是.", "Biết cách dùng từ 确实 để diễn đạt.", "Biết cách dùng cấu trúc 在......看来.", "Ghi nhớ từ vựng và bộ."],
                        zh: ["区分“不过”和“但是”。", "会用“确实”表达。", "学会使用“在...看来”结构。", "记住生词和部首。"]
                    },
                    vocabulary: [
                        { chinese: '礼拜天', pinyin: 'lǐbàitiān', vietnamese: 'chủ nhật', english: 'Sunday' },
                        { chinese: '空儿', pinyin: 'kòngr', vietnamese: 'thời gian rảnh', english: 'free time' },
                        { chinese: '母亲', pinyin: 'mǔqīn', vietnamese: 'mẹ', english: 'mother' },
                        { chinese: '不过', pinyin: 'búguò', vietnamese: 'nhưng mà', english: 'but, however' },
                        { chinese: '永远', pinyin: 'yǒngyuǎn', vietnamese: 'mãi mãi', english: 'forever' },
                        { chinese: '方向', pinyin: 'fāngxiàng', vietnamese: 'phương hướng', english: 'direction' },
                        { chinese: '优秀', pinyin: 'yōuxiù', vietnamese: 'ưu tú, xuất sắc', english: 'excellent, outstanding' },
                        { chinese: '硕士', pinyin: 'shuòshì', vietnamese: 'thạc sĩ', english: 'master\'s degree' },
                        { chinese: '翻译', pinyin: 'fānyì', vietnamese: 'phiên dịch, biên dịch', english: 'to translate, translator' },
                        { chinese: '确实', pinyin: 'quèshí', vietnamese: 'thật sự, quả thực', english: 'indeed, truly' },
                        { chinese: '兴奋', pinyin: 'xīngfèn', vietnamese: 'phấn khích', english: 'excited' },
                        { chinese: '拉', pinyin: 'lā', vietnamese: 'kéo', english: 'to pull' },
                        { chinese: '建议', pinyin: 'jiànyì', vietnamese: 'đề nghị, kiến nghị', english: 'to suggest, suggestion' },
                        { chinese: '职业', pinyin: 'zhíyè', vietnamese: 'nghề nghiệp', english: 'occupation, profession' },
                        { chinese: '关键', pinyin: 'guānjiàn', vietnamese: 'then chốt, mấu chốt', english: 'key, crucial' },
                        { chinese: '将来', pinyin: 'jiānglái', vietnamese: 'tương lai', english: 'future' },
                        { chinese: '发展', pinyin: 'fāzhǎn', vietnamese: 'phát triển', english: 'to develop, development' },
                        { chinese: '躺', pinyin: 'tǎng', vietnamese: 'nằm', english: 'to lie down' },
                        { chinese: '困', pinyin: 'kùn', vietnamese: 'buồn ngủ, khó khăn', english: 'sleepy, trapped' },
                    ],
                    grammar: [
                        { title: { en: "Comparison of '不过' and '但是'", vi: "So sánh '不过' và '但是'", zh: "比较“不过”和“但是”" }, explanation: { en: ["Both mean 'but' or 'however'. '但是' is stronger and more formal than '不过'."], vi: ["Cả hai đều có nghĩa là 'nhưng' hoặc 'tuy nhiên'. '但是' mạnh hơn và trang trọng hơn '不过'."], zh: ["两者都表示“但是”或“然而”。“但是”比“不过”更强、更正式。"] }},
                        { title: { en: "Adverb '确实' (quèshí)", vi: "Phó từ 确实", zh: "副词“确实”" }, explanation: { en: ["Means 'indeed' or 'really'. Used to confirm a fact or emphasize truth."], vi: ["Có nghĩa là 'thật sự' hoặc 'quả thực'. Dùng để xác nhận một sự thật hoặc nhấn mạnh sự thật."], zh: ["意思是“确实”或“真的”。用于确认事实或强调真实性。"] }},
                        { title: { en: "Structure: 在......看来", vi: "Cấu trúc: Trong... xem ra", zh: "结构：在......看来" }, explanation: { en: ["Means 'in one's opinion' or 'from one's point of view'. Used to express a personal perspective."], vi: ["Có nghĩa là 'theo quan điểm của ai đó' hoặc 'đối với ai đó mà nói'. Dùng để diễn tả quan điểm cá nhân."], zh: ["意思是“在...看来”或“从...的角度来看”。用于表达个人观点。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Answer questions from page 130.", "Homework: Translate paragraph 5 on page 131."], vi: ["Trả lời câu hỏi trang 130.", "BTVN: dịch đoạn văn 5 trang 131."], zh: ["回答第130页的问题。", "作业：翻译第131页的第5段。"] } },
                    ]
                },
                {
                    id: 4502,
                    title: { en: "Conjunction '由于' and Verb '比如'", vi: "Liên từ '由于' và Động từ '比如'", zh: "连词“由于”和动词“比如”" },
                    aims: {
                        en: ["Use '由于' to express cause.", "Use the verb '比如' to give examples.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách dùng 由于 để diễn đạt nguyên nhân.", "Sử dụng được động từ 比如 để dẫn ví dụ.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用“由于”表达原因。", "会用动词“比如”举例。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '经济', pinyin: 'jīngjì', vietnamese: 'kinh tế', english: 'economy' },
                        { chinese: '条件', pinyin: 'tiáojiàn', vietnamese: 'điều kiện', english: 'condition' },
                        { chinese: '富', pinyin: 'fù', vietnamese: 'giàu có', english: 'rich' },
                        { chinese: '穷', pinyin: 'qióng', vietnamese: 'nghèo', english: 'poor' },
                        { chinese: '等', pinyin: 'děng', vietnamese: 'vân vân', english: 'etc.' },
                        { chinese: '由于', pinyin: 'yóuyú', vietnamese: 'do, bởi vì', english: 'due to, because of' },
                        { chinese: '比如', pinyin: 'bǐrú', vietnamese: 'ví dụ như', english: 'for example' },
                        { chinese: '橡皮', pinyin: 'xiàngpí', vietnamese: 'cục tẩy', english: 'eraser' },
                        { chinese: '糖', pinyin: 'táng', vietnamese: 'đường, kẹo', english: 'sugar, candy' },
                        { chinese: '低', pinyin: 'dī', vietnamese: 'thấp', english: 'low' },
                        { chinese: '答案', pinyin: 'dáàn', vietnamese: 'đáp án', english: 'answer' },
                    ],
                    grammar: [
                        { title: { en: "Conjunction '由于' (yóuyú)", vi: "Liên từ 由于", zh: "连词“由于”" }, explanation: { en: ["Means 'due to' or 'because of'. Used to introduce a cause or reason."], vi: ["Có nghĩa là 'do' hoặc 'bởi vì'. Dùng để giới thiệu một nguyên nhân hoặc lý do."], zh: ["意思是“由于”或“因为”。用于引出原因或理由。"] }},
                        { title: { en: "Verb '比如' (bǐrú)", vi: "Động từ 比如", zh: "动词“比如”" }, explanation: { en: ["Means 'for example' or 'for instance'. Used to introduce examples."], vi: ["Có nghĩa là 'ví dụ như' hoặc 'chẳng hạn'. Dùng để giới thiệu các ví dụ."], zh: ["意思是“例如”或“比如”。用于引出例子。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check old material."], vi: ["Kiểm tra bài cũ."], zh: ["复习旧知识。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Do exercises from page 134, 135.", "Homework: Write a paragraph about what happiness means to you."], vi: ["Làm và sửa bài tập trang 134, 135.", "BTVN: viết 1 đoạn văn về chủ đề 'đối với bạn hạnh phúc là gì?'"], zh: ["完成并订正134, 135页的练习。", "作业：写一篇关于对你来说什么是幸福的短文。"] } },
                    ]
                }
            ]
        },
        {
            id: 46,
            title: { en: "Review Units 7-10", vi: "Ôn tập Bài 7-10", zh: "复习单元7-10" },
            lessons: [
                {
                    id: 4601,
                    title: { en: "Review and Practice", vi: "Ôn tập và Luyện nói", zh: "复习和口语练习" },
                    aims: {
                        en: ["Review grammar and vocabulary from units 7-10.", "Practice speaking on various topics."],
                        vi: ["Ôn tập ngữ pháp và từ vựng từ bài 7-10.", "Luyện nói với các chủ đề đa dạng."],
                        zh: ["复习7-10单元的语法和词汇。", "练习不同主题的口语。"]
                    },
                    vocabulary: [],
                    grammar: [],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Review key concepts from previous lessons."], vi: ["Ôn tập các khái niệm chính từ các bài học trước."], zh: ["复习前面课程的关键概念。"] } },
                        { type: 'During', description: { en: ["Complete review exercises.", "Speaking practice with 5 topics; students draw lots and prepare for 5-8 minutes before speaking."], vi: ["Hoàn thành bài tập ôn tập.", "Luyện nói với 5 chủ đề; học sinh bốc thăm và chuẩn bị 5-8 phút trước khi nói."], zh: ["完成复习练习。", "进行5个主题的口语练习；学生抽签并准备5-8分钟后发言。"] } },
                        { type: 'Wrap-up', description: { en: ["Summarize review session.", "Prepare for the next unit."], vi: ["Tổng kết buổi ôn tập.", "Chuẩn bị cho bài học tiếp theo."], zh: ["总结复习内容。", "准备下一单元。"] } },
                    ]
                }
            ]
        },
        {
            id: 47,
            title: { en: "Unit 11: Reading is good", vi: "Bài 11: Đọc sách tốt", zh: "第十一单元: 读书好" },
            lessons: [
                {
                    id: 4701,
                    title: { en: "Conjunctions '否则', '无论' and Preposition '连'", vi: "Liên từ '否则', '无论' và Giới từ '连'", zh: "连词“否则”、“无论”和介词“连”" },
                    aims: {
                        en: ["Use the preposition '连'.", "Use the conjunction '否则'.", "Use the conjunction '无论'.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách sử dụng giới từ 连.", "Học sinh biết cách sử dụng liên từ 否则.", "Học sinh biết cách sử dụng liên từ 无论.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用介词“连”。", "学会使用连词“否则”。", "学会使用连词“无论”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '流利', pinyin: 'liúlì', vietnamese: 'lưu loát', english: 'fluent' },
                        { chinese: '厉害', pinyin: 'lìhai', vietnamese: 'giỏi, lợi hại', english: 'awesome, severe' },
                        { chinese: '语法', pinyin: 'yǔfǎ', vietnamese: 'ngữ pháp', english: 'grammar' },
                        { chinese: '准确', pinyin: 'zhǔnquè', vietnamese: 'chính xác', english: 'accurate, precise' },
                        { chinese: '词语', pinyin: 'cíyǔ', vietnamese: 'từ ngữ', english: 'words, terms' },
                        { chinese: '连', pinyin: 'lián', vietnamese: 'ngay cả, nối', english: 'even, to connect' },
                        { chinese: '阅读', pinyin: 'yuèdú', vietnamese: 'đọc', english: 'to read' },
                        { chinese: '来得及', pinyin: 'láidejí', vietnamese: 'kịp', english: 'there\'s still time' },
                        { chinese: '复杂', pinyin: 'fùzá', vietnamese: 'phức tạp', english: 'complicated, complex' },
                        { chinese: '只好', pinyin: 'zhǐhǎo', vietnamese: 'đành phải', english: 'to have to, to be forced to' },
                        { chinese: '天空', pinyin: 'tiānkōng', vietnamese: 'bầu trời', english: 'sky' },
                        { chinese: '猜', pinyin: 'cāi', vietnamese: 'đoán', english: 'to guess' },
                        { chinese: '否则', pinyin: 'fǒuzé', vietnamese: 'nếu không thì', english: 'otherwise, if not' },
                        { chinese: '客厅', pinyin: 'kètīng', vietnamese: 'phòng khách', english: 'living room' },
                        { chinese: '无论', pinyin: 'wúlùn', vietnamese: 'bất kể, dù cho', english: 'no matter what/how' },
                        { chinese: '杂志', pinyin: 'zázhì', vietnamese: 'tạp chí', english: 'magazine' },
                        { chinese: '著名', pinyin: 'zhùmíng', vietnamese: 'nổi tiếng', english: 'famous' },
                        { chinese: '页', pinyin: 'yè', vietnamese: 'trang', english: 'page' },
                        { chinese: '增加', pinyin: 'zēngjiā', vietnamese: 'tăng thêm', english: 'to increase' },
                    ],
                    grammar: [
                        { title: { en: "Preposition '连' (lián)", vi: "Giới từ Liên", zh: "介词“连”" }, explanation: { en: ["Means 'even'. Used to emphasize an extreme case."], vi: ["Có nghĩa là 'ngay cả'. Dùng để nhấn mạnh một trường hợp cực đoan."], zh: ["意思是“甚至”。用于强调极端情况。"] }},
                        { title: { en: "Conjunction '否则' (fǒuzé)", vi: "Liên từ Phủ tắc", zh: "连词“否则”" }, explanation: { en: ["Means 'otherwise' or 'if not'. Used to indicate a negative consequence if a condition is not met."], vi: ["Có nghĩa là 'nếu không thì' hoặc 'bằng không'. Dùng để chỉ hậu quả tiêu cực nếu một điều kiện không được đáp ứng."], zh: ["意思是“否则”或“不然”。用于表示不满足条件时的消极后果。"] }},
                        { title: { en: "Conjunction '无论' (wúlùn)", vi: "Liên từ Vô luận", zh: "连词“无论”" }, explanation: { en: ["Means 'no matter what/how' or 'regardless of'. Used to introduce a concessive clause."], vi: ["Có nghĩa là 'bất kể' hoặc 'dù cho'. Dùng để giới thiệu một mệnh đề nhượng bộ."], zh: ["意思是“无论”或“不管”。用于引出让步状语从句。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Answer questions from page 16.", "Homework: Review old material."], vi: ["Trả lời câu hỏi trang 16.", "Dặn dò học bài cũ."], zh: ["回答第16页的问题。", "作业：复习旧知识。"] } },
                    ]
                },
                {
                    id: 4702,
                    title: { en: "Conjunctions '然而' and '同时'", vi: "Liên từ '然而' và '同时'", zh: "连词“然而”和“同时”" },
                    aims: {
                        en: ["Use the conjunctions '然而' and '同时' to express.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách sử dụng 2 liên từ 然而 và Đồng thời để diễn đạt.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用连词“然而”和“同时”进行表达。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '文章', pinyin: 'wénzhāng', vietnamese: 'bài viết, văn chương', english: 'article, essay' },
                        { chinese: '之', pinyin: 'zhī', vietnamese: 'của (cổ)', english: 'of (classical)' },
                        { chinese: '内容', pinyin: 'nèiróng', vietnamese: 'nội dung', english: 'content' },
                        { chinese: '然而', pinyin: 'ránér', vietnamese: 'tuy nhiên', english: 'however, yet' },
                        { chinese: '看法', pinyin: 'kànfǎ', vietnamese: 'cách nhìn, quan điểm', english: 'view, opinion' },
                        { chinese: '相同', pinyin: 'xiāngtóng', vietnamese: 'tương đồng', english: 'same, identical' },
                        { chinese: '顺序', pinyin: 'shùnxù', vietnamese: 'thứ tự', english: 'order, sequence' },
                        { chinese: '表示', pinyin: 'biǎoshì', vietnamese: 'biểu thị, bày tỏ', english: 'to express, to show' },
                        { chinese: '养成', pinyin: 'yǎngchéng', vietnamese: 'hình thành, nuôi dưỡng', english: 'to form (a habit), to cultivate' },
                        { chinese: '精彩', pinyin: 'jīngcǎi', vietnamese: 'tuyệt vời, đặc sắc', english: 'brilliant, splendid' },
                    ],
                    grammar: [
                        { title: { en: "Conjunction '然而' (ránér)", vi: "Liên từ 然而", zh: "连词“然而”" }, explanation: { en: ["Means 'however' or 'yet'. Used to introduce a turn in thought or a contrast."], vi: ["Có nghĩa là 'tuy nhiên' hoặc 'mà'. Dùng để giới thiệu một sự chuyển đổi ý hoặc sự tương phản."], zh: ["意思是“然而”或“但是”。用于引出转折或对比。"] }},
                        { title: { en: "Conjunction '同时' (tóngshí)", vi: "Liên từ Đồng thời", zh: "连词“同时”" }, explanation: { en: ["Means 'at the same time' or 'concurrently'. Used to indicate two actions or situations happening simultaneously."], vi: ["Có nghĩa là 'đồng thời' hoặc 'cùng lúc'. Dùng để chỉ hai hành động hoặc tình huống xảy ra cùng lúc."], zh: ["意思是“同时”或“与此同时”。用于表示两个动作或情况同时发生。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check old material."], vi: ["Kiểm tra bài cũ."], zh: ["复习旧知识。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Do exercises from page 19, 20.", "Homework: Write a paragraph about your hobbies."], vi: ["Làm và sửa bài tập trang 19, 20.", "BTVN: viết 1 đoạn văn về chủ đề 'nói về sở thích của bạn'."], zh: ["完成并订正19, 20页的练习。", "作业：写一篇关于你的爱好的短文。"] } },
                    ]
                }
            ]
        },
        {
            id: 48,
            title: { en: "Unit 12: Discover the world with your heart", vi: "Bài 12: Dùng tâm để khám phá thế giới", zh: "第十二单元: 用心发现世界" },
            lessons: [
                {
                    id: 4801,
                    title: { en: "Conjunction '并且' and Preposition '对于'", vi: "Liên từ '并且' và Giới từ '对于'", zh: "连词“并且”和介词“对于”" },
                    aims: {
                        en: ["Use the conjunction '并且'.", "Use the structure '在...也'.", "Differentiate '对于' and '关于'.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách sử dụng liên từ 并且.", "Biết cách sử dụng cấu trúc Trong... cũng.", "Phân biệt được Đối với và Về.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用连词“并且”。", "学会使用“在...也”结构。", "区分“对于”和“关于”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '规定', pinyin: 'guīdìng', vietnamese: 'quy định', english: 'regulation, rule' },
                        { chinese: '死', pinyin: 'sǐ', vietnamese: 'chết', english: 'to die, dead' },
                        { chinese: '可惜', pinyin: 'kěxī', vietnamese: 'đáng tiếc', english: 'pity, regrettable' },
                        { chinese: '全部', pinyin: 'quánbù', vietnamese: 'toàn bộ', english: 'all, whole' },
                        { chinese: '也许', pinyin: 'yěxǔ', vietnamese: 'có lẽ', english: 'perhaps, maybe' },
                        { chinese: '商量', pinyin: 'shāngliang', vietnamese: 'thương lượng, bàn bạc', english: 'to discuss, to consult' },
                        { chinese: '并且', pinyin: 'bìngqiě', vietnamese: 'hơn nữa, đồng thời', english: 'and, moreover' },
                        { chinese: '盐', pinyin: 'yán', vietnamese: 'muối', english: 'salt' },
                        { chinese: '勺子', pinyin: 'sháozi', vietnamese: 'cái thìa', english: 'spoon' },
                        { chinese: '保护', pinyin: 'bǎohù', vietnamese: 'bảo vệ', english: 'to protect' },
                        { chinese: '作用', pinyin: 'zuòyòng', vietnamese: 'tác dụng', english: 'effect, function' },
                        { chinese: '无法', pinyin: 'wúfǎ', vietnamese: 'không cách nào', english: 'unable, cannot' },
                        { chinese: '无', pinyin: 'wú', vietnamese: 'không có', english: 'without, no' },
                        { chinese: '节', pinyin: 'jié', vietnamese: 'tiết, đốt', english: 'section, joint' },
                        { chinese: '详细', pinyin: 'xiángxì', vietnamese: 'chi tiết', english: 'detailed' },
                        { chinese: '解释', pinyin: 'jiěshì', vietnamese: 'giải thích', english: 'to explain' },
                        { chinese: '对于', pinyin: 'duìyú', vietnamese: 'đối với', english: 'regarding, concerning' },
                        { chinese: '叶子', pinyin: 'yèzi', vietnamese: 'lá', english: 'leaf' },
                        { chinese: '教育', pinyin: 'jiàoyù', vietnamese: 'giáo dục', english: 'education' },
                    ],
                    grammar: [
                        { title: { en: "Conjunction '并且' (bìngqiě)", vi: "Liên từ 并且", zh: "连词“并且”" }, explanation: { en: ["Means 'and', 'moreover', or 'furthermore'. Used to connect two clauses, indicating progression or addition."], vi: ["Có nghĩa là 'và', 'hơn nữa' hoặc 'đồng thời'. Dùng để nối hai mệnh đề, chỉ sự tiến triển hoặc bổ sung."], zh: ["意思是“并且”、“而且”或“此外”。用于连接两个分句，表示递进或补充。"] }},
                        { title: { en: "Structure: 在......也", vi: "Cấu trúc: Trong... cũng", zh: "结构：在......也" }, explanation: { en: ["Indicates 'even in... still...'. Eg. 在困难的情况下，他也坚持学习 (Even in difficult situations, he persists in studying)."], vi: ["Chỉ 'ngay cả trong... cũng...'. Vd. 在困难的情况下，他也坚持学习 (Ngay cả trong hoàn cảnh khó khăn, anh ấy cũng kiên trì học tập)."], zh: ["表示“即使在...也...”。例如：在困难的情况下，他也坚持学习。"] }},
                        { title: { en: "Comparison of '对于' and '关于'", vi: "So sánh 'Đối với' và 'Về'", zh: "比较“对于”和“关于”" }, explanation: { en: ["'对于' emphasizes the object or target of an action/statement. '关于' means 'about' or 'concerning' and introduces the topic."], vi: ["'Đối với' nhấn mạnh đối tượng hoặc mục tiêu của hành động/phát biểu. 'Về' có nghĩa là 'về' hoặc 'liên quan đến' và giới thiệu chủ đề."], zh: ["“对于”强调动作/陈述的对象或目标。“关于”意思是“关于”或“有关”，用于引出话题。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check homework.", "Review simple directional complements."], vi: ["Kiểm tra bài tập về nhà.", "Ôn lại bổ ngữ chỉ phương hướng đơn giản."], zh: ["检查作业。", "复习简单的趋向补语。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Praise the student with the most interaction points.", "Homework: textbook."], vi: ["Tuyên dương bạn được nhiều điểm tương tác nhất qua các hoạt động.", "Dặn dò, BTVN: sách bài tập."], zh: ["表扬互动最多的学生。", "作业：课本。"] } },
                    ]
                },
                {
                    id: 4802,
                    title: { en: "Repetition of Noun Measure Words and Conjunction '相反'", vi: "Sự lặp lại Danh từ lượng từ và Liên từ '相反'", zh: "名词量词的重复和连词“相反”" },
                    aims: {
                        en: ["Know how to repeat noun measure words.", "Use the conjunction '相反'.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách lặp lại danh từ lượng từ.", "Sử dụng được liên từ 相 phản.", "Ghi nhớ từ vựng."],
                        zh: ["学会重复名词量词。", "会用连词“相反”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '使用', pinyin: 'shǐyòng', vietnamese: 'sử dụng', english: 'to use' },
                        { chinese: '语言', pinyin: 'yǔyán', vietnamese: 'ngôn ngữ', english: 'language' },
                        { chinese: '直接', pinyin: 'zhíjiē', vietnamese: 'trực tiếp', english: 'direct, directly' },
                        { chinese: '引起', pinyin: 'yǐnqǐ', vietnamese: 'gây ra', english: 'to cause, to lead to' },
                        { chinese: '误会', pinyin: 'wùhuì', vietnamese: 'hiểu lầm', english: 'misunderstanding' },
                        { chinese: '友好', pinyin: 'yǒuhǎo', vietnamese: 'thân thiện', english: 'friendly' },
                        { chinese: '事半功倍', pinyin: 'shìbàngōngbèi', vietnamese: 'gấp đôi hiệu quả với một nửa công sức', english: 'to achieve twice the result with half the effort' },
                        { chinese: '节约', pinyin: 'jiéyuē', vietnamese: 'tiết kiệm', english: 'to save, to economize' },
                        { chinese: '力气', pinyin: 'lìqi', vietnamese: 'sức lực', english: 'strength, effort' },
                        { chinese: '相反', pinyin: 'xiāngfǎn', vietnamese: 'ngược lại', english: 'opposite, contrary' },
                        { chinese: '任务', pinyin: 'rènwu', vietnamese: 'nhiệm vụ', english: 'task, mission' },
                        { chinese: '意见', pinyin: 'yìjiàn', vietnamese: 'ý kiến', english: 'opinion, suggestion' },
                        { chinese: '仔细', pinyin: 'zǐxì', vietnamese: 'tỉ mỉ, cẩn thận', english: 'careful, meticulous' },
                        { chinese: '达到', pinyin: 'dádào', vietnamese: 'đạt được', english: 'to reach, to achieve' },
                    ],
                    grammar: [
                        { title: { en: "Repetition of Noun Measure Words", vi: "Sự lặp lại danh từ lượng từ", zh: "名词量词的重复" }, explanation: { en: ["Repeating a noun measure word (e.g., 个个, 天天) emphasizes 'every single one' or 'every'."], vi: ["Lặp lại danh từ lượng từ (ví dụ: 个个, 天天) nhấn mạnh 'từng cái một' hoặc 'mỗi'."], zh: ["重复名词量词（例如：个个、天天）强调“每一个”或“每个”。"] }},
                        { title: { en: "Conjunction '相反' (xiāngfǎn)", vi: "Liên từ 相 phản", zh: "连词“相反”" }, explanation: { en: ["Means 'on the contrary' or 'instead'. Used to introduce a contrasting situation or opinion."], vi: ["Có nghĩa là 'ngược lại' hoặc 'thay vào đó'. Dùng để giới thiệu một tình huống hoặc ý kiến đối lập."], zh: ["意思是“相反”或“反而”。用于引出对比情况或相反意见。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Do and correct exercises from page 33, 34.", "Homework: Activity 1 on page 34."], vi: ["Làm và sửa bài tập trang 33, 34.", "BTVN: hoạt động 1 trang 34."], zh: ["完成并订正33, 34页的练习。", "作业：第34页活动1。"] } },
                    ]
                }
            ]
        },
        {
            id: 49,
            title: { en: "Unit 13: Drinking tea and watching Peking Opera", vi: "Bài 13: Uống trà xem Kinh kịch", zh: "第十三单元: 喝着茶看京剧" },
            lessons: [
                {
                    id: 4901,
                    title: { en: "Adverb '偶尔' and Preposition '由'", vi: "Phó từ '偶尔' và Giới từ '由'", zh: "副词“偶尔”和介词“由”" },
                    aims: {
                        en: ["Differentiate '大概' and '也许'.", "Use the adverb '偶尔'.", "Use the preposition '由'.", "Memorize vocabulary."],
                        vi: ["Học sinh phân biệt được Đại khái và Có lẽ.", "Học sinh biết cách sử dụng phó từ Ngẫu nhiên.", "Dùng được giới từ Do.", "Ghi nhớ từ vựng."],
                        zh: ["区分“大概”和“也许”。", "学会使用副词“偶尔”。", "会用介词“由”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '京剧', pinyin: 'jīngjù', vietnamese: 'kinh kịch', english: 'Peking Opera' },
                        { chinese: '演员', pinyin: 'yǎnyuán', vietnamese: 'diễn viên', english: 'actor/actress' },
                        { chinese: '观众', pinyin: 'guānzhòng', vietnamese: 'khán giả', english: 'audience' },
                        { chinese: '演出', pinyin: 'yǎnchū', vietnamese: 'biểu diễn', english: 'performance' },
                        { chinese: '大概', pinyin: 'dàgài', vietnamese: 'đại khái, khoảng', english: 'probably, roughly' },
                        { chinese: '来自', pinyin: 'láizì', vietnamese: 'đến từ', english: 'to come from' },
                        { chinese: '编', pinyin: 'biān', vietnamese: 'biên soạn, dệt', english: 'to compile, to weave' },
                        { chinese: '偶尔', pinyin: 'ǒu\'ěr', vietnamese: 'thỉnh thoảng', english: 'occasionally' },
                        { chinese: '吃惊', pinyin: 'chījīng', vietnamese: 'kinh ngạc', english: 'to be surprised' },
                        { chinese: '基础', pinyin: 'jīchǔ', vietnamese: 'cơ sở, nền tảng', english: 'foundation, basis' },
                        { chinese: '表演', pinyin: 'biǎoyǎn', vietnamese: 'biểu diễn', english: 'performance, to perform' },
                        { chinese: '正常', pinyin: 'zhèngcháng', vietnamese: 'bình thường', english: 'normal, regular' },
                        { chinese: '申请', pinyin: 'shēnqǐng', vietnamese: 'đăng ký, xin', english: 'to apply for' },
                        { chinese: '有趣', pinyin: 'yǒuqù', vietnamese: 'thú vị', english: 'interesting' },
                        { chinese: '开心', pinyin: 'kāixīn', vietnamese: 'vui vẻ, vui lòng', english: 'happy, joyful' },
                        { chinese: '由', pinyin: 'yóu', vietnamese: 'do, bởi', english: 'by, from' },
                        { chinese: '讨论', pinyin: 'tǎolùn', vietnamese: 'thảo luận', english: 'to discuss' },
                    ],
                    grammar: [
                        { title: { en: "Comparison of '大概' and '也许'", vi: "So sánh 'Đại khái' và 'Có lẽ'", zh: "比较“大概”和“也许”" }, explanation: { en: ["'大概' indicates a high probability or a rough estimate. '也许' indicates possibility or uncertainty."], vi: ["'Đại khái' chỉ khả năng cao hoặc ước tính sơ bộ. 'Có lẽ' chỉ khả năng hoặc sự không chắc chắn."], zh: ["“大概”表示可能性大或粗略估计。“也许”表示可能性或不确定性。"] }},
                        { title: { en: "Adverb '偶尔' (ǒu'ěr)", vi: "Phó từ Ngẫu nhiên", zh: "副词“偶尔”" }, explanation: { en: ["Means 'occasionally' or 'once in a while'. Used to describe infrequent occurrences."], vi: ["Có nghĩa là 'thỉnh thoảng' hoặc 'đôi khi'. Dùng để miêu tả những sự việc không thường xuyên xảy ra."], zh: ["意思是“偶尔”或“有时”。用于描述不经常发生的事情。"] }},
                        { title: { en: "Preposition '由' (yóu)", vi: "Giới từ Do", zh: "介词“由”" }, explanation: { en: ["Means 'by' or 'from'. Used to indicate the person or entity responsible for something, or the source."], vi: ["Có nghĩa là 'do' hoặc 'bởi'. Dùng để chỉ người hoặc thực thể chịu trách nhiệm cho điều gì đó, hoặc nguồn gốc."], zh: ["意思是“由”或“从”。用于表示某事的负责人或来源。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Answer questions from page 43.", "Homework: Review old material."], vi: ["Trả lời câu hỏi trang 43.", "Dặn dò học bài cũ."], zh: ["回答第43页的问题。", "作业：复习旧知识。"] } },
                    ]
                },
                {
                    id: 4902,
                    title: { en: "Verb '进行' and Preposition '随着'", vi: "Động từ '进行' và Giới từ '随着'", zh: "动词“进行”和介词“随着”" },
                    aims: {
                        en: ["Use the verb '进行'.", "Use the preposition '随着'.", "Memorize vocabulary."],
                        vi: ["Học sinh biết sử dụng động từ Tiến hành.", "Biết cách sử dụng giới từ Theo.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用动词“进行”。", "学会使用介词“随着”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '大约', pinyin: 'dàyuē', vietnamese: 'khoảng chừng', english: 'approximately' },
                        { chinese: '餐厅', pinyin: 'cāntīng', vietnamese: 'nhà hàng', english: 'restaurant' },
                        { chinese: '纸袋', pinyin: 'zhǐdài', vietnamese: 'túi giấy', english: 'paper bag' },
                        { chinese: '袋子', pinyin: 'dàizi', vietnamese: 'túi', english: 'bag' },
                        { chinese: '互联网', pinyin: 'hùliánwǎng', vietnamese: 'internet', english: 'internet' },
                        { chinese: '进行', pinyin: 'jìnxíng', vietnamese: 'tiến hành', english: 'to carry out, to conduct' },
                        { chinese: '错误', pinyin: 'cuòwù', vietnamese: 'sai lầm', english: 'error, mistake' },
                        { chinese: '随着', pinyin: 'suízhe', vietnamese: 'cùng với, theo', english: 'along with, as' },
                        { chinese: '十分', pinyin: 'shífēn', vietnamese: 'rất, vô cùng', english: 'very, extremely' },
                        { chinese: '普遍', pinyin: 'pǔbiàn', vietnamese: 'phổ biến', english: 'widespread, common' },
                        { chinese: '部分', pinyin: 'bùfen', vietnamese: 'bộ phận, phần', english: 'part, section' },
                        { chinese: '苦', pinyin: 'kǔ', vietnamese: 'đắng, khổ', english: 'bitter, hard' },
                        { chinese: '省', pinyin: 'shěng', vietnamese: 'tỉnh, tiết kiệm', english: 'province, to save' },
                        { chinese: '稍微', pinyin: 'shāowēi', vietnamese: 'hơi, một chút', english: 'a little bit, slightly' },
                    ],
                    grammar: [
                        { title: { en: "Verb '进行' (jìnxíng)", vi: "Động từ Tiến hành", zh: "动词“进行”" }, explanation: { en: ["Means 'to carry out', 'to conduct', or 'to proceed'. Often used with abstract nouns to form verb phrases."], vi: ["Có nghĩa là 'tiến hành', 'thực hiện' hoặc 'tiếp tục'. Thường dùng với danh từ trừu tượng để tạo thành cụm động từ."], zh: ["意思是“进行”、“开展”或“着手”。常与抽象名词构成动词短语。"] }},
                        { title: { en: "Preposition '随着' (suízhe)", vi: "Giới từ Theo", zh: "介词“随着”" }, explanation: { en: ["Means 'along with' or 'as'. Used to indicate that one action or situation changes or develops in response to another."], vi: ["Có nghĩa là 'cùng với' hoặc 'theo'. Dùng để chỉ rằng một hành động hoặc tình huống thay đổi hoặc phát triển theo một hành động hoặc tình huống khác."], zh: ["意思是“随着”或“伴随”。用于表示一个动作或情况随着另一个动作或情况而变化或发展。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Do and correct exercises from page 45, 46.", "Homework: Write a short paragraph about your favorite actor."], vi: ["Làm và sửa bài tập trang 45, 46.", "BTVN: Viết một đoạn văn ngắn về chủ đề 'diễn viên yêu thích của bạn'."], zh: ["完成并订正45, 46页的练习。", "作业：写一篇关于你最喜欢的演员的短文。"] } },
                    ]
                }
            ]
        },
        {
            id: 50,
            title: { en: "Unit 14: Protect Mother Earth", vi: "Bài 14: Bảo vệ Mẹ Trái Đất", zh: "第十四单元: 保护地球母亲" },
            lessons: [
                {
                    id: 5001,
                    title: { en: "Verb '够' and Conjunction '既然'", vi: "Động từ '够' và Liên từ '既然'", zh: "动词“够”和连词“既然”" },
                    aims: {
                        en: ["Use the verb '够'.", "Use the preposition '以'.", "Use the conjunction '既然'.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách sử dụng động từ Đủ.", "Sử dụng được giới từ Để.", "Biết cách dùng liên từ Đã vậy thì.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用动词“够”。", "会用介词“以”。", "学会使用连词“既然”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '出差', pinyin: 'chūchāi', vietnamese: 'đi công tác', english: 'to be on a business trip' },
                        { chinese: '毛巾', pinyin: 'máojīn', vietnamese: 'khăn tắm', english: 'towel' },
                        { chinese: '牙膏', pinyin: 'yágāo', vietnamese: 'kem đánh răng', english: 'toothpaste' },
                        { chinese: '重', pinyin: 'zhòng', vietnamese: 'nặng', english: 'heavy' },
                        { chinese: '行', pinyin: 'xíng', vietnamese: 'được, ổn', english: 'okay, to be alright' },
                        { chinese: '省', pinyin: 'shěng', vietnamese: 'tiết kiệm', english: 'to save, to economize' },
                        { chinese: '污染', pinyin: 'wūrǎn', vietnamese: 'ô nhiễm', english: 'pollution' },
                        { chinese: '卫生间', pinyin: 'wèishēngjiān', vietnamese: 'nhà vệ sinh', english: 'bathroom, restroom' },
                        { chinese: '脏', pinyin: 'zāng', vietnamese: 'bẩn', english: 'dirty' },
                        { chinese: '抱歉', pinyin: 'bàoqiàn', vietnamese: 'xin lỗi', english: 'to be sorry, to regret' },
                        { chinese: '空', pinyin: 'kōng', vietnamese: 'trống, rỗng', english: 'empty' },
                        { chinese: '盒子', pinyin: 'hézi', vietnamese: 'hộp', english: 'box' },
                        { chinese: '扔', pinyin: 'rēng', vietnamese: 'ném', english: 'to throw' },
                        { chinese: '以', pinyin: 'yǐ', vietnamese: 'để, bằng', english: 'in order to, by means of' },
                        { chinese: '速度', pinyin: 'sùdù', vietnamese: 'tốc độ', english: 'speed' },
                        { chinese: '地球', pinyin: 'dìqiú', vietnamese: 'trái đất', english: 'Earth' },
                        { chinese: '停', pinyin: 'tíng', vietnamese: 'dừng', english: 'to stop' },
                        { chinese: '得意', pinyin: 'déyì', vietnamese: 'đắc ý, tự mãn', english: 'proud of oneself, pleased with oneself' },
                        { chinese: '目的', pinyin: 'mùdì', vietnamese: 'mục đích', english: 'purpose, aim' },
                        { chinese: '暖', pinyin: 'nuǎn', vietnamese: 'ấm áp', english: 'warm' },
                    ],
                    grammar: [
                        { title: { en: "Verb '够' (gòu)", vi: "Động từ Đủ", zh: "动词“够”" }, explanation: { en: ["Means 'enough' or 'sufficient'. Can be used as a verb or an adverb."], vi: ["Có nghĩa là 'đủ' hoặc 'đầy đủ'. Có thể dùng làm động từ hoặc phó từ."], zh: ["意思是“足够”或“充足”。可用作动词或副词。"] }},
                        { title: { en: "Preposition '以' (yǐ)", vi: "Giới từ Để", zh: "介词“以”" }, explanation: { en: ["Means 'in order to', 'so as to', or 'by means of'. Used to indicate purpose or method."], vi: ["Có nghĩa là 'để', 'nhằm mục đích' hoặc 'bằng cách'. Dùng để chỉ mục đích hoặc phương pháp."], zh: ["意思是“以便”、“为了”或“通过”。用于表示目的或方法。"] }},
                        { title: { en: "Conjunction '既然' (jìrán)", vi: "Liên từ Đã vậy thì", zh: "连词“既然”" }, explanation: { en: ["Means 'since' or 'as'. Used to introduce a premise that is already known or accepted, followed by a conclusion or suggestion."], vi: ["Có nghĩa là 'đã vậy thì' hoặc 'vì đã'. Dùng để giới thiệu một tiền đề đã biết hoặc được chấp nhận, sau đó là một kết luận hoặc gợi ý."], zh: ["意思是“既然”或“既然如此”。用于引出已知或已接受的前提，然后是结论或建议。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Answer questions from page 55.", "Homework: Review old material."], vi: ["Trả lời câu hỏi trang 55.", "Dặn dò học bài cũ."], zh: ["回答第55页的问题。", "作业：复习旧知识。"] } },
                    ]
                },
                {
                    id: 5002,
                    title: { en: "Conjunction '于是' and Particle '什么的'", vi: "Liên từ '于是' và Trợ từ '什么的'", zh: "连词“于是”和助词“什么的”" },
                    aims: {
                        en: ["Use the conjunction '于是'.", "Differentiate '于是' and '因此'.", "Use the particle '什么的' in communication.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách sử dụng liên từ Thế là.", "Phân biệt được Thế là và Do đó.", "Sử dụng được trợ từ Gì đó khi giao tiếp.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用连词“于是”。", "区分“于是”和“因此”。", "会用助词“什么的”进行交际。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '塑料袋', pinyin: 'sùliàodài', vietnamese: 'túi ni lông', english: 'plastic bag' },
                        { chinese: '于是', pinyin: 'yúshì', vietnamese: 'thế là, do đó', english: 'so, thereupon' },
                        { chinese: '鼓励', pinyin: 'gǔlì', vietnamese: 'khuyến khích', english: 'to encourage' },
                        { chinese: '拒绝', pinyin: 'jùjué', vietnamese: 'từ chối', english: 'to refuse' },
                        { chinese: '减少', pinyin: 'jiǎnshǎo', vietnamese: 'giảm bớt', english: 'to reduce' },
                        { chinese: '数量', pinyin: 'shùliàng', vietnamese: 'số lượng', english: 'quantity' },
                        { chinese: '温度', pinyin: 'wēndù', vietnamese: 'nhiệt độ', english: 'temperature' },
                        { chinese: '乘坐', pinyin: 'chéngzuò', vietnamese: 'đi (tàu, xe)', english: 'to ride (in a vehicle)' },
                        { chinese: '丢', pinyin: 'diū', vietnamese: 'vứt, mất', english: 'to throw, to lose' },
                        { chinese: '垃圾桶', pinyin: 'lājītǒng', vietnamese: 'thùng rác', english: 'trash can' },
                        { chinese: '美丽', pinyin: 'měilì', vietnamese: 'xinh đẹp', english: 'beautiful' },
                    ],
                    grammar: [
                        { title: { en: "Conjunction '于是' (yúshì)", vi: "Liên từ 于是", zh: "连词“于是”" }, explanation: { en: ["Means 'so' or 'thereupon'. Used to indicate a sequence of events or a consequence."], vi: ["Có nghĩa là 'thế là' hoặc 'do đó'. Dùng để chỉ một chuỗi sự kiện hoặc một hậu quả."], zh: ["意思是“于是”或“因此”。用于表示事件的顺序或结果。"] }},
                        { title: { en: "Comparison of '于是' and '因此'", vi: "So sánh 'Thế là' và 'Do đó'", zh: "比较“于是”和“因此”" }, explanation: { en: ["'于是' emphasizes the immediate consequence or sequence of events. '因此' emphasizes the logical cause-and-effect relationship."], vi: ["'Thế là' nhấn mạnh hậu quả tức thời hoặc chuỗi sự kiện. 'Do đó' nhấn mạnh mối quan hệ nhân quả logic."], zh: ["“于是”强调事件的即时结果或顺序。“因此”强调逻辑上的因果关系。"] }},
                        { title: { en: "Particle '什么的' (shénmede)", vi: "Trợ từ Gì đó", zh: "助词“什么的”" }, explanation: { en: ["Means 'and so on' or 'etc.'. Used to indicate that there are other similar items not explicitly listed."], vi: ["Có nghĩa là 'vân vân' hoặc 'các thứ'. Dùng để chỉ rằng còn có những mục tương tự khác không được liệt kê rõ ràng."], zh: ["意思是“等等”或“诸如此类”。用于表示还有其他类似的项目未明确列出。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check old material."], vi: ["Kiểm tra bài cũ."], zh: ["复习旧知识。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Do and correct exercises from page 60, 61.", "Homework: Write a paragraph about what methods you have to protect the environment."], vi: ["Làm và sửa bài tập trang 60, 61.", "BTVN: Viết một đoạn văn về chủ đề 'để bảo vệ môi trường bạn có biện pháp gì?'"], zh: ["完成并订正60, 61页的练习。", "作业：写一篇关于你有什么保护环境的方法的短文。"] } },
                    ]
                }
            ]
        },
        {
            id: 51,
            title: { en: "Unit 15: The art of educating children", vi: "Bài 15: Nghệ thuật giáo dục con cái", zh: "第十五单元: 教育孩子的艺术" },
            lessons: [
                {
                    id: 5101,
                    title: { en: "Verbs '想起来', '弄' and Adverb '千万'", vi: "Động từ '想起来', '弄' và Phó từ '千万'", zh: "动词“想起来”、“弄”和副词“千万”" },
                    aims: {
                        en: ["Use the verbs '想起来', '弄'.", "Differentiate '千万' and '一定'.", "Memorize vocabulary."],
                        vi: ["Học sinh sử dụng được động từ Nghĩ ra, Làm.", "Phân biệt được Nhất định và Chắc chắn.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用动词“想起来”、“弄”。", "区分“千万”和“一定”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '弹钢琴', pinyin: 'tán gāngqín', vietnamese: 'chơi piano', english: 'to play the piano' },
                        { chinese: '棒', pinyin: 'bàng', vietnamese: 'tuyệt vời', english: 'excellent, great' },
                        { chinese: '孙子', pinyin: 'sūnzi', vietnamese: 'cháu trai', english: 'grandson' },
                        { chinese: '寒假', pinyin: 'hánjià', vietnamese: 'nghỉ đông', english: 'winter vacation' },
                        { chinese: '父亲', pinyin: 'fùqīn', vietnamese: 'cha', english: 'father' },
                        { chinese: '闹钟', pinyin: 'nàozhōng', vietnamese: 'đồng hồ báo thức', english: 'alarm clock' },
                        { chinese: '响', pinyin: 'xiǎng', vietnamese: 'vang lên', english: 'to ring, to sound' },
                        { chinese: '醒', pinyin: 'xǐng', vietnamese: 'tỉnh dậy', english: 'to wake up' },
                        { chinese: '赶', pinyin: 'gǎn', vietnamese: 'vội vàng, đuổi kịp', english: 'to rush, to catch up' },
                        { chinese: '厕所', pinyin: 'cèsuǒ', vietnamese: 'nhà vệ sinh', english: 'toilet, restroom' },
                        { chinese: '批评', pinyin: 'pīpíng', vietnamese: 'phê bình', english: 'to criticize' },
                        { chinese: '弄', pinyin: 'nòng', vietnamese: 'làm, gây ra', english: 'to do, to make, to cause' },
                        { chinese: '管理', pinyin: 'guǎnlǐ', vietnamese: 'quản lý', english: 'to manage, management' },
                        { chinese: '打针', pinyin: 'dǎzhēn', vietnamese: 'tiêm', english: 'to give an injection' },
                        { chinese: '护士', pinyin: 'hùshi', vietnamese: 'y tá', english: 'nurse' },
                        { chinese: '表扬', pinyin: 'biǎoyáng', vietnamese: 'khen ngợi', english: 'to praise' },
                        { chinese: '千万', pinyin: 'qiānwàn', vietnamese: 'nhất định, tuyệt đối', english: 'must, be sure to' },
                        { chinese: '怀疑', pinyin: 'huáiyí', vietnamese: 'nghi ngờ', english: 'to doubt, to suspect' },
                    ],
                    grammar: [
                        { title: { en: "Verb '想起来' (xiǎngqǐlái)", vi: "Động từ Nghĩ ra", zh: "动词“想起来”" }, explanation: { en: ["Means 'to recall', 'to remember', or 'to think of'. Indicates something coming to mind."], vi: ["Có nghĩa là 'nghĩ ra', 'nhớ ra' hoặc 'nhớ lại'. Chỉ việc gì đó chợt hiện ra trong đầu."], zh: ["意思是“想起来”、“记起”或“想起”。表示某事浮现在脑海中。"] }},
                        { title: { en: "Verb '弄' (nòng)", vi: "Động từ Làm", zh: "动词“弄”" }, explanation: { en: ["A versatile verb meaning 'to do', 'to make', 'to handle', or 'to cause'. Its specific meaning depends on the context."], vi: ["Một động từ đa năng có nghĩa là 'làm', 'tạo ra', 'xử lý' hoặc 'gây ra'. Ý nghĩa cụ thể của nó phụ thuộc vào ngữ cảnh."], zh: ["一个多功能动词，意思是“做”、“弄”、“处理”或“引起”。其具体含义取决于上下文。"] }},
                        { title: { en: "Comparison of '千万' and '一定'", vi: "So sánh 'Nhất định' và 'Chắc chắn'", zh: "比较“千万”和“一定”" }, explanation: { en: ["'千万' means 'must' or 'be sure to' and is used for strong advice or warning. '一定' means 'certainly' or 'definitely' and expresses certainty or determination."], vi: ["'Nhất định' có nghĩa là 'phải' hoặc 'nhất định phải' và dùng để khuyên bảo hoặc cảnh báo mạnh mẽ. 'Chắc chắn' có nghĩa là 'chắc chắn' hoặc 'nhất định' và diễn tả sự chắc chắn hoặc quyết tâm."], zh: ["“千万”表示“务必”或“一定要”，用于强烈的建议或警告。“一定”表示“肯定”或“必定”，表达确定性或决心。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Answer questions from page 72.", "Homework: Review old material."], vi: ["Trả lời câu hỏi trang 72.", "Dặn dò bài cũ."], zh: ["回答第72页的问题。", "作业：复习旧知识。"] } },
                    ]
                },
                {
                    id: 5102,
                    title: { en: "Verb '来' and Noun '左右'", vi: "Động từ '来' và Danh từ '左右'", zh: "动词“来”和名词“左右”" },
                    aims: {
                        en: ["Use the verb '来'.", "Use '左右' to express.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách dùng động từ Đến.", "Sử dụng được từ Khoảng để diễn đạt.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用动词“来”。", "会用“左右”进行表达。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '故意', pinyin: 'gùyì', vietnamese: 'cố ý', english: 'intentionally, deliberately' },
                        { chinese: '敲', pinyin: 'qiāo', vietnamese: 'gõ', english: 'to knock, to tap' },
                        { chinese: '整理', pinyin: 'zhěnglǐ', vietnamese: 'sắp xếp, chỉnh lý', english: 'to arrange, to tidy up' },
                        { chinese: '合适', pinyin: 'héshì', vietnamese: 'phù hợp', english: 'suitable, appropriate' },
                        { chinese: '骗', pinyin: 'piàn', vietnamese: 'lừa dối', english: 'to cheat, to deceive' },
                        { chinese: '儿童', pinyin: 'értóng', vietnamese: 'trẻ em', english: 'children' },
                        { chinese: '假', pinyin: 'jiǎ', vietnamese: 'giả, nghỉ', english: 'fake, holiday' },
                        { chinese: '左右', pinyin: 'zuǒyòu', vietnamese: 'khoảng, xấp xỉ', english: 'around, approximately' },
                        { chinese: '懒', pinyin: 'lǎn', vietnamese: 'lười', english: 'lazy' },
                        { chinese: '笨', pinyin: 'bèn', vietnamese: 'ngu ngốc', english: 'stupid, foolish' },
                        { chinese: '粗心', pinyin: 'cūxīn', vietnamese: 'cẩu thả, bất cẩn', english: 'careless' },
                        { chinese: '骄傲', pinyin: 'jiāoào', vietnamese: 'kiêu ngạo', english: 'proud, arrogant' },
                        { chinese: '害羞', pinyin: 'hàixiū', vietnamese: 'ngại ngùng, xấu hổ', english: 'shy' },
                    ],
                    grammar: [
                        { title: { en: "Verb '来' (lái)", vi: "Động từ Đến", zh: "动词“来”" }, explanation: { en: ["Can indicate direction 'come' or be used as a verbal complement to indicate purpose or result."], vi: ["Có thể chỉ hướng 'đến' hoặc được dùng làm bổ ngữ động từ để chỉ mục đích hoặc kết quả."], zh: ["可以表示方向“来”或用作动词补语，表示目的或结果。"] }},
                        { title: { en: "Noun '左右' (zuǒyòu)", vi: "Danh từ Khoảng", zh: "名词“左右”" }, explanation: { en: ["Means 'around' or 'approximately'. Used after a number or quantity to indicate an estimation."], vi: ["Có nghĩa là 'khoảng' hoặc 'xấp xỉ'. Dùng sau một số hoặc số lượng để chỉ sự ước tính."], zh: ["意思是“左右”或“大约”。用于数字或数量之后，表示估计。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check old material."], vi: ["Kiểm tra bài cũ."], zh: ["复习旧知识。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Do and correct exercises from page 75, 76.", "Homework: Write a paragraph about how you would educate your children if you had them."], vi: ["Làm và sửa bài tập trang 75, 76.", "BTVN: viết 1 đoạn văn với chủ đề 'nếu bạn có con, bạn sẽ giáo dục chúng như thế nào?'"], zh: ["完成并订正75, 76页的练习。", "作业：写一篇关于如果你有孩子会如何教育他们的短文。"] } },
                    ]
                }
            ]
        },
        {
            id: 52,
            title: { en: "Unit 16: Life can be more beautiful", vi: "Bài 16: Cuộc sống có thể tươi đẹp hơn", zh: "第十六单元: 生活可以更美好" },
            lessons: [
                {
                    id: 5201,
                    title: { en: "Adverb '可' and Verb '到底'", vi: "Phó từ '可' và Động từ '到底'", zh: "副词“可”和动词“到底”" },
                    aims: {
                        en: ["Use the adverb '可'.", "Use the verb '到底'.", "Differentiate '恐怕' and '怕'.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách sử dụng phó từ Có thể.", "Dùng được động từ Rốt cuộc.", "Phân biệt được E rằng và Sợ.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用副词“可”。", "会用动词“到底”。", "区分“恐怕”和“怕”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '博士', pinyin: 'bóshì', vietnamese: 'tiến sĩ', english: 'doctor (academic degree)' },
                        { chinese: '签证', pinyin: 'qiānzhèng', vietnamese: 'thị thực, visa', english: 'visa' },
                        { chinese: '报名', pinyin: 'bàomíng', vietnamese: 'đăng ký', english: 'to sign up, to register' },
                        { chinese: '表格', pinyin: 'biǎogé', vietnamese: 'biểu mẫu', english: 'form, table' },
                        { chinese: '传真', pinyin: 'chuánzhēn', vietnamese: 'fax', english: 'fax' },
                        { chinese: '号码', pinyin: 'hàomǎ', vietnamese: 'số', english: 'number' },
                        { chinese: '参观', pinyin: 'cānguān', vietnamese: 'tham quan', english: 'to visit (a place)' },
                        { chinese: '激动', pinyin: 'jīdòng', vietnamese: 'kích động, xúc động', english: 'excited, agitated' },
                        { chinese: '小伙子', pinyin: 'xiǎohuǒzi', vietnamese: 'chàng trai trẻ', english: 'young man' },
                        { chinese: '记者', pinyin: 'jìzhě', vietnamese: 'phóng viên', english: 'journalist, reporter' },
                        { chinese: '代表', pinyin: 'dàibiǎo', vietnamese: 'đại diện', english: 'to represent, representative' },
                        { chinese: '恐怕', pinyin: 'kǒngpà', vietnamese: 'e rằng, sợ rằng', english: 'I\'m afraid that, perhaps' },
                        { chinese: '失望', pinyin: 'shīwàng', vietnamese: 'thất vọng', english: 'disappointed' },
                        { chinese: '郊区', pinyin: 'jiāoqū', vietnamese: 'ngoại ô', english: 'suburb, outskirts' },
                        { chinese: '到底', pinyin: 'dàodǐ', vietnamese: 'rốt cuộc, cuối cùng', english: 'after all, in the end' },
                        { chinese: '呀', pinyin: 'ya', vietnamese: 'a (trợ từ)', english: 'particle (exclamation)' },
                        { chinese: '导游', pinyin: 'dǎoyóu', vietnamese: 'hướng dẫn viên du lịch', english: 'tour guide' },
                        { chinese: '礼貌', pinyin: 'lǐmào', vietnamese: 'lịch sự', english: 'polite' },
                        { chinese: '原谅', pinyin: 'yuánliàng', vietnamese: 'tha thứ', english: 'to forgive' },
                    ],
                    grammar: [
                        { title: { en: "Adverb '可' (kě)", vi: "Phó từ Có thể", zh: "副词“可”" }, explanation: { en: ["Used to emphasize a verb or adjective, meaning 'indeed' or 'really'."], vi: ["Dùng để nhấn mạnh động từ hoặc tính từ, có nghĩa là 'thật sự' hoặc 'quả thực'."], zh: ["用于强调动词或形容词，意思是“确实”或“真的”。"] }},
                        { title: { en: "Verb '到底' (dàodǐ)", vi: "Động từ Rốt cuộc", zh: "动词“到底”" }, explanation: { en: ["Means 'after all', 'in the end', or 'what on earth'. Used in questions to get to the bottom of something."], vi: ["Có nghĩa là 'rốt cuộc', 'cuối cùng' hoặc 'rốt cuộc là gì'. Dùng trong câu hỏi để tìm hiểu tận cùng sự việc."], zh: ["意思是“到底”、“究竟”或“究竟是”。用于疑问句，追根究底。"] }},
                        { title: { en: "Comparison of '恐怕' and '怕'", vi: "So sánh 'E rằng' và 'Sợ'", zh: "比较“恐怕”和“怕”" }, explanation: { en: ["'恐怕' means 'I'm afraid that' or 'perhaps', indicating a polite guess or worry. '怕' means 'to fear' or 'to be afraid of'."], vi: ["'E rằng' có nghĩa là 'e rằng' hoặc 'có lẽ', chỉ một sự đoán hoặc lo lắng lịch sự. 'Sợ' có nghĩa là 'sợ hãi' hoặc 'ngại'."], zh: ["“恐怕”表示“恐怕”或“也许”，表示礼貌的猜测或担忧。“怕”表示“害怕”或“担心”。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Answer questions from page 87.", "Homework: Review old material."], vi: ["Trả lời câu hỏi trang 87.", "Dặn dò học bài cũ."], zh: ["回答第87页的问题。", "作业：复习旧知识。"] } },
                    ]
                },
                {
                    id: 5202,
                    title: { en: "Structure '拿...来说' and Modal Verb '敢'", vi: "Cấu trúc '拿...来说' và Động từ năng nguyện '敢'", zh: "结构“拿...来说”和情态动词“敢”" },
                    aims: {
                        en: ["Use the structure '拿...来说'.", "Use the modal verb '敢'.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách dùng cấu trúc Lấy... mà nói.", "Sử dụng được động từ năng nguyện Dám.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用“拿...来说”结构。", "会用情态动词“敢”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '挂', pinyin: 'guà', vietnamese: 'treo, cúp (điện thoại)', english: 'to hang, to hang up (phone)' },
                        { chinese: '同情', pinyin: 'tóngqíng', vietnamese: 'thông cảm', english: 'to sympathize' },
                        { chinese: '推', pinyin: 'tuī', vietnamese: 'đẩy', english: 'to push' },
                        { chinese: '预习', pinyin: 'yùxí', vietnamese: 'chuẩn bị bài trước', english: 'to preview (a lesson)' },
                        { chinese: '重点', pinyin: 'zhòngdiǎn', vietnamese: 'trọng điểm', english: 'key point, emphasis' },
                        { chinese: '马虎', pinyin: 'mǎhu', vietnamese: 'cẩu thả, lơ là', english: 'careless, sloppy' },
                        { chinese: '自信', pinyin: 'zìxìn', vietnamese: 'tự tin', english: 'self-confident' },
                        { chinese: '冷静', pinyin: 'lěngjìng', vietnamese: 'bình tĩnh', english: 'calm, cool-headed' },
                        { chinese: '输', pinyin: 'shū', vietnamese: 'thua', english: 'to lose' },
                        { chinese: '重视', pinyin: 'zhòngshì', vietnamese: 'coi trọng', english: 'to attach importance to' },
                        { chinese: '敢', pinyin: 'gǎn', vietnamese: 'dám', english: 'to dare' },
                        { chinese: '尊重', pinyin: 'zūnzhòng', vietnamese: 'tôn trọng', english: 'to respect' },
                    ],
                    grammar: [
                        { title: { en: "Structure: 拿......来说", vi: "Cấu trúc: Lấy... mà nói", zh: "结构：拿......来说" }, explanation: { en: ["Means 'take... for example' or 'speaking of...'. Used to introduce an example or topic for discussion."], vi: ["Có nghĩa là 'lấy... mà nói' hoặc 'nói về...'. Dùng để giới thiệu một ví dụ hoặc chủ đề để thảo luận."], zh: ["意思是“拿...来说”或“说到...”。用于引出例子或讨论的话题。"] }},
                        { title: { en: "Modal Verb '敢' (gǎn)", vi: "Động từ năng nguyện Dám", zh: "情态动词“敢”" }, explanation: { en: ["Means 'to dare' or 'to have the courage to'. Used to express whether one has the courage or confidence to do something."], vi: ["Có nghĩa là 'dám' hoặc 'có dũng khí'. Dùng để diễn tả liệu một người có dũng khí hoặc tự tin làm điều gì đó hay không."], zh: ["意思是“敢”或“有勇气”。用于表达是否有勇气或信心做某事。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Do exercises from page 90, 91.", "Homework: Review old material."], vi: ["Làm bài tập trang 90, 91.", "Dặn dò học bài cũ."], zh: ["完成90, 91页的练习。", "作业：复习旧知识。"] } },
                    ]
                }
            ]
        },
        {
            id: 53,
            title: { en: "Unit 17: Man and Nature", vi: "Bài 17: Con người và tự nhiên", zh: "第十七单元: 人与自然" },
            lessons: [
                {
                    id: 5301,
                    title: { en: "Verbs '倒', '干' and Measure Word '趟'", vi: "Động từ '倒', '干' và Lượng từ '趟'", zh: "动词“倒”、“干”和量词“趟”" },
                    aims: {
                        en: ["Use the verbs '倒', '干'.", "Use the measure word '趟'.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách dùng động từ Đổ, Khô.", "Sử dụng được lượng từ Chuyến.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用动词“倒”、“干”。", "会用量词“趟”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '凉快', pinyin: 'liángkuai', vietnamese: 'mát mẻ', english: 'cool (weather)' },
                        { chinese: '热闹', pinyin: 'rènao', vietnamese: 'náo nhiệt', english: 'lively, bustling' },
                        { chinese: '云', pinyin: 'yún', vietnamese: 'mây', english: 'cloud' },
                        { chinese: '广播', pinyin: 'guǎngbō', vietnamese: 'phát thanh, truyền thanh', english: 'broadcast' },
                        { chinese: '照', pinyin: 'zhào', vietnamese: 'chiếu, chụp', english: 'to shine, to photograph' },
                        { chinese: '倒', pinyin: 'dào', vietnamese: 'đổ, ngã', english: 'to pour, to fall' },
                        { chinese: '毛', pinyin: 'máo', vietnamese: 'lông, tóc', english: 'hair, feather' },
                        { chinese: '抱', pinyin: 'bào', vietnamese: 'ôm', english: 'to hug, to embrace' },
                        { chinese: '干', pinyin: 'gān', vietnamese: 'khô', english: 'dry' },
                        { chinese: '严格', pinyin: 'yángé', vietnamese: 'nghiêm khắc', english: 'strict' },
                        { chinese: '难受', pinyin: 'nánshòu', vietnamese: 'khó chịu', english: 'uncomfortable, feel bad' },
                        { chinese: '趟', pinyin: 'tàng', vietnamese: 'chuyến, lần', english: 'measure word for trips, times' },
                        { chinese: '放暑假', pinyin: 'fàng shǔjià', vietnamese: 'nghỉ hè', english: 'to have summer vacation' },
                        { chinese: '老虎', pinyin: 'lǎohǔ', vietnamese: 'hổ', english: 'tiger' },
                        { chinese: '入口', pinyin: 'rùkǒu', vietnamese: 'lối vào', english: 'entrance' },
                        { chinese: '排队', pinyin: 'páiduì', vietnamese: 'xếp hàng', english: 'to queue up' },
                        { chinese: '活泼', pinyin: 'huópo', vietnamese: 'hoạt bát, sống động', english: 'lively, vivacious' },
                    ],
                    grammar: [
                        { title: { en: "Verb '倒' (dào)", vi: "Động từ Đổ", zh: "动词“倒”" }, explanation: { en: ["Means 'to pour', 'to fall', or 'to invert'. Its meaning varies with context."], vi: ["Có nghĩa là 'đổ', 'ngã' hoặc 'đảo ngược'. Ý nghĩa của nó thay đổi theo ngữ cảnh."], zh: ["意思是“倒”、“跌倒”或“颠倒”。其含义随语境而变化。"] }},
                        { title: { en: "Verb '干' (gān)", vi: "Động từ Khô", zh: "动词“干”" }, explanation: { en: ["Means 'dry' or 'to dry'. Can also mean 'to do' or 'to work' in some contexts."], vi: ["Có nghĩa là 'khô' hoặc 'làm khô'. Cũng có thể có nghĩa là 'làm' hoặc 'làm việc' trong một số ngữ cảnh."], zh: ["意思是“干”或“弄干”。在某些语境中也可以表示“做”或“工作”。"] }},
                        { title: { en: "Measure Word '趟' (tàng)", vi: "Lượng từ Chuyến", zh: "量词“趟”" }, explanation: { en: ["Used for trips or rounds, meaning 'trip' or 'time'."], vi: ["Dùng cho các chuyến đi hoặc vòng, có nghĩa là 'chuyến' hoặc 'lần'."], zh: ["用于表示行程或次数，意思是“趟”或“次”。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check old material."], vi: ["Kiểm tra bài cũ."], zh: ["复习旧知识。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Answer questions from page 100.", "Homework: Review old material."], vi: ["Trả lời câu hỏi trang 100.", "Dặn dò học bài cũ."], zh: ["回答第100页的问题。", "作业：复习旧知识。"] } },
                    ]
                },
                {
                    id: 5302,
                    title: { en: "Structure '为了...而...' and Adverb '仍然'", vi: "Cấu trúc '为了... mà...' và Phó từ 'Vẫn'", zh: "结构“为了...而...”和副词“仍然”" },
                    aims: {
                        en: ["Use the structure '为了...而...'.", "Use the adverb '仍然'.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách sử dụng cấu trúc Vì... mà...", "Dùng được phó từ Vẫn.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用“为了...而...”结构。", "会用副词“仍然”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '社会', pinyin: 'shèhuì', vietnamese: 'xã hội', english: 'society' },
                        { chinese: '竞争', pinyin: 'jìngzhēng', vietnamese: 'cạnh tranh', english: 'competition, to compete' },
                        { chinese: '森林', pinyin: 'sēnlín', vietnamese: 'rừng', english: 'forest' },
                        { chinese: '剩', pinyin: 'shèng', vietnamese: 'còn lại', english: 'to be left over, to remain' },
                        { chinese: '暖和', pinyin: 'nuǎnhuo', vietnamese: 'ấm áp', english: 'warm' },
                        { chinese: '海洋', pinyin: 'hǎiyáng', vietnamese: 'đại dương', english: 'ocean' },
                        { chinese: '低', pinyin: 'dī', vietnamese: 'thấp', english: 'low' },
                        { chinese: '美人鱼', pinyin: 'měirényú', vietnamese: 'nàng tiên cá', english: 'mermaid' },
                        { chinese: '公里', pinyin: 'gōnglǐ', vietnamese: 'kilômét', english: 'kilometer' },
                        { chinese: '仍然', pinyin: 'réngrán', vietnamese: 'vẫn, vẫn còn', english: 'still, yet' },
                        { chinese: '排列', pinyin: 'páiliè', vietnamese: 'sắp xếp, xếp hàng', english: 'to arrange, to line up' },
                        { chinese: '梦', pinyin: 'mèng', vietnamese: 'giấc mơ', english: 'dream' },
                    ],
                    grammar: [
                        { title: { en: "Structure: 为了......而....", vi: "Cấu trúc: Vì... mà....", zh: "结构：为了......而...." }, explanation: { en: ["Means 'for the sake of... and then...'. Used to indicate the purpose or reason for an action."], vi: ["Có nghĩa là 'vì... mà...'. Dùng để chỉ mục đích hoặc lý do của một hành động."], zh: ["意思是“为了...而...”。用于表示动作的目的或原因。"] }},
                        { title: { en: "Adverb '仍然' (réngrán)", vi: "Phó từ Vẫn", zh: "副词“仍然”" }, explanation: { en: ["Means 'still' or 'yet'. Indicates that a situation or action continues unchanged."], vi: ["Có nghĩa là 'vẫn' hoặc 'vẫn còn'. Chỉ rằng một tình huống hoặc hành động vẫn tiếp tục không thay đổi."], zh: ["意思是“仍然”或“依然”。表示情况或动作持续不变。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check old material."], vi: ["Kiểm tra bài cũ."], zh: ["复习旧知识。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Do and correct exercises from page 104, 105.", "Homework: Review old material."], vi: ["Làm và sửa bài tập trang 104, 105.", "Dặn dò học bài cũ."], zh: ["完成并订正104, 105页的练习。", "作业：复习旧知识。"] } },
                    ]
                }
            ]
        },
        {
            id: 54,
            title: { en: "Unit 18: Technology and the World", vi: "Bài 18: Công nghệ và thế giới", zh: "第十八单元: 科技与世界" },
            lessons: [
                {
                    id: 5401,
                    title: { en: "Adverbs '是否', '接着' and Phrase '受不了'", vi: "Phó từ '是否', '接着' và Cụm từ '受不了'", zh: "副词“是否”、“接着”和短语“受不了”" },
                    aims: {
                        en: ["Use the adverbs '是否' and '接着' to express.", "Use the phrase '受不了'.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách sử dụng phó từ Có hay không và Tiếp theo để diễn đạt.", "Biết cách sử dụng cụm từ Không thể chịu nổi.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用副词“是否”和“接着”进行表达。", "学会使用短语“受不了”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '降落', pinyin: 'jiàngluò', vietnamese: 'hạ cánh', english: 'to land, to descend' },
                        { chinese: '火', pinyin: 'huǒ', vietnamese: 'lửa, nóng', english: 'fire, angry' },
                        { chinese: '作者', pinyin: 'zuòzhě', vietnamese: 'tác giả', english: 'author, writer' },
                        { chinese: '交通', pinyin: 'jiāotōng', vietnamese: 'giao thông', english: 'traffic, transportation' },
                        { chinese: '技术', pinyin: 'jìshù', vietnamese: 'kỹ thuật', english: 'technology, skill' },
                        { chinese: '是否', pinyin: 'shìfǒu', vietnamese: 'có hay không', english: 'whether or not' },
                        { chinese: '秒', pinyin: 'miǎo', vietnamese: 'giây', english: 'second (of time)' },
                        { chinese: '方式', pinyin: 'fāngshì', vietnamese: 'phương thức', english: 'way, method' },
                        { chinese: '受不了', pinyin: 'shòubuliǎo', vietnamese: 'không thể chịu nổi', english: 'cannot bear, unbearable' },
                        { chinese: '日记', pinyin: 'rìjì', vietnamese: 'nhật ký', english: 'diary' },
                        { chinese: '安全', pinyin: 'ānquán', vietnamese: 'an toàn', english: 'safe, safety' },
                        { chinese: '密码', pinyin: 'mìmǎ', vietnamese: 'mật khẩu', english: 'password' },
                        { chinese: '允许', pinyin: 'yǔnxǔ', vietnamese: 'cho phép', english: 'to permit, to allow' },
                        { chinese: '座', pinyin: 'zuò', vietnamese: 'tòa, ngọn', english: 'measure word for large objects' },
                        { chinese: '桥', pinyin: 'qiáo', vietnamese: 'cầu', english: 'bridge' },
                        { chinese: '危险', pinyin: 'wēixiǎn', vietnamese: 'nguy hiểm', english: 'dangerous, danger' },
                        { chinese: '接着', pinyin: 'jiēzhe', vietnamese: 'tiếp theo', english: 'then, next' },
                        { chinese: '警察', pinyin: 'jǐngchá', vietnamese: 'cảnh sát', english: 'police' },
                        { chinese: '抓', pinyin: 'zhuā', vietnamese: 'bắt, tóm', english: 'to catch, to grab' },
                        { chinese: '咸', pinyin: 'xián', vietnamese: 'mặn', english: 'salty' },
                        { chinese: '矿泉水', pinyin: 'kuàngquánshuǐ', vietnamese: 'nước khoáng', english: 'mineral water' },
                    ],
                    grammar: [
                        { title: { en: "Adverb '是否' (shìfǒu)", vi: "Phó từ Có hay không", zh: "副词“是否”" }, explanation: { en: ["Means 'whether or not'. Used in questions or to introduce an alternative."], vi: ["Có nghĩa là 'có hay không'. Dùng trong câu hỏi hoặc để giới thiệu một lựa chọn."], zh: ["意思是“是否”或“是不是”。用于疑问句或引出选择。"] }},
                        { title: { en: "Phrase '受不了' (shòubuliǎo)", vi: "Cụm từ Không thể chịu nổi", zh: "短语“受不了”" }, explanation: { en: ["Means 'cannot bear' or 'unbearable'. Expresses inability to tolerate something."], vi: ["Có nghĩa là 'không thể chịu nổi' hoặc 'không chịu được'. Diễn tả sự không thể chịu đựng được điều gì đó."], zh: ["意思是“受不了”或“无法忍受”。表达无法忍受某事。"] }},
                        { title: { en: "Adverb '接着' (jiēzhe)", vi: "Phó từ Tiếp theo", zh: "副词“接着”" }, explanation: { en: ["Means 'then', 'next', or 'immediately after'. Used to indicate a sequence of actions or events."], vi: ["Có nghĩa là 'tiếp theo', 'sau đó' hoặc 'ngay sau đó'. Dùng để chỉ một chuỗi hành động hoặc sự kiện."], zh: ["意思是“接着”、“然后”或“紧接着”。用于表示动作或事件的顺序。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check old material."], vi: ["Kiểm tra bài cũ."], zh: ["复习旧知识。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Answer questions from page 114.", "Homework: textbook."], vi: ["Trả lời câu hỏi trang 114.", "Dặn dò, BTVN: sách bài tập."], zh: ["回答第114页的问题。", "作业：课本。"] } },
                    ]
                },
                {
                    id: 5402,
                    title: { en: "Grammar '除此以外' and '把...叫作...'", vi: "Ngữ pháp 'Ngoài ra' và 'Gọi... là...'", zh: "语法“除此以外”和“把...叫作...”" },
                    aims: {
                        en: ["Use the grammar '除此以外' and '把...叫作...'.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách sử dụng các ngữ pháp Ngoài ra và Gọi... là....", "Ghi nhớ từ vựng."],
                        zh: ["学会使用语法“除此以外”和“把...叫作...”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '付款', pinyin: 'fùkuǎn', vietnamese: 'thanh toán', english: 'to pay' },
                        { chinese: '举', pinyin: 'jǔ', vietnamese: 'giơ, đưa ra', english: 'to lift, to raise' },
                        { chinese: '迷路', pinyin: 'mílù', vietnamese: 'lạc đường', english: 'to get lost' },
                        { chinese: '地址', pinyin: 'dìzhǐ', vietnamese: 'địa chỉ', english: 'address' },
                        { chinese: '地点', pinyin: 'dìdiǎn', vietnamese: 'địa điểm', english: 'location, place' },
                        { chinese: '世纪', pinyin: 'shìjì', vietnamese: 'thế kỷ', english: 'century' },
                        { chinese: '邮局', pinyin: 'yóujú', vietnamese: 'bưu điện', english: 'post office' },
                        { chinese: '收', pinyin: 'shōu', vietnamese: 'nhận', english: 'to receive' },
                        { chinese: '信封', pinyin: 'xìnfēng', vietnamese: 'phong bì', english: 'envelope' },
                        { chinese: '网站', pinyin: 'wǎngzhàn', vietnamese: 'trang web', english: 'website' },
                        { chinese: '信息', pinyin: 'xìnxī', vietnamese: 'thông tin', english: 'information' },
                    ],
                    grammar: [
                        { title: { en: "Phrase '除此以外' (chúcǐyǐwài)", vi: "Cụm từ Ngoài ra", zh: "短语“除此以外”" }, explanation: { en: ["Means 'besides this' or 'in addition to this'. Used to add more information."], vi: ["Có nghĩa là 'ngoài ra' hoặc 'ngoài việc này ra'. Dùng để bổ sung thêm thông tin."], zh: ["意思是“除此之外”或“另外”。用于补充更多信息。"] }},
                        { title: { en: "Structure: 把......叫作...", vi: "Cấu trúc: Gọi... là...", zh: "结构：把......叫作..." }, explanation: { en: ["Means 'to call... as...'. Used to name or refer to something in a certain way."], vi: ["Có nghĩa là 'gọi... là...'. Dùng để đặt tên hoặc gọi một cái gì đó theo một cách nhất định."], zh: ["意思是“把...叫做...”。用于以某种方式命名或称呼某事物。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check old material."], vi: ["Kiểm tra bài cũ."], zh: ["复习旧知识。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Do and correct exercises from page 178, 179.", "Homework: textbook."], vi: ["Làm và sửa bài tập trang 178, 179.", "Dặn dò, BTVN: sách bài tập."], zh: ["完成并订正178, 179页的练习。", "作业：课本。"] } },
                    ]
                }
            ]
        },
        {
            id: 55,
            title: { en: "Unit 19: The taste of life", vi: "Bài 19: Hương vị cuộc sống", zh: "第十九单元: 生活的味道" },
            lessons: [
                {
                    id: 5501,
                    title: { en: "Pronominal use of interrogative pronouns", vi: "Đại từ nghi vấn dùng phiếm chỉ", zh: "疑问代词的泛指用法" },
                    aims: {
                        en: ["Use interrogative pronouns for indefinite reference.", "Use '上' and '出来' as directional complements.", "Differentiate '出来' and '起来'.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách sử dụng đại từ nghi vấn phiếm chỉ.", "Sử dụng được động từ 上 và 出来 để làm bổ ngữ chỉ phương hướng.", "Phân biệt được 出来 và 起来.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用疑问代词进行泛指。", "会用“上”和“出来”作趋向补语。", "区分“出来”和“起来”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '学期', pinyin: 'xuéqī', vietnamese: 'học kỳ', english: 'semester, term' },
                        { chinese: '出生', pinyin: 'chūshēng', vietnamese: 'sinh ra', english: 'to be born' },
                        { chinese: '性别', pinyin: 'xìngbié', vietnamese: 'giới tính', english: 'gender' },
                        { chinese: '道歉', pinyin: 'dàoqiàn', vietnamese: 'xin lỗi', english: 'to apologize' },
                        { chinese: '打印', pinyin: 'dǎyìn', vietnamese: 'in ấn', english: 'to print' },
                        { chinese: '复印', pinyin: 'fùyìn', vietnamese: 'sao chép', english: 'to photocopy' },
                        { chinese: '饺子', pinyin: 'jiǎozi', vietnamese: 'sủi cảo', english: 'dumpling' },
                        { chinese: '刀', pinyin: 'dāo', vietnamese: 'dao', english: 'knife' },
                        { chinese: '破', pinyin: 'pò', vietnamese: 'rách, hỏng', english: 'broken, torn' },
                        { chinese: '脱', pinyin: 'tuō', vietnamese: 'cởi', english: 'to take off (clothes)' },
                        { chinese: '理发', pinyin: 'lǐfà', vietnamese: 'cắt tóc', english: 'to get a haircut' },
                        { chinese: '包子', pinyin: 'bāozi', vietnamese: 'bánh bao', english: 'steamed stuffed bun' },
                        { chinese: '零钱', pinyin: 'língqián', vietnamese: 'tiền lẻ', english: 'small change' },
                        { chinese: '打招呼', pinyin: 'dǎ zhāohu', vietnamese: 'chào hỏi', english: 'to greet' },
                        { chinese: '戴', pinyin: 'dài', vietnamese: 'đeo, đội', english: 'to wear (accessories)' },
                        { chinese: '眼镜', pinyin: 'yǎnjìng', vietnamese: 'kính mắt', english: 'glasses' },
                        { chinese: '舞蹈', pinyin: 'wǔdǎo', vietnamese: 'vũ đạo, múa', english: 'dance' },
                        { chinese: '国籍', pinyin: 'guójí', vietnamese: 'quốc tịch', english: 'nationality' },
                        { chinese: '台', pinyin: 'tái', vietnamese: 'sân khấu, đài', english: 'platform, stage' },
                        { chinese: '胳膊', pinyin: 'gēbo', vietnamese: 'cánh tay', english: 'arm' },
                        { chinese: '转', pinyin: 'zhuǎn', vietnamese: 'xoay, chuyển', english: 'to turn, to shift' },
                    ],
                    grammar: [
                        { title: { en: "Indefinite use of interrogative pronouns", vi: "Đại từ nghi vấn dùng phiếm chỉ", zh: "疑问代词的泛指用法" }, explanation: { en: ["Interrogative pronouns can be used to refer to any person, thing, or place when the context makes it clear."], vi: ["Đại từ nghi vấn có thể dùng để chỉ bất kỳ người, vật hoặc nơi nào khi ngữ cảnh rõ ràng."], zh: ["在上下文清楚的情况下，疑问代词可以指代任何人、事物或地点。"] }},
                        { title: { en: "Directional Complement '上'", vi: "Bổ ngữ chỉ phương hướng 上", zh: "趋向补语“上”" }, explanation: { en: ["Indicates an upward movement or the beginning of a state."], vi: ["Chỉ sự di chuyển lên trên hoặc sự bắt đầu của một trạng thái."], zh: ["表示向上运动或状态的开始。"] }},
                        { title: { en: "Directional Complement '出来'", vi: "Bổ ngữ chỉ phương hướng 出来", zh: "趋向补语“出来”" }, explanation: { en: ["Indicates movement from inside to outside, or a change from a hidden to an obvious state."], vi: ["Chỉ sự di chuyển từ trong ra ngoài, hoặc sự thay đổi từ trạng thái ẩn sang trạng thái rõ ràng."], zh: ["表示从内到外的运动，或从隐藏到明显状态的转变。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check old material."], vi: ["Kiểm tra bài cũ."], zh: ["复习旧知识。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Answer questions from page 128.", "Homework: textbook."], vi: ["Trả lời câu hỏi trang 128.", "Dặn dò, BTVN: sách bài tập."], zh: ["回答第128页的问题。", "作业：课本。"] } },
                    ]
                },
                {
                    id: 5502,
                    title: { en: "Phrase '总的来说' and Verb '在于'", vi: "Cụm từ '总的来说' và Động từ '在于'", zh: "短语“总的来说”和动词“在于”" },
                    aims: {
                        en: ["Use the phrase '总的来说'.", "Use the verb '在于'.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách sử dụng ngữ pháp Nói chung.", "Sử dụng được động từ Nằm ở.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用短语“总的来说”。", "会用动词“在于”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '租', pinyin: 'zū', vietnamese: 'thuê', english: 'to rent' },
                        { chinese: '吵', pinyin: 'chǎo', vietnamese: 'ồn ào', english: 'noisy, to quarrel' },
                        { chinese: '厨房', pinyin: 'chúfáng', vietnamese: 'nhà bếp', english: 'kitchen' },
                        { chinese: '房东', pinyin: 'fángdōng', vietnamese: 'chủ nhà', english: 'landlord' },
                        { chinese: '占线', pinyin: 'zhànxiàn', vietnamese: 'bận máy', english: 'line is busy' },
                        { chinese: '功夫', pinyin: 'gōngfu', vietnamese: 'công phu, võ thuật', english: 'kung fu' },
                        { chinese: '乒乓球', pinyin: 'pīngpāngqiú', vietnamese: 'bóng bàn', english: 'table tennis' },
                        { chinese: '羽毛球', pinyin: 'yǔmáoqiú', vietnamese: 'cầu lông', english: 'badminton' },
                        { chinese: '场', pinyin: 'chǎng', vietnamese: 'sân, bãi', english: 'field, court' },
                        { chinese: '禁止', pinyin: 'jìnzhǐ', vietnamese: 'cấm', english: 'to prohibit' },
                        { chinese: '座位', pinyin: 'zuòwèi', vietnamese: 'chỗ ngồi', english: 'seat' },
                    ],
                    grammar: [
                        { title: { en: "Phrase '总的来说' (zǒngdeláishuō)", vi: "Cụm từ Nói chung", zh: "短语“总的来说”" }, explanation: { en: ["Means 'generally speaking' or 'in summary'. Used to introduce a conclusion or summary."], vi: ["Có nghĩa là 'nói chung' hoặc 'tóm lại'. Dùng để giới thiệu một kết luận hoặc tóm tắt."], zh: ["意思是“总的来说”或“总而言之”。用于引出结论或总结。"] }},
                        { title: { en: "Verb '在于' (zàiyú)", vi: "Động từ Nằm ở", zh: "动词“在于”" }, explanation: { en: ["Means 'to lie in' or 'to consist in'. Used to point out the key or fundamental aspect of something."], vi: ["Có nghĩa là 'nằm ở' hoặc 'bao gồm'. Dùng để chỉ ra khía cạnh quan trọng hoặc cơ bản của một vấn đề."], zh: ["意思是“在于”或“在于”。用于指出事物的关键或基本方面。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check old material."], vi: ["Kiểm tra bài cũ."], zh: ["复习旧知识。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Do and correct exercises from page 131, 132.", "Homework: textbook."], vi: ["Làm và sửa bài tập trang 131, 132.", "Dặn dò, BTVN: sách bài tập."], zh: ["完成并订正131, 132页的练习。", "作业：课本。"] } },
                    ]
                }
            ]
        },
        {
            id: 56,
            title: { en: "Unit 20: Scenery on the road", vi: "Bài 20: Phong cảnh trên đường", zh: "第二十单元: 路上的风景" },
            lessons: [
                {
                    id: 5601,
                    title: { en: "Structure 'V+着+V+着' and '一...就...'", vi: "Cấu trúc 'V+着+V+着' và '一...就...'", zh: "结构“V+着+V+着”和“一...就...”" },
                    aims: {
                        en: ["Use the structure 'V+着+V+着'.", "Use the structure '一...就...'.", "Use the adverb '究竟'.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách dùng cấu trúc V+着+V+着.", "Biết cách dùng cấu trúc Vừa... đã...", "Sử dụng được phó từ Rốt cuộc.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用“V+着+V+着”结构。", "学会使用“一...就...”结构。", "会用副词“究竟”。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '加油站', pinyin: 'jiāyóuzhàn', vietnamese: 'trạm xăng', english: 'gas station' },
                        { chinese: '航班', pinyin: 'hángbān', vietnamese: 'chuyến bay', english: 'flight' },
                        { chinese: '推迟', pinyin: 'tuīchí', vietnamese: 'hoãn lại', english: 'to postpone' },
                        { chinese: '高速公路', pinyin: 'gāosù gōnglù', vietnamese: 'đường cao tốc', english: 'highway' },
                        { chinese: '登机牌', pinyin: 'dēngjīpái', vietnamese: 'thẻ lên máy bay', english: 'boarding pass' },
                        { chinese: '首都', pinyin: 'shǒudū', vietnamese: 'thủ đô', english: 'capital city' },
                        { chinese: '旅行', pinyin: 'lǚxíng', vietnamese: 'du lịch', english: 'to travel' },
                        { chinese: '怪', pinyin: 'guài', vietnamese: 'lạ, kỳ quái', english: 'strange' },
                        { chinese: '可怜', pinyin: 'kělián', vietnamese: 'đáng thương', english: 'pitiful, pathetic' },
                        { chinese: '对面', pinyin: 'duìmiàn', vietnamese: 'đối diện', english: 'opposite side' },
                        { chinese: '烤鸭', pinyin: 'kǎoyā', vietnamese: 'vịt quay', english: 'roast duck' },
                        { chinese: '祝贺', pinyin: 'zhùhè', vietnamese: 'chúc mừng', english: 'to congratulate' },
                        { chinese: '合格', pinyin: 'hégé', vietnamese: 'đạt tiêu chuẩn', english: 'qualified, up to standard' },
                        { chinese: '干杯', pinyin: 'gānbēi', vietnamese: 'cạn ly', english: 'to toast, cheers' },
                        { chinese: '民族', pinyin: 'mínzú', vietnamese: 'dân tộc', english: 'nationality, ethnic group' },
                        { chinese: '笑话', pinyin: 'xiàohua', vietnamese: 'chuyện cười', english: 'joke' },
                        { chinese: '存', pinyin: 'cún', vietnamese: 'gửi, cất', english: 'to deposit, to store' },
                        { chinese: '钥匙', pinyin: 'yàoshi', vietnamese: 'chìa khóa', english: 'key' },
                        { chinese: '究竟', pinyin: 'jiūjìng', vietnamese: 'rốt cuộc, cuối cùng', english: 'after all, in the end' },
                        { chinese: '长江大桥', pinyin: 'Chángjiāng Dàqiáo', vietnamese: 'Cầu Trường Giang', english: 'Yangtze River Bridge' },
                    ],
                    grammar: [
                        { title: { en: "Structure: V+着+V+着", vi: "Cấu trúc: V+着+V+着", zh: "结构：V+着+V+着" }, explanation: { en: ["Indicates that a second action happens while the first action is in progress."], vi: ["Chỉ hành động thứ hai xảy ra trong khi hành động thứ nhất đang diễn ra."], zh: ["表示第二个动作在第一个动作进行中发生。"] }},
                        { title: { en: "Structure: 一...就...", vi: "Cấu trúc: Vừa... đã...", zh: "结构：一...就..." }, explanation: { en: ["Means 'as soon as... then...'. Indicates that the second action happens immediately after the first."], vi: ["Có nghĩa là 'vừa... đã...'. Chỉ hành động thứ hai xảy ra ngay sau hành động thứ nhất."], zh: ["意思是“一...就...”。表示第一个动作完成后立即发生第二个动作。"] }},
                        { title: { en: "Adverb '究竟' (jiūjìng)", vi: "Phó từ Rốt cuộc", zh: "副词“究竟”" }, explanation: { en: ["Means 'after all' or 'what on earth'. Used in questions to emphasize and seek a definitive answer."], vi: ["Có nghĩa là 'rốt cuộc' hoặc 'cuối cùng'. Dùng trong câu hỏi để nhấn mạnh và tìm câu trả lời dứt khoát."], zh: ["意思是“到底”或“究竟是”。用于疑问句，强调并寻求明确答案。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check old material."], vi: ["Kiểm tra bài cũ."], zh: ["复习旧知识。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Answer questions from page 141.", "Homework: textbook."], vi: ["Trả lời câu hỏi trang 141.", "Dặn dò, BTVN: sách bài tập."], zh: ["回答第141页的问题。", "作业：课本。"] } },
                    ]
                },
                {
                    id: 5602,
                    title: { en: "Structure '起来' and 'V+起'", vi: "Cấu trúc '起来' và 'V+起'", zh: "结构“起来”和“V+起”" },
                    aims: {
                        en: ["Use the structure '起来' and 'V+起' to express actions.", "Memorize vocabulary."],
                        vi: ["Học sinh biết cách sử dụng cấu trúc 起来 và V + 起 để diễn tả các hành động.", "Ghi nhớ từ vựng."],
                        zh: ["学会使用“起来”和“V+起”结构表达动作。", "记住生词。"]
                    },
                    vocabulary: [
                        { chinese: '课', pinyin: 'kè', vietnamese: 'bài học', english: 'lesson, class' },
                        { chinese: '汤', pinyin: 'tāng', vietnamese: 'canh', english: 'soup' },
                        { chinese: '对话', pinyin: 'duìhuà', vietnamese: 'đối thoại', english: 'dialogue' },
                        { chinese: '普通话', pinyin: 'pǔtōnghuà', vietnamese: 'tiếng phổ thông', english: 'Mandarin Chinese' },
                        { chinese: '小吃', pinyin: 'xiǎochī', vietnamese: 'đồ ăn vặt', english: 'snack' },
                        { chinese: '收拾', pinyin: 'shōushi', vietnamese: 'dọn dẹp', english: 'to pack, to tidy up' },
                        { chinese: '出发', pinyin: 'chūfā', vietnamese: 'xuất phát', english: 'to set out, to depart' },
                        { chinese: '辣', pinyin: 'là', vietnamese: 'cay', english: 'spicy' },
                        { chinese: '香', pinyin: 'xiāng', vietnamese: 'thơm', english: 'fragrant' },
                        { chinese: '酸', pinyin: 'suān', vietnamese: 'chua', english: 'sour' },
                    ],
                    grammar: [
                        { title: { en: "Structure '起来' (qǐlái)", vi: "Cấu trúc 起来", zh: "结构“起来”" }, explanation: { en: ["Used as a complement to indicate the beginning of an action or state, or an upward movement."], vi: ["Dùng làm bổ ngữ để chỉ sự bắt đầu của một hành động hoặc trạng thái, hoặc một chuyển động đi lên."], zh: ["用作补语，表示动作或状态的开始，或向上运动。"] }},
                        { title: { en: "Structure 'V+起' (V+qǐ)", vi: "Cấu trúc V+起", zh: "结构“V+起”" }, explanation: { en: ["Similar to '起来', indicating the start of an action, often implying something can be lifted or initiated."], vi: ["Tương tự như '起来', chỉ sự bắt đầu của một hành động, thường ngụ ý rằng có thể nhấc lên hoặc bắt đầu được."], zh: ["与“起来”类似，表示动作的开始，常含有可以提起或开始的意味。"] }}
                    ],
                    activities: [
                        { type: 'Warm-up', description: { en: ["Check old material."], vi: ["Kiểm tra bài cũ."], zh: ["复习旧知识。"] } },
                        { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                        { type: 'Wrap-up', description: { en: ["Do and correct exercises from page 144, 145.", "Homework: Review for the next test."], vi: ["Làm và sửa bài tập trang 144, 145.", "Dặn dò học bài để buổi sau test."], zh: ["完成并订正144, 145页的练习。", "作业：复习准备下次考试。"] } },
                    ]
                }
            ]
        }
    ]
};