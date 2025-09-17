import { HSKLevel } from '../types';

// Dữ liệu này đã được tối ưu hóa bằng cách kết hợp thông tin chi tiết
// từ tệp 'HSK 3 . SYLLABUS.pdf' vào cấu trúc của tệp 'hsk3.ts' gốc.
// Các cải tiến bao gồm: thêm số ngày học, chi tiết hóa bài tập về nhà,
// và bổ sung cấu trúc bài kiểm tra cuối kỳ.

export const hsk3Data: HSKLevel = {
    level: 3,
    title: { en: 'HSK 3', vi: 'HSK 3', zh: 'HSK 3' },
    units: [
      {
        id: 16,
        title: { en: 'Unit 1: What are your plans for the weekend?', vi: 'Bài 1: Cuối tuần bạn có dự định gì?', zh: '第一单元: 周末你有什么打算' },
        lessons: [
          {
            id: 1601,
            day: 1,
            title: { en: "Resultative Complement '好' and Conjunction '那'", vi: "Bổ ngữ kết quả '好' và Liên từ '那'", zh: "结果补语“好”和连词“那”" },
            aims: {
              en: ["Learn to use the resultative complement '好'.", "Use the conjunction '那' in conversation.", "Memorize new vocabulary."],
              vi: ["Học sinh biết cách sử dụng bổ ngữ chỉ kết quả.", "Sử dụng được liên từ 那 khi giao tiếp.", "Ghi nhớ từ vựng."],
              zh: ["学会使用结果补语“好”。", "在对话中使用连词“那”。", "记住生词。"]
            },
            vocabulary: [
              { chinese: '周末', pinyin: 'zhōumò', vietnamese: 'cuối tuần' },
              { chinese: '打算', pinyin: 'dǎsuàn', vietnamese: 'dự định' },
              { chinese: '啊', pinyin: 'a', vietnamese: 'à (trợ từ)' },
              { chinese: '跟', pinyin: 'gēn', vietnamese: 'với, cùng' },
              { chinese: '一直', pinyin: 'yìzhí', vietnamese: 'luôn, thẳng' },
              { chinese: '游戏', pinyin: 'yóuxì', vietnamese: 'trò chơi' },
              { chinese: '作业', pinyin: 'zuòyè', vietnamese: 'bài tập' },
              { chinese: '着急', pinyin: 'zháojí', vietnamese: 'lo lắng, vội' },
              { chinese: '复习', pinyin: 'fùxí', vietnamese: 'ôn tập' },
              { chinese: '小丽', pinyin: 'Xiǎo Lì', vietnamese: 'Tiểu Lệ' },
              { chinese: '小刚', pinyin: 'Xiǎo Gāng', vietnamese: 'Tiểu Cương' },
            ],
            grammar: [
              { title: { en: "Resultative Complement '好'", vi: "Bổ ngữ chỉ kết quả 好", zh: "结果补语“好”" }, explanation: { en: ["Indicates that an action is completed satisfactorily."], vi: ["Chỉ hành động được hoàn thành một cách mỹ mãn."], zh: ["表示动作完成得令人满意。"] }},
              { title: { en: "Conjunction '那'", vi: "Liên từ 那", zh: "连词“那”" }, explanation: { en: ["Used to start a sentence, drawing a conclusion from what was just said."], vi: ["Dùng để bắt đầu câu, đưa ra kết luận từ điều vừa nói."], zh: ["用于句首，从刚说的话中得出结论。"] }}
            ],
            activities: [
              { type: 'Warm-up', description: { en: ["Review vocabulary and grammar from HSK 1+2 using Kahoot/Quizlet."], vi: ["Ôn tập từ vựng + ngữ pháp tổng hợp (HSK1+2) qua game Kahoot/Quizzlet."], zh: ["通过Kahoot/Quizzlet复习HSK1+2的词汇和语法。"] } },
              { type: 'During', description: { en: ["Review pronunciation, grammar, and speaking.", "Learn new vocabulary, dialogue, and grammar."], vi: ["Ôn tập: Từ vựng + pinyin; Ngữ pháp + nghe nói.", "Bài mới: Từ vựng, Đoạn thoại, Ngữ pháp."], zh: ["复习：词汇+拼音；语法+口语。", "新课：词汇、对话、语法。"] } },
              { type: 'Wrap-up', description: { en: ["Do exercises from page 22.", "Acknowledge interactive students.", "Assign homework: workbook."], vi: ["Làm và sửa bài tập trang 22.", "Tuyên dương bạn được nhiều điểm tương tác nhất qua các hoạt động.", "Dặn dò, BTVN: sách bài tập."], zh: ["完成并订正22页的练习。", "表扬互动积极的学生。", "布置作业：练习册。"] } },
            ]
          },
          {
            id: 1602,
            day: 2,
            title: { en: "Negation Pattern '一...也/都+不/没...'", vi: "Cấu trúc phủ định '一...也/都+不/没...'", zh: "否定结构“一...也/都+不/没...”" },
            aims: {
              en: ["Learn the negation pattern '一...也/都+不/没...'.", "Use learned vocabulary and grammar to talk about short-term plans.", "Memorize vocabulary."],
              vi: ["Học sinh biết cách diễn đạt cấu trúc phủ định.", "Biết cách sử dụng các từ vựng và ngữ pháp đã học để nói về một dự định, kế hoạch ngắn.", "Ghi nhớ từ vựng."],
              zh: ["学会否定结构“一...也/都+不/没...”。", "使用所学词汇和语法谈论短期计划。", "记住生词。"]
            },
            vocabulary: [
              { chinese: '南(方)', pinyin: 'nán(fāng)', vietnamese: 'phía nam' },
              { chinese: '北方', pinyin: 'běifāng', vietnamese: 'phía bắc' },
              { chinese: '面包', pinyin: 'miànbāo', vietnamese: 'bánh mì' },
              { chinese: '带', pinyin: 'dài', vietnamese: 'mang theo' },
              { chinese: '地图', pinyin: 'dìtú', vietnamese: 'bản đồ' },
              { chinese: '搬', pinyin: 'bān', vietnamese: 'dọn, chuyển' },
            ],
            grammar: [
              { title: { en: "Negation Pattern: 一...也/都+不/没...", vi: "Cấu trúc diễn tả sự phủ định: 一...也/都+不/没...", zh: "否定结构：一...也/都+不/没..." }, explanation: { en: ["Expresses complete negation, meaning 'not at all'."], vi: ["Diễn tả sự phủ định hoàn toàn, có nghĩa là 'hoàn toàn không'."], zh: ["表示完全否定，意思是“一点也不”。"] }}
            ],
            activities: [
              { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
              { type: 'During', description: { en: ["Review pronunciation.", "Learn new vocabulary, dialogue, and grammar."], vi: ["Ôn tập: Từ vựng + pinyin; Ngữ pháp + nghe nói.", "Bài mới: Từ vựng, Đoạn thoại, Ngữ pháp."], zh: ["复习：词汇+拼音；语法+口语。", "新课：词汇、对话、语法。"] } },
              { type: 'Wrap-up', description: { en: ["Answer questions about the dialogue on page 23.", "Write 3-5 sentences about weekend plans (applying grammar from the lesson)."], vi: ["Trả lời các câu hỏi về đoạn thoại trang 23.", "Làm và sửa bài tập trang 23.", "Dặn dò, BTVN: viết 3-5 câu để nói về dự định cuối tuần (Áp dụng ngữ pháp trong bài)."], zh: ["回答第23页对话的问题。", "完成并订正23页的练习。", "作业：写3-5句话谈论周末计划（应用本课语法）。"] } },
            ]
          }
        ]
      },
      {
        id: 17,
        title: { en: 'Unit 2: When is he coming back?', vi: 'Bài 2: Anh ấy khi nào về?', zh: '第二单元: 他什么时候回来' },
        lessons: [
            {
                id: 1701,
                day: 3,
                title: { en: "Simple Directional Complements & 'V1+了...就+V2...'", vi: "Bổ ngữ chỉ phương hướng đơn giản & Cấu trúc 'V1+了...就+V2...'", zh: "简单趋向补语和“V1+了...就+V2...”" },
                aims: {
                    en: ["Learn to use simple directional complements.", "Use the 'V1+了...就+V2...' structure for consecutive actions.", "Memorize new vocabulary."],
                    vi: ["Học sinh biết cách dùng bổ ngữ chỉ phương hướng.", "Biết cách diễn tả cấu trúc khi 2 hành động xảy ra liên tiếp.", "Ghi nhớ từ vựng."],
                    zh: ["学会使用简单趋向补语。", "学会用“V1+了...就+V2...”结构表达连续动作。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '腿', pinyin: 'tuǐ', vietnamese: 'chân' },
                    { chinese: '疼', pinyin: 'téng', vietnamese: 'đau' },
                    { chinese: '脚', pinyin: 'jiǎo', vietnamese: 'bàn chân' },
                    { chinese: '树', pinyin: 'shù', vietnamese: 'cây' },
                    { chinese: '容易', pinyin: 'róngyì', vietnamese: 'dễ' },
                    { chinese: '难', pinyin: 'nán', vietnamese: 'khó' },
                    { chinese: '太太', pinyin: 'tàitai', vietnamese: 'bà, vợ' },
                    { chinese: '秘书', pinyin: 'mìshū', vietnamese: 'thư ký' },
                    { chinese: '经理', pinyin: 'jīnglǐ', vietnamese: 'giám đốc' },
                    { chinese: '办公室', pinyin: 'bàngōngshì', vietnamese: 'văn phòng' },
                    { chinese: '周', pinyin: 'Zhōu', vietnamese: 'Châu (họ)' },
                    { chinese: '周明', pinyin: 'Zhōu Míng', vietnamese: 'Châu Minh' },
                ],
                grammar: [
                    { title: { en: "Simple Directional Complement", vi: "Bổ ngữ chỉ phương hướng đơn giản", zh: "简单趋向补语" }, explanation: { en: ["Verbs like '上', '下', '进', '出', '回', '过', '起', '来', '去' can indicate the direction of an action."], vi: ["Các động từ như '上', '下', '进', '出', '回', '过', '起', '来', '去' có thể chỉ phương hướng của hành động."], zh: ["动词如“上”、“下”、“进”、“出”、“回”、“过”、“起”、“来”、“去”可以表示动作的方向。"] }},
                    { title: { en: "Structure for consecutive actions 'V1 + 了...就+ V2...'", vi: "Cấu trúc diễn tả hai hành động xảy ra liên tiếp 'V1 + 了...就+ V2...'", zh: "连续动作结构“V1 + 了...就+ V2...”" }, explanation: { en: ["Indicates that the second action happens immediately after the first one is completed."], vi: ["Chỉ hành động thứ hai xảy ra ngay sau khi hành động thứ nhất hoàn thành."], zh: ["表示第一个动作完成后立即发生第二个动作。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                    { type: 'During', description: { en: ["Review pronunciation.", "Learn new vocabulary, dialogue, and grammar."], vi: ["Ôn tập: Từ vựng + pinyin; Ngữ pháp + nghe nói.", "Bài mới: Từ vựng, Đoạn thoại, Ngữ pháp."], zh: ["复习：词汇+拼音；语法+口语。", "新课：词汇、对话、语法。"] } },
                    { type: 'Wrap-up', description: { en: ["Acknowledge interactive students.", "Assign homework (review)."], vi: ["Tuyên dương bạn được nhiều điểm tương tác nhất qua các hoạt động.", "Dặn dò học bài cũ."], zh: ["表扬互动积极的学生。", "布置复习作业。"] } },
                ]
            },
            {
                id: 1702,
                day: 4,
                title: { en: "Question with '能...吗?'", vi: "Câu hỏi với '能...吗?'", zh: "用“能...吗?”提问" },
                aims: {
                    en: ["Learn how to use the question structure '能...吗?'.", "Memorize new vocabulary."],
                    vi: ["Học sinh biết cách sử dụng câu hỏi có cấu trúc 能...吗?.", "Ghi nhớ từ vựng."],
                    zh: ["学会使用“能...吗?”问句结构。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '辆', pinyin: 'liàng', vietnamese: 'chiếc (lượng từ cho xe)' },
                    { chinese: '楼', pinyin: 'lóu', vietnamese: 'tòa nhà, tầng' },
                    { chinese: '拿', pinyin: 'ná', vietnamese: 'cầm, lấy' },
                    { chinese: '把', pinyin: 'bǎ', vietnamese: 'cái (lượng từ cho vật có tay cầm)' },
                    { chinese: '伞', pinyin: 'sǎn', vietnamese: 'ô, dù' },
                    { chinese: '胖', pinyin: 'pàng', vietnamese: 'béo, mập' },
                    { chinese: '其实', pinyin: 'qíshí', vietnamese: 'thực ra' },
                    { chinese: '瘦', pinyin: 'shòu', vietnamese: 'gầy, ốm' },
                ],
                grammar: [
                    { title: { en: "Question structure: 能...吗?", vi: "Câu hỏi có cấu trúc: 能...吗?", zh: "问句结构：能...吗?" }, explanation: { en: ["Asks about ability or possibility, meaning 'Can...?'. "], vi: ["Hỏi về khả năng, có nghĩa là 'Có thể...không?'."], zh: ["询问能力或可能性，意思是“能...吗?”。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Review old material."], vi: ["Kiểm tra bài cũ."], zh: ["复习旧知识。"] } },
                    { type: 'During', description: { en: ["Review pronunciation.", "Learn new vocabulary, dialogue, and grammar."], vi: ["Ôn tập: Từ vựng + pinyin; Ngữ pháp + nghe nói.", "Bài mới: Từ vựng, Đoạn thoại, Ngữ pháp."], zh: ["复习：词汇+拼音；语法+口语。", "新课：词汇、对话、语法。"] } },
                    { type: 'Wrap-up', description: { en: ["Answer questions about the dialogue.", "Do exercises from page 32, 33.", "Homework: make 2 sentences with directional complements, and 2 sentences with the consecutive action structure."], vi: ["Trả lời các câu hỏi về đoạn thoại.", "Làm và sửa bài tập trang 32, 33.", "Dặn dò, BTVN: đặt 2 câu có bổ ngữ chỉ phương hướng, đặt 2 câu có cấu trúc diễn tả 2 hành động xảy ra liên tiếp."], zh: ["回答对话问题。", "完成并订正32, 33页的练习。", "作业：用趋向补语造2个句子，用连续动作结构造2个句子。"] } },
                ]
            }
        ]
      },
      {
        id: 18,
        title: { en: 'Unit 3: There are drinks on the table', vi: 'Bài 3: Trên bàn có đặt đồ uống', zh: '第三单元: 桌子上放着饮料' },
        lessons: [
            {
                id: 1801,
                day: 5,
                title: { en: "Differentiating '还是' and '或者'", vi: "Phân biệt '还是' và '或者'", zh: "区分“还是”和“或者”" },
                aims: {
                    en: ["Learn to differentiate between '还是' and '或者'.", "Learn to express existence.", "Memorize new vocabulary."],
                    vi: ["Học sinh biết phân biệt 还是 và 或者.", "Biết cách diễn tả sự tồn tại.", "Ghi nhớ từ vựng."],
                    zh: ["学会区分“还是”和“或者”。", "学会表达存在。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '还是', pinyin: 'háishi', vietnamese: 'hay là (câu hỏi)' },
                    { chinese: '爬山', pinyin: 'páshān', vietnamese: 'leo núi' },
                    { chinese: '小心', pinyin: 'xiǎoxīn', vietnamese: 'cẩn thận' },
                    { chinese: '条', pinyin: 'tiáo', vietnamese: 'cái, con (lượng từ)' },
                    { chinese: '裤子', pinyin: 'kùzi', vietnamese: 'quần' },
                    { chinese: '记得', pinyin: 'jìde', vietnamese: 'nhớ' },
                    { chinese: '衬衫', pinyin: 'chènshān', vietnamese: 'áo sơ mi' },
                    { chinese: '元', pinyin: 'yuán', vietnamese: 'đồng (tiền tệ)' },
                ],
                grammar: [
                    { title: { en: "'还是' (háishi) vs '或者' (huòzhě)", vi: "还是 và 或者", zh: "“还是”与“或者”" }, explanation: { en: ["'还是' is used in questions to offer choices.", "'或者' is used in statements to list possibilities."], vi: ["'还是' dùng trong câu hỏi để đưa ra lựa chọn.", "'或者' dùng trong câu trần thuật để liệt kê khả năng."], zh: ["“还是”用于疑问句中提供选择。", "“或者”用于陈述句中列出可能性。"] }},
                    { title: { en: "Expressing Existence", vi: "Diễn tả sự tồn tại", zh: "表达存在" }, explanation: { en: ["Structure: Location + V + 着 + Numeral + Measure Word + Noun."], vi: ["Cấu trúc: Nơi chốn + V + 着 + Số từ + Lượng từ + Danh từ."], zh: ["结构：地点 + V + 着 + 数词 + 量词 + 名词。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                    { type: 'During', description: { en: ["Review pronunciation and grammar.", "Learn new vocabulary and practice dialogues."], vi: ["Ôn tập phát âm và ngữ pháp.", "Học từ vựng mới và thực hành hội thoại."], zh: ["复习发音和语法。", "学习新词汇并练习对话。"] } },
                    { type: 'Wrap-up', description: { en: ["Group activity: Describe the location of objects.", "Assign homework."], vi: ["Hoạt động nhóm: Miêu tả vị trí của đồ vật.", "Dặn dò học bài cũ."], zh: ["小组活动：描述物体的位置。", "布置作业。"] } },
                ]
            },
            {
                id: 1802,
                day: 6,
                title: { en: "Modal Verb '会'", vi: "Trợ động từ '会'", zh: "能愿动词“会”" },
                aims: {
                    en: ["Learn to use the modal verb '会' (will, can).", "Memorize new vocabulary."],
                    vi: ["Học sinh biết sử dụng trợ động từ 会.", "Ghi nhớ từ vựng."],
                    zh: ["学会使用能愿动词“会”。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '新鲜', pinyin: 'xīnxiān', vietnamese: 'tươi' },
                    { chinese: '甜', pinyin: 'tián', vietnamese: 'ngọt' },
                    { chinese: '只', pinyin: 'zhǐ', vietnamese: 'chỉ' },
                    { chinese: '放', pinyin: 'fàng', vietnamese: 'đặt, để' },
                    { chinese: '饮料', pinyin: 'yǐnliào', vietnamese: 'đồ uống' },
                    { chinese: '或者', pinyin: 'huòzhě', vietnamese: 'hoặc là (câu trần thuật)' },
                    { chinese: '舒服', pinyin: 'shūfu', vietnamese: 'thoải mái' },
                    { chinese: '花', pinyin: 'huā', vietnamese: 'hoa' },
                    { chinese: '绿', pinyin: 'lǜ', vietnamese: 'màu xanh lá' },
                ],
                grammar: [
                    { title: { en: "Modal Verb '会' (huì)", vi: "Trợ động từ 会", zh: "能愿动词“会”" }, explanation: { en: ["Indicates a future possibility ('will') or a learned skill ('can')."], vi: ["Chỉ khả năng trong tương lai ('sẽ') hoặc một kỹ năng đã học ('biết')."], zh: ["表示将来的可能性（“会”）或学到的技能（“能”）。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Review old material (vocabulary, grammar)."], vi: ["Kiểm tra bài cũ (từ vựng, ngữ pháp)."], zh: ["复习旧知识（词汇、语法）。"] } },
                    { type: 'During', description: { en: ["Review pronunciation.", "Learn new vocabulary, dialogue, and grammar."], vi: ["Ôn tập: Từ vựng + pinyin; Ngữ pháp + nghe nói.", "Bài mới: Từ vựng, Đoạn thoại, Ngữ pháp."], zh: ["复习：词汇+拼音；语法+口语。", "新课：词汇、对话、语法。"] } },
                    { type: 'Wrap-up', description: { en: ["Answer questions about the dialogue.", "Do exercises from page 41, 42.", "Assign homework: workbook."], vi: ["Trả lời các câu hỏi về đoạn thoại.", "Làm và sửa bài tập trang 41, 42.", "Dặn dò, BTVN: sách bài tập."], zh: ["回答对话问题。", "完成并订正41, 42页的练习。", "布置作业：练习册。"] } },
                ]
            }
        ]
      },
       {
        id: 19,
        title: { en: 'Unit 4: She always smiles when she talks', vi: 'Bài 4: Cô ấy luôn cười khi nói chuyện', zh: '第四单元: 她总是笑着说话' },
        lessons: [
            {
                id: 1901,
                day: 7,
                title: { en: "The '又...又...' structure and 'V1+着...V2'", vi: "Cấu trúc '又...又...' và 'V1+着...V2'", zh: "“又...又...”结构和“V1+着...V2”" },
                aims: {
                    en: ["Learn to use the '又...又...' structure to describe multiple qualities.", "Use the 'V1+着...V2' structure to describe simultaneous actions.", "Memorize new vocabulary."],
                    vi: ["Học sinh biết sử dụng cấu trúc 又...又... khi miêu tả.", "Biết cách dùng cấu trúc miêu tả với từ 着.", "Ghi nhớ từ vựng."],
                    zh: ["学会使用“又...又...”结构描述多个特质。", "学会使用“V1+着...V2”结构描述同时进行的动作。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '比赛', pinyin: 'bǐsài', vietnamese: 'cuộc thi, trận đấu' },
                    { chinese: '照片', pinyin: 'zhàopiàn', vietnamese: 'ảnh' },
                    { chinese: '年级', pinyin: 'niánjí', vietnamese: 'lớp, năm học' },
                    { chinese: '又', pinyin: 'yòu', vietnamese: 'lại, vừa' },
                    { chinese: '聪明', pinyin: 'cōngming', vietnamese: 'thông minh' },
                    { chinese: '热情', pinyin: 'rèqíng', vietnamese: 'nhiệt tình' },
                    { chinese: '努力', pinyin: 'nǔlì', vietnamese: 'nỗ lực' },
                    { chinese: '总是', pinyin: 'zǒngshì', vietnamese: 'luôn luôn' },
                    { chinese: '回答', pinyin: 'huídá', vietnamese: 'trả lời' },
                    { chinese: '站', pinyin: 'zhàn', vietnamese: 'đứng' },
                    { chinese: '饿', pinyin: 'è', vietnamese: 'đói' },
                    { chinese: '超市', pinyin: 'chāoshì', vietnamese: 'siêu thị' },
                    { chinese: '蛋糕', pinyin: 'dàngāo', vietnamese: 'bánh ngọt' },
                    { chinese: '年轻', pinyin: 'niánqīng', vietnamese: 'trẻ' },
                    { chinese: '认真', pinyin: 'rènzhēn', vietnamese: 'nghiêm túc' },
                    { chinese: '客人', pinyin: 'kèrén', vietnamese: 'khách' },
                    { chinese: '小明', pinyin: 'Xiǎo Míng', vietnamese: 'Tiểu Minh' },
                    { chinese: '马可', pinyin: 'Mǎ Kě', vietnamese: 'Marco' },
                    { chinese: '李小美', pinyin: 'Lǐ Xiǎoměi', vietnamese: 'Lý Tiểu Mỹ' },
                ],
                grammar: [
                    { title: { en: "Structure '又...又...' (yòu...yòu...)", vi: "Cấu trúc 又...又...", zh: "“又...又...”结构" }, explanation: { en: ["Used to connect two adjectives or verbs, indicating that two qualities or actions coexist. Structure: 又 + Adj/V + 又 + Adj/V."], vi: ["Dùng để nối hai tính từ hoặc động từ, chỉ hai phẩm chất hoặc hành động cùng tồn tại. Cấu trúc: 又 + Adj/V + 又 + Adj/V."], zh: ["用于连接两个形容词或动词，表示两种品质或动作并存。结构：又 + 形容词/动词 + 又 + 形容词/动词。"] }},
                    { title: { en: "Structure 'V1+着(+O1) + V2(+O2)'", vi: "Cấu trúc V1+着(+O1) + V2(+O2)", zh: "“V1+着(+O1) + V2(+O2)”结构" }, explanation: { en: ["Indicates that the second action occurs while the first action is in progress."], vi: ["Chỉ hành động thứ hai xảy ra trong khi hành động thứ nhất đang diễn ra."], zh: ["表示第二个动作在第一个动作进行中发生。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Review old material."], vi: ["Kiểm tra bài cũ (từ vựng, ngữ pháp)."], zh: ["复习旧知识。"] } },
                    { type: 'During', description: { en: ["Review pronunciation.", "Learn new vocabulary, dialogue, and grammar."], vi: ["Ôn tập: Từ vựng + pinyin; Ngữ pháp + nghe nói.", "Bài mới: Từ vựng, Đoạn thoại, Ngữ pháp."], zh: ["复习：词汇+拼音；语法+口语。", "新课：词汇、对话、语法。"] } },
                    { type: 'Wrap-up', description: { en: ["Answer questions about the dialogue.", "Do exercises from page 49, 50.", "Homework: exercise 1 on page 51."], vi: ["Trả lời các câu hỏi về đoạn thoại.", "Làm và sửa bài tập trang 49, 50.", "Dặn dò, BTVN: bài 1 trang 51."], zh: ["回答对话问题。", "完成并订正49, 50页的练习。", "作业：第51页练习1。"] } },
                ]
            }
        ]
      },
      {
        id: 20,
        title: { en: 'Unit 5: I\'ve been getting more and more...', vi: 'Bài 5: Gần đây tôi ngày càng...', zh: '第五单元: 我最近越来越...' },
        lessons: [
            {
                id: 2001,
                day: 8,
                title: { en: "Particle '了' for change & '越来越'", vi: "Trợ từ '了' chỉ sự thay đổi & '越来越'", zh: "助词“了”表变化和“越来越”" },
                aims: {
                    en: ["Use the particle '了' to indicate a change of state.", "Use the '越来越' structure.", "Memorize new vocabulary."],
                    vi: ["Học sinh biết sử dụng trợ từ 了 để diễn tả sự thay đổi.", "Sử dụng được cấu trúc 越来越.", "Ghi nhớ từ vựng."],
                    zh: ["学会用助词“了”表示状态变化。", "学会使用“越来越”结构。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '发烧', pinyin: 'fāshāo', vietnamese: 'sốt' },
                    { chinese: '为', pinyin: 'wèi', vietnamese: 'cho, vì' },
                    { chinese: '照顾', pinyin: 'zhàogù', vietnamese: 'chăm sóc' },
                    { chinese: '用', pinyin: 'yòng', vietnamese: 'dùng' },
                    { chinese: '感冒', pinyin: 'gǎnmào', vietnamese: 'cảm cúm' },
                    { chinese: '季节', pinyin: 'jìjié', vietnamese: 'mùa' },
                    { chinese: '当然', pinyin: 'dāngrán', vietnamese: 'đương nhiên' },
                    { chinese: '春天', pinyin: 'chūntiān', vietnamese: 'mùa xuân' },
                    { chinese: '草', pinyin: 'cǎo', vietnamese: 'cỏ' },
                    { chinese: '夏天', pinyin: 'xiàtiān', vietnamese: 'mùa hè' },
                    { chinese: '裙子', pinyin: 'qúnzi', vietnamese: 'váy' },
                    { chinese: '最近', pinyin: 'zuìjìn', vietnamese: 'gần đây' },
                    { chinese: '越', pinyin: 'yuè', vietnamese: 'càng' },
                ],
                grammar: [
                    { title: { en: "Particle '了' indicating change of state", vi: "Trợ từ 了 chỉ sự thay đổi", zh: "助词“了”表示状态变化" }, explanation: { en: ["Indicates a new situation or a change has occurred."], vi: ["Chỉ một tình huống mới hoặc một sự thay đổi đã xảy ra."], zh: ["表示新情况或变化的发生。"] }},
                    { title: { en: "Structure '越来越...' (yuèláiyuè...)", vi: "Cấu trúc 越来越...", zh: "“越来越...”结构" }, explanation: { en: ["Means 'more and more...', indicating a gradual change over time. Structure: 越来越 + Adj/V."], vi: ["Có nghĩa là 'ngày càng...', chỉ sự thay đổi dần dần theo thời gian. Cấu trúc: 越来越 + Adj/V."], zh: ["意思是“越来越...”，表示随时间逐渐变化。结构：越来越 + 形容词/动词。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                    { type: 'During', description: { en: ["Review pronunciation.", "Learn new vocabulary, dialogue, and grammar."], vi: ["Ôn tập: Từ vựng + pinyin; Ngữ pháp + nghe nói.", "Bài mới: Từ vựng, Đoạn thoại, Ngữ pháp."], zh: ["复习：词汇+拼音；语法+口语。", "新课：词汇、对话、语法。"] } },
                    { type: 'Wrap-up', description: { en: ["Do exercises from page 58, 59.", "Group activity on page 60.", "Assign homework: workbook."], vi: ["Làm và sửa bài tập trang 58, 59.", "Hoạt động nhóm trang 60.", "Dặn dò, BTVN: sách bài tập."], zh: ["完成并订正58, 59页的练习。", "进行60页的小组活动。", "布置作业：练习册。"] } },
                ]
            }
        ]
      },
      {
        id: 21,
        title: { en: 'Unit 6: Why did it suddenly disappear?', vi: 'Bài 6: Sao đột nhiên không tìm thấy nữa?', zh: '第六单元: 怎么突然找不到了呢' },
        lessons: [
            {
                id: 2101,
                day: 9,
                title: { en: "Location questions with '呢' and '刚' vs '刚才'", vi: "Câu hỏi vị trí với '呢' và '刚' vs '刚才'", zh: "用“呢”提问位置和“刚”与“刚才”" },
                aims: {
                    en: ["Use '呢' to ask about location.", "Differentiate between '刚' and '刚才'.", "Memorize vocabulary."],
                    vi: ["Biết sử dụng 呢 để hỏi vị trí.", "Nhận biết sự giống và khác nhau giữa 刚 và 刚才.", "Ghi nhớ từ vựng."],
                    zh: ["学会用“呢”提问位置。", "区分“刚”和“刚才”。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '眼镜', pinyin: 'yǎnjìng', vietnamese: 'kính mắt' },
                    { chinese: '突然', pinyin: 'tūrán', vietnamese: 'đột nhiên' },
                    { chinese: '离开', pinyin: 'líkāi', vietnamese: 'rời khỏi' },
                    { chinese: '清楚', pinyin: 'qīngchu', vietnamese: 'rõ ràng' },
                    { chinese: '刚才', pinyin: 'gāngcái', vietnamese: 'vừa nãy' },
                    { chinese: '帮忙', pinyin: 'bāngmáng', vietnamese: 'giúp đỡ' },
                    { chinese: '特别', pinyin: 'tèbié', vietnamese: 'đặc biệt' },
                    { chinese: '讲', pinyin: 'jiǎng', vietnamese: 'giảng, nói' },
                    { chinese: '明白', pinyin: 'míngbai', vietnamese: 'hiểu' },
                    { chinese: '锻炼', pinyin: 'duànliàn', vietnamese: 'rèn luyện' },
                ],
                grammar: [
                    { title: { en: "Using '呢' to ask about location", vi: "Cấu trúc dùng để hỏi vị trí", zh: "用“呢”提问位置的结构" }, explanation: { en: ["Structure: Noun + 呢? Asks 'Where is...?'. Eg. 我的眼镜呢？ (Wǒ de yǎnjìng ne?) - Where are my glasses?"], vi: ["Cấu trúc: Danh từ + 呢? Dùng để hỏi '... ở đâu?'. Vd. 我的眼镜呢？ - Kính của tôi đâu?"], zh: ["结构：名词 + 呢？ 问“...在哪里？”。例如：我的眼镜呢？"] }},
                    { title: { en: "'刚' (gāng) vs '刚才' (gāngcái)", vi: "刚 và 刚才", zh: "“刚”与“刚才”" }, explanation: { en: ["'刚才' is a noun referring to the time just before now. '刚' is an adverb indicating an action that just happened recently."], vi: ["'刚才' là danh từ chỉ thời gian ngay trước lúc nói. '刚' là phó từ chỉ hành động vừa mới xảy ra."], zh: ["“刚才”是名词，指刚才的时间。“刚”是副词，指刚刚发生的动作。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                    { type: 'Wrap-up', description: { en: ["Praise interactive students.", "Homework: workbook."], vi: ["Tuyên dương bạn được nhiều điểm tương tác nhất.", "Dặn dò, BTVN: sách bài tập."], zh: ["表扬互动积极的学生。", "作业：练习册。"] } },
                ]
            },
            {
                id: 2102,
                day: 10,
                title: { en: "Complement of Potential '得/不'", vi: "Bổ ngữ chỉ khả năng '得/不'", zh: "可能补语“得/不”" },
                aims: {
                    en: ["Learn to use the complement of potential with '得' and '不'.", "Memorize new vocabulary."],
                    vi: ["Học sinh biết sử dụng bổ ngữ chỉ khả năng 得.", "Ghi nhớ từ vựng."],
                    zh: ["学会使用可能补语“得”和“不”。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '音乐', pinyin: 'yīnyuè', vietnamese: 'âm nhạc' },
                    { chinese: '公园', pinyin: 'gōngyuán', vietnamese: 'công viên' },
                    { chinese: '聊天(儿)', pinyin: 'liáotiān(r)', vietnamese: 'trò chuyện' },
                    { chinese: '睡着', pinyin: 'shuìzháo', vietnamese: 'ngủ thiếp đi' },
                    { chinese: '更', pinyin: 'gèng', vietnamese: 'càng' },
                ],
                grammar: [
                    { title: { en: "Complement of Potential", vi: "Bổ ngữ chỉ khả năng", zh: "可能补语" }, explanation: { en: ["Indicates whether an action is possible or not. Structure: V + 得/不 + Complement."], vi: ["Chỉ hành động có thể thực hiện được hay không. Cấu trúc: V + 得/不 + Bổ ngữ."], zh: ["表示动作是否可能。结构：V + 得/不 + 补语。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                    { type: 'Wrap-up', description: { en: ["Do exercises from page 67, 68.", "Homework: workbook."], vi: ["Làm và sửa bài tập trang 67, 68.", "Dặn dò, BTVN: sách bài tập."], zh: ["完成并订正67, 68页的练习。", "作业：练习册。"] } },
                ]
            }
        ]
      },
       {
        id: 22,
        title: { en: 'Unit 7: I have known her for five years', vi: 'Bài 7: Tôi và cô ấy đã quen nhau 5 năm', zh: '第七单元: 我跟她都认识五年了' },
        lessons: [
            {
                id: 2201,
                day: 11,
                title: { en: "Expressing duration and interest", vi: "Diễn tả khoảng thời gian và sự hứng thú", zh: "表达持续时间和兴趣" },
                aims: {
                    en: ["Learn to express the duration of an action.", "Learn to express interest in something.", "Memorize vocabulary."],
                    vi: ["Học sinh áp dụng được cách diễn tả khoảng thời gian.", "Biết cách diễn tả sự hứng thú.", "Ghi nhớ từ vựng."],
                    zh: ["学会表达动作的持续时间。", "学会表达对某事的兴趣。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '同事', pinyin: 'tóngshì', vietnamese: 'đồng nghiệp' },
                    { chinese: '以前', pinyin: 'yǐqián', vietnamese: 'trước đây' },
                    { chinese: '银行', pinyin: 'yínháng', vietnamese: 'ngân hàng' },
                    { chinese: '久', pinyin: 'jiǔ', vietnamese: 'lâu' },
                    { chinese: '感兴趣', pinyin: 'gǎn xìngqù', vietnamese: 'có hứng thú' },
                ],
                grammar: [
                    { title: { en: "Expressing Duration", vi: "Cách diễn tả khoảng thời gian", zh: "表达持续时间" }, explanation: { en: ["Structure: S + V + 了 + Duration + O or S + V + O + V + 了 + Duration."], vi: ["Cấu trúc: S + V + 了 + Khoảng thời gian + O hoặc S + V + O + V + 了 + Khoảng thời gian."], zh: ["结构：S + V + 了 + 时长 + O 或 S + V + O + V + 了 + 时长。"] }},
                    { title: { en: "Expressing Interest", vi: "Cách diễn tả sự hứng thú", zh: "表达兴趣" }, explanation: { en: ["Affirmative: 对...感兴趣 / 有兴趣 (duì...gǎn xìngqù / yǒu xìngqù). Negative: 对...不感兴趣 / 没有兴趣."], vi: ["Khẳng định: 对...感兴趣 / 有兴趣. Phủ định: 对...不感兴趣 / 没有兴趣."], zh: ["肯定：对...感兴趣 / 有兴趣。否定：对...不感兴趣 / 没有兴趣。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                    { type: 'Wrap-up', description: { en: ["Homework: Write 3-5 sentences describing an interest (What is it? When did it start? How long has it been? Why?)."], vi: ["Dặn dò, BTVN: viết 3-5 câu để miêu tả về một sở thích, sự hứng thú với điều gì đó (Hứng thú với điều gì? Bắt đầu hứng thú từ khi nào? Đã kéo dài bao lâu? Lí do?)."], zh: ["作业：写3-5句话描述一个兴趣（是什么？何时开始？多久了？为什么？）。"] } },
                ]
            },
            {
                id: 2202,
                day: 12,
                title: { en: "Expressing time with 半, 刻, 差", vi: "Diễn tả thời gian với 半, 刻, 差", zh: "用半、刻、差表达时间" },
                aims: {
                    en: ["Learn to tell time using '半' (half), '刻' (quarter), and '差' (short of).", "Memorize vocabulary."],
                    vi: ["Học sinh biết cách diễn đạt thời gian ở các mốc khác nhau.", "Ghi nhớ từ vựng."],
                    zh: ["学会用“半”、“刻”、“差”报时。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '结婚', pinyin: 'jiéhūn', vietnamese: 'kết hôn' },
                    { chinese: '欢迎', pinyin: 'huānyíng', vietnamese: 'chào mừng' },
                    { chinese: '迟到', pinyin: 'chídào', vietnamese: 'đến muộn' },
                    { chinese: '半', pinyin: 'bàn', vietnamese: 'nửa, rưỡi' },
                    { chinese: '接', pinyin: 'jiē', vietnamese: 'đón' },
                    { chinese: '刻', pinyin: 'kè', vietnamese: 'khắc (15 phút)' },
                    { chinese: '差', pinyin: 'chà', vietnamese: 'kém' },
                ],
                grammar: [
                    { title: { en: "Telling time with 半, 刻, 差", vi: "Cách diễn tả thời gian với 半, 刻, 差", zh: "用半、刻、差报时" }, explanation: { en: ["'半' means half an hour (e.g., 两点半 - 2:30). '刻' means a quarter of an hour (e.g., 三点一刻 - 3:15). '差' means 'short of' or 'to' (e.g., 差五分八点 - 7:55)."], vi: ["'半' là nửa giờ (ví dụ: 两点半 - 2:30). '刻' là 15 phút (ví dụ: 三点一刻 - 3:15). '差' là kém (ví dụ: 差五分八点 - 8 giờ kém 5)."], zh: ["“半”指半小时（例如：两点半）。“刻”指一刻钟（例如：三点一刻）。“差”指“差一点”（例如：差五分八点）。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                    { type: 'Wrap-up', description: { en: ["Do exercises from page 76, 77.", "Homework: Create 3-5 sentences using the new time expressions with 半, 刻, or 差."], vi: ["Làm và sửa bài tập trang 76, 77.", "Dặn dò, BTVN: đặt 3-5 câu có sử dụng cách diễn tả thời gian với 半, 刻 hoặc 差."], zh: ["完成并订正76, 77页的练习。", "作业：用新的时间表达方式(半, 刻, 差)造3-5个句子。"] } },
                ]
            }
        ]
      },
      {
        id: 23,
        title: { en: 'Unit 8: I will go wherever you go', vi: 'Bài 8: Bạn đi đâu tôi đi đó', zh: '第八单元: 你去哪儿我就去哪儿' },
        lessons: [
            {
                id: 2301,
                day: 13,
                title: { en: "'又' vs '再'", vi: "'又' và '再'", zh: "“又”与“再”" },
                aims: {
                    en: ["Differentiate the usage of '又' and '再'.", "Memorize vocabulary."],
                    vi: ["Học sinh nhận biết cách dùng của 又 và 再.", "Ghi nhớ từ vựng."],
                    zh: ["区分“又”和“再”的用法。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '又', pinyin: 'yòu', vietnamese: 'lại' },
                    { chinese: '满意', pinyin: 'mǎnyì', vietnamese: 'hài lòng' },
                    { chinese: '电梯', pinyin: 'diàntī', vietnamese: 'thang máy' },
                    { chinese: '层', pinyin: 'céng', vietnamese: 'tầng' },
                    { chinese: '害怕', pinyin: 'hàipà', vietnamese: 'sợ hãi' },
                    { chinese: '熊猫', pinyin: 'xióngmāo', vietnamese: 'gấu trúc' },
                    { chinese: '见面', pinyin: 'jiànmiàn', vietnamese: 'gặp mặt' },
                ],
                grammar: [
                    { title: { en: "'又' (yòu) vs '再' (zài)", vi: "又 và 再", zh: "“又”与“再”" }, explanation: { en: ["'又' refers to the repetition of an action that has already happened.", "'再' refers to the repetition of an action that will happen in the future."], vi: ["'又' chỉ sự lặp lại của một hành động đã xảy ra.", "'再' chỉ sự lặp lại của một hành động sẽ xảy ra trong tương lai."], zh: ["“又”指已经发生的动作的重复。", "“再”指将来要发生的动作的重复。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Students read their homework aloud for the class to guess the time mentioned."], vi: ["Chọn 1 vài học sinh đọc phần bài tập về nhà đã chuẩn bị để cả lớp đoán thời gian được nhắc đến trong câu đó."], zh: ["让几个学生朗读作业，全班猜句子中提到的时间。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                    { type: 'Wrap-up', description: { en: ["Activity: Teacher gives 5 sentences for students to fill in with '又' or '再'.", "Homework: workbook."], vi: ["Hoạt động: giáo viên cho 5 câu bất kỳ để học sinh điền 又 hoặc 再 cho phù hợp.", "Dặn dò, BTVN: sách bài tập."], zh: ["活动：老师给出5个句子，让学生填入“又”或“再”。", "作业：练习册。"] } },
                ]
            },
            {
                id: 2302,
                day: 14,
                title: { en: "Flexible use of interrogative pronouns", vi: "Sử dụng linh hoạt đại từ nghi vấn", zh: "疑问代词的灵活使用" },
                aims: {
                    en: ["Learn to use interrogative pronouns flexibly to mean 'anyone', 'anything', etc.", "Memorize vocabulary."],
                    vi: ["Học sinh biết cách sử dụng linh hoạt đại từ nghi vấn để diễn đạt.", "Ghi nhớ từ vựng."],
                    zh: ["学会灵活使用疑问代词表示“任何人”、“任何事”等。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '安静', pinyin: 'ānjìng', vietnamese: 'yên tĩnh' },
                    { chinese: '可乐', pinyin: 'kělè', vietnamese: 'Coca-cola' },
                    { chinese: '一会儿', pinyin: 'yíhuìr', vietnamese: 'một lát' },
                    { chinese: '马上', pinyin: 'mǎshàng', vietnamese: 'ngay lập tức' },
                    { chinese: '洗手间', pinyin: 'xǐshǒujiān', vietnamese: 'nhà vệ sinh' },
                    { chinese: '老', pinyin: 'lǎo', vietnamese: 'già' },
                    { chinese: '几乎', pinyin: 'jīhū', vietnamese: 'hầu như' },
                    { chinese: '变化', pinyin: 'biànhuà', vietnamese: 'thay đổi' },
                    { chinese: '健康', pinyin: 'jiànkāng', vietnamese: 'khỏe mạnh' },
                    { chinese: '重要', pinyin: 'zhòngyào', vietnamese: 'quan trọng' },
                ],
                grammar: [
                    { title: { en: "Flexible use of interrogative pronouns", vi: "Đại từ nghi vấn được sử dụng linh hoạt", zh: "疑问代词的灵活使用" }, explanation: { en: ["Interrogative pronouns (谁, 什么, 哪儿) can be used to refer to anybody, anything, or anywhere when used in pairs in a sentence. E.g., 你去哪儿，我就去哪儿。(I'll go wherever you go.)"], vi: ["Đại từ nghi vấn (谁, 什么, 哪儿) có thể được dùng để chỉ bất kỳ ai, bất cứ điều gì, hoặc bất cứ đâu khi được dùng thành cặp trong câu. Vd. 你去哪儿，我就去哪儿。(Bạn đi đâu, tôi đi đó.)"], zh: ["疑问代词（谁、什么、哪儿）在句子中成对使用时，可以指任何人、任何事、任何地方。例如：你去哪儿，我就去哪儿。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                    { type: 'Wrap-up', description: { en: ["Do exercises from page 84, 85.", "Homework: Create 3-5 sentences with resultative complements."], vi: ["Làm và sửa bài tập trang 84, 85.", "Dặn dò, BTVN: đặt 3-5 câu với bổ ngữ chỉ kết quả."], zh: ["完成并订正84, 85页的练习。", "作业：用结果补语造3-5个句子。"] } },
                ]
            }
        ]
      },
      {
        id: 24,
        title: { en: 'Unit 9: She speaks Chinese as well as a native', vi: 'Bài 9: Tiếng Hán của cô ấy nói giỏi như người Trung Quốc', zh: '第九单元: 她的汉语说得跟中国人一样好' },
        lessons: [
            {
                id: 2401,
                day: 15,
                title: { en: "Comparison with '跟...一样'", vi: "So sánh với '跟...一样'", zh: "用“跟...一样”比较" },
                aims: {
                    en: ["Learn to make comparisons with the '跟...一样' structure.", "Memorize vocabulary."],
                    vi: ["Học sinh biết cách so sánh với cấu trúc 跟.", "Ghi nhớ từ vựng và bộ."],
                    zh: ["学会用“跟...一样”结构进行比较。", "记住生词和部首。"]
                },
                vocabulary: [
                    { chinese: '中文', pinyin: 'Zhōngwén', vietnamese: 'tiếng Trung' },
                    { chinese: '班', pinyin: 'bān', vietnamese: 'lớp' },
                    { chinese: '一样', pinyin: 'yíyàng', vietnamese: 'giống nhau' },
                    { chinese: '最后', pinyin: 'zuìhòu', vietnamese: 'cuối cùng' },
                    { chinese: '放心', pinyin: 'fàngxīn', vietnamese: 'yên tâm' },
                    { chinese: '一定', pinyin: 'yídìng', vietnamese: 'nhất định' },
                    { chinese: '大山', pinyin: 'Dàshān', vietnamese: 'Đại Sơn' },
                    { chinese: '李静', pinyin: 'Lǐ Jìng', vietnamese: 'Lý Tĩnh' },
                ],
                grammar: [
                    { title: { en: "Comparison Structure with '跟'", vi: "Cấu trúc so sánh với '跟'", zh: "用“跟”的比较结构" }, explanation: { en: ["Structure: A 跟 B 一样 (+ Adj). Means 'A is the same as B'."], vi: ["Cấu trúc: A 跟 B 一样 (+ Adj). Có nghĩa là 'A giống như B'."], zh: ["结构：A 跟 B 一样 (+ 形容词)。意思是“A和B一样”。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                    { type: 'Wrap-up', description: { en: ["Acknowledge interactive students.", "Homework: Activity 2 on page 95."], vi: ["Tuyên dương bạn được nhiều điểm tương tác nhất qua các hoạt động.", "Dặn dò, BTVN: hoạt động 2 trang 95."], zh: ["表扬互动积极的学生。", "作业：第95页活动2。"] } },
                ]
            },
            {
                id: 2402,
                day: 16,
                title: { en: "The '越A越B' structure", vi: "Cấu trúc '越A越B'", zh: "“越A越B”结构" },
                aims: {
                    en: ["Learn to use the '越A越B' structure.", "Memorize vocabulary."],
                    vi: ["Học sinh biết cách dùng cấu trúc 越A越B để diễn đạt.", "Ghi nhớ từ vựng."],
                    zh: ["学会使用“越A越B”结构。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '担心', pinyin: 'dānxīn', vietnamese: 'lo lắng' },
                    { chinese: '比较', pinyin: 'bǐjiào', vietnamese: 'so sánh, tương đối' },
                    { chinese: '了解', pinyin: 'liǎojiě', vietnamese: 'hiểu rõ' },
                    { chinese: '先', pinyin: 'xiān', vietnamese: 'trước' },
                    { chinese: '中间', pinyin: 'zhōngjiān', vietnamese: 'ở giữa' },
                    { chinese: '参加', pinyin: 'cānjiā', vietnamese: 'tham gia' },
                    { chinese: '影响', pinyin: 'yǐngxiǎng', vietnamese: 'ảnh hưởng' },
                ],
                grammar: [
                    { title: { en: "Structure '越A越B'", vi: "Cấu trúc 越A越B", zh: "“越A越B”结构" }, explanation: { en: ["Means 'the more A, the more B'. Shows that the degree of B changes with the degree of A."], vi: ["Có nghĩa là 'càng A, càng B'. Cho thấy mức độ của B thay đổi theo mức độ của A."], zh: ["意思是“越A越B”。表示B的程度随A的程度而变化。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                    { type: 'Wrap-up', description: { en: ["Do exercises from page 92, 93.", "Homework: Create 3-5 sentences with the '越A越B' structure."], vi: ["Làm và sửa bài tập trang 92, 93.", "Dặn dò, BTVN: đặt 3-5 câu có sử dụng cấu trúc 越A越B."], zh: ["完成并订正92, 93页的练习。", "作业：用“越A越B”结构造3-5个句子。"] } },
                ]
            }
        ]
      },
      {
        id: 25,
        title: { en: 'Unit 10: Math is much harder than history', vi: 'Bài 10: Toán khó hơn Lịch sử nhiều', zh: '第十单元: 数学比历史难多了' },
        lessons: [
            {
                id: 2501,
                day: 17,
                title: { en: "Comparison with '比' (2)", vi: "So sánh với '比' (2)", zh: "用“比”比较(2)" },
                aims: {
                    en: ["Learn more complex comparison structures with '比'.", "Memorize vocabulary."],
                    vi: ["Học sinh biết cách sử dụng ngữ pháp so sánh để diễn đạt.", "Ghi nhớ từ vựng."],
                    zh: ["学习更复杂的“比”字句比较结构。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '个子', pinyin: 'gèzi', vietnamese: 'vóc dáng' },
                    { chinese: '矮', pinyin: 'ǎi', vietnamese: 'thấp, lùn' },
                    { chinese: '历史', pinyin: 'lìshǐ', vietnamese: 'lịch sử' },
                    { chinese: '体育', pinyin: 'tǐyù', vietnamese: 'thể dục' },
                    { chinese: '数学', pinyin: 'shùxué', vietnamese: 'toán học' },
                ],
                grammar: [
                    { title: { en: "Comparison Structure (2)", vi: "Cấu trúc so sánh (2)", zh: "比较结构(2)" }, explanation: { en: ["A 比 B + Adj + 一点儿/一些/得多/多了.", "A 没有 B (+这么/那么) + Adj."], vi: ["A 比 B + Adj + 一点儿/一些/得多/多了.", "A 没有 B (+这么/那么) + Adj."], zh: ["A 比 B + 形容词 + 一点儿/一些/得多/多了。", "A 没有 B (+这么/那么) + 形容词。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                    { type: 'Wrap-up', description: { en: ["Group activity 2: page 104.", "Homework: review."], vi: ["Hoạt động nhóm 2: trang 104.", "Dặn dò học bài cũ."], zh: ["小组活动2：第104页。", "作业：复习。"] } },
                ]
            },
            {
                id: 2502,
                day: 18,
                title: { en: "Expressing approximate numbers (1)", vi: "Diễn tả số ước lượng (1)", zh: "表达约数(1)" },
                aims: {
                    en: ["Learn how to express approximate numbers.", "Memorize vocabulary."],
                    vi: ["Học sinh biết cách sử dụng số ước lượng.", "Ghi nhớ từ vựng."],
                    zh: ["学会表达约数。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '方便', pinyin: 'fāngbiàn', vietnamese: 'thuận tiện' },
                    { chinese: '自行车', pinyin: 'zìxíngchē', vietnamese: 'xe đạp' },
                    { chinese: '骑', pinyin: 'qí', vietnamese: 'cưỡi, đi (xe)' },
                    { chinese: '旧', pinyin: 'jiù', vietnamese: 'cũ' },
                    { chinese: '换', pinyin: 'huàn', vietnamese: 'đổi' },
                    { chinese: '地方', pinyin: 'dìfang', vietnamese: 'nơi, chỗ' },
                    { chinese: '中介', pinyin: 'zhōngjiè', vietnamese: 'môi giới' },
                    { chinese: '主要', pinyin: 'zhǔyào', vietnamese: 'chủ yếu' },
                    { chinese: '环境', pinyin: 'huánjìng', vietnamese: 'môi trường' },
                    { chinese: '附近', pinyin: 'fùjìn', vietnamese: 'gần đây' },
                ],
                grammar: [
                    { title: { en: "Expressing Approximate Numbers (1)", vi: "Cách diễn tả số ước lượng (1)", zh: "表达约数(1)" }, explanation: { en: ["Using two consecutive numbers, or using 多, 几, etc."], vi: ["Dùng hai số liền nhau, hoặc dùng 多, 几, ..."], zh: ["使用两个连续的数字，或使用多、几等。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Review comparison structures."], vi: ["Ôn cấu trúc so sánh."], zh: ["复习比较结构。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                    { type: 'Wrap-up', description: { en: ["Do exercises from page 101, 102.", "Homework: Create 3 sentences with approximate numbers and 2 sentences with comparison structures."], vi: ["Làm và sửa bài tập trang 101, 102.", "Dặn dò, BTVN: đặt 3 câu với số ước lượng, đặt 2 câu với cấu trúc so sánh."], zh: ["完成并订正101, 102页的练习。", "作业：用约数造3个句子，用比较结构造2个句子。"] } },
                ]
            }
        ]
      },
      {
        id: 26,
        title: { en: "Unit 11: Don't forget to turn off the air conditioner", vi: 'Bài 11: Đừng quên tắt điều hòa', zh: '第十一单元: 别忘了把空调关了' },
        lessons: [
            {
                id: 2601,
                day: 19,
                title: { en: "The '把' sentence (1)", vi: "Câu có từ '把' (1)", zh: "“把”字句(1)" },
                aims: {
                    en: ["Learn how to use the '把' sentence.", "Learn how to express approximate numbers with '左右'.", "Memorize vocabulary."],
                    vi: ["Học sinh biết cách sử dụng câu có từ 把.", "Biết cách dùng số ước lượng.", "Ghi nhớ từ vựng và bộ."],
                    zh: ["学会使用“把”字句。", "学会用“左右”表达约数。", "记住生词和部首。"]
                },
                vocabulary: [
                    { chinese: '图书馆', pinyin: 'túshūguǎn', vietnamese: 'thư viện' },
                    { chinese: '借', pinyin: 'jiè', vietnamese: 'mượn, vay' },
                    { chinese: '词典', pinyin: 'cídiǎn', vietnamese: 'từ điển' },
                    { chinese: '还', pinyin: 'huán', vietnamese: 'trả lại' },
                    { chinese: '灯', pinyin: 'dēng', vietnamese: 'đèn' },
                    { chinese: '会议', pinyin: 'huìyì', vietnamese: 'cuộc họp' },
                    { chinese: '结束', pinyin: 'jiéshù', vietnamese: 'kết thúc' },
                    { chinese: '忘记', pinyin: 'wàngjì', vietnamese: 'quên' },
                    { chinese: '空调', pinyin: 'kōngtiáo', vietnamese: 'điều hòa' },
                    { chinese: '关', pinyin: 'guān', vietnamese: 'tắt, đóng' },
                    { chinese: '地铁', pinyin: 'dìtiě', vietnamese: 'tàu điện ngầm' },
                ],
                grammar: [
                    { title: { en: "'把' Sentence (1)", vi: "Câu có từ 把 (1)", zh: "“把”字句(1)" }, explanation: { en: ["Structure: S + 把 + O + V (+...): used to show what happens to the object."], vi: ["Cấu trúc: S + 把 + O + V (+...): dùng để chỉ đối tượng bị tác động như thế nào."], zh: ["结构：S + 把 + O + V (+...)：用于表示宾语发生了什么变化。"] }},
                    { title: { en: "Expressing Approximate Numbers (2): 左右", vi: "Cách diễn tả số ước lượng (2): 左右", zh: "表达约数(2)：左右" }, explanation: { en: ["'左右' (zuǒyòu) is used after a number to indicate approximation, meaning 'around' or 'about'."], vi: ["'左右' (zuǒyòu) được dùng sau một số để chỉ sự ước lượng, có nghĩa là 'khoảng'."], zh: ["“左右”用在数字后表示大概，意思是“大约”。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                    { type: 'Wrap-up', description: { en: ["Acknowledge interactive students.", "Homework: workbook."], vi: ["Tuyên dương bạn được nhiều điểm tương tác nhất.", "Dặn dò, BTVN: sách bài tập."], zh: ["表扬互动积极的学生。", "作业：练习册。"] } },
                ]
            },
            {
                id: 2602,
                day: 20,
                title: { en: "Reviewing '把' sentences", vi: "Ôn tập câu '把'", zh: "复习“把”字句" },
                aims: {
                    en: ["Practice using '把' sentences and expressing approximate numbers.", "Memorize new vocabulary."],
                    vi: ["Học sinh thực hành được với ngữ pháp câu có từ 把 và số ước lượng.", "Ghi nhớ từ vựng."],
                    zh: ["练习使用“把”字句和表达约数。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '双', pinyin: 'shuāng', vietnamese: 'đôi' },
                    { chinese: '筷子', pinyin: 'kuàizi', vietnamese: 'đũa' },
                    { chinese: '啤酒', pinyin: 'píjiǔ', vietnamese: 'bia' },
                    { chinese: '口', pinyin: 'kǒu', vietnamese: 'miệng, miếng' },
                    { chinese: '瓶子', pinyin: 'píngzi', vietnamese: 'cái chai' },
                    { chinese: '笔记本', pinyin: 'bǐjìběn', vietnamese: 'vở ghi, laptop' },
                    { chinese: '电子邮件', pinyin: 'diànzǐ yóujiàn', vietnamese: 'email' },
                    { chinese: '习惯', pinyin: 'xíguàn', vietnamese: 'thói quen' },
                ],
                grammar: [
                    { title: { en: "Review of 2 Grammar Points", vi: "Ôn tập 2 ngữ pháp", zh: "复习两个语法点" }, explanation: { en: ["Review '把' sentences and expressing approximate numbers."], vi: ["Ôn tập câu có từ 把 và số ước lượng."], zh: ["复习“把”字句和约数表达。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Review old material."], vi: ["Kiểm tra bài cũ."], zh: ["复习旧知识。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson: vocabulary and grammar review."], vi: ["Ôn tập.", "Bài mới: Từ vựng và ôn ngữ pháp."], zh: ["复习。", "新课：词汇和语法复习。"] } },
                    { type: 'Wrap-up', description: { en: ["Do exercises from page 110, 111.", "Group activity on page 112, 113.", "Homework: workbook."], vi: ["Làm và sửa bài tập trang 110, 111.", "Hoạt động nhóm trang 112, 113.", "Dặn dò, BTVN: sách bài tập."], zh: ["完成并订正110, 111页的练习。", "小组活动：112, 113页。", "作业：练习册。"] } },
                ]
            }
        ]
      },
      {
        id: 27,
        title: { en: 'Unit 12: Put the important things with me', vi: 'Bài 12: Để đồ quan trọng ở chỗ tôi', zh: '第十二单元: 把重要的东西放在我这儿' },
        lessons: [
            {
                id: 2701,
                day: 21,
                title: { en: "'才' vs '就'", vi: "'才' và '就'", zh: "“才”与“就”" },
                aims: {
                    en: ["Learn the difference between '才' and '就'.", "Memorize vocabulary."],
                    vi: ["Học sinh biết cách sử dụng 才 và 就.", "Ghi nhớ từ vựng."],
                    zh: ["学习“才”和“就”的区别。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '太阳', pinyin: 'tàiyáng', vietnamese: 'mặt trời' },
                    { chinese: '西', pinyin: 'xī', vietnamese: 'phía tây' },
                    { chinese: '生气', pinyin: 'shēngqì', vietnamese: 'tức giận' },
                    { chinese: '行李箱', pinyin: 'xínglixiāng', vietnamese: 'vali' },
                    { chinese: '自己', pinyin: 'zìjǐ', vietnamese: 'bản thân' },
                    { chinese: '包', pinyin: 'bāo', vietnamese: 'túi, bao' },
                ],
                grammar: [
                    { title: { en: "'才' (cái) vs '就' (jiù)", vi: "才 và 就", zh: "“才”与“就”" }, explanation: { en: ["'就' indicates that an action happened early or easily.", "'才' indicates that an action happened late or with difficulty."], vi: ["'就' chỉ hành động xảy ra sớm hoặc dễ dàng.", "'才' chỉ hành động xảy ra muộn hoặc khó khăn."], zh: ["“就”表示动作发生得早或容易。", "“才”表示动作发生得晚或困难。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                    { type: 'Wrap-up', description: { en: ["Acknowledge interactive students.", "Homework: review."], vi: ["Tuyên dương bạn được nhiều điểm tương tác nhất.", "Dặn dò học bài cũ."], zh: ["表扬互动积极的学生。", "作业：复习。"] } },
                ]
            },
            {
                id: 2702,
                day: 22,
                title: { en: "The '把' sentence (2)", vi: "Câu có từ '把' (2)", zh: "“把”字句(2)" },
                aims: {
                    en: ["Continue practicing with '把' sentences.", "Memorize vocabulary."],
                    vi: ["Học sinh biết cách sử dụng câu có từ 把 để diễn đạt.", "Ghi nhớ từ vựng và bộ."],
                    zh: ["继续练习“把”字句。", "记住生词和部首。"]
                },
                vocabulary: [
                    { chinese: '发现', pinyin: 'fāxiàn', vietnamese: 'phát hiện' },
                    { chinese: '护照', pinyin: 'hùzhào', vietnamese: 'hộ chiếu' },
                    { chinese: '起飞', pinyin: 'qǐfēi', vietnamese: 'cất cánh' },
                    { chinese: '司机', pinyin: 'sījī', vietnamese: 'tài xế' },
                    { chinese: '教', pinyin: 'jiāo', vietnamese: 'dạy' },
                    { chinese: '画', pinyin: 'huà', vietnamese: 'vẽ' },
                    { chinese: '需要', pinyin: 'xūyào', vietnamese: 'cần' },
                    { chinese: '黑板', pinyin: 'hēibǎn', vietnamese: 'bảng đen' },
                ],
                grammar: [
                    { title: { en: "'把' Sentence (2)", vi: "Câu có từ 把 (2)", zh: "“把”字句(2)" }, explanation: { en: ["Further examples and practice with the '把' sentence structure."], vi: ["Ví dụ và thực hành thêm với cấu trúc câu có từ 把."], zh: ["“把”字句结构的更多例子和练习。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Review '把' sentences (1)."], vi: ["Ôn lại câu có từ 把 (1)."], zh: ["复习“把”字句(1)。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                    { type: 'Wrap-up', description: { en: ["Do exercises from page 119, 120.", "Group activity: page 121.", "Homework: review."], vi: ["Làm và sửa bài tập trang 119, 120.", "Hoạt động nhóm: trang 121.", "Dặn dò học bài cũ."], zh: ["完成并订正119, 120页的练习。", "小组活动：121页。", "作业：复习。"] } },
                ]
            }
        ]
      },
      {
        id: 28,
        title: { en: "Unit 13: I walked back", vi: "Bài 13: Tôi đi bộ về", zh: "第十三单元: 我是走回来的" },
        lessons: [
            {
                id: 2801,
                day: 23,
                title: { en: "Complex Directional Complements", vi: "Bổ ngữ chỉ phương hướng kết hợp", zh: "复合趋向补语" },
                aims: {
                    en: ["Learn to use complex directional complements.", "Memorize vocabulary."],
                    vi: ["Học sinh biết cách áp dụng bổ ngữ chỉ phương hướng kết hợp khi giao tiếp.", "Ghi nhớ từ vựng và bộ."],
                    zh: ["学会在对话中应用复合趋向补语。", "记住生词和部首。"]
                },
                vocabulary: [
                    { chinese: '终于', pinyin: 'zhōngyú', vietnamese: 'cuối cùng' },
                    { chinese: '爷爷', pinyin: 'yéye', vietnamese: 'ông nội' },
                    { chinese: '礼物', pinyin: 'lǐwù', vietnamese: 'quà' },
                    { chinese: '奶奶', pinyin: 'nǎinai', vietnamese: 'bà nội' },
                    { chinese: '遇到', pinyin: 'yùdào', vietnamese: 'gặp' },
                    { chinese: '一边', pinyin: 'yìbiān', vietnamese: 'vừa...vừa...' },
                    { chinese: '过去', pinyin: 'guòqù', vietnamese: 'quá khứ, đi qua' },
                ],
                grammar: [
                    { title: { en: "Complex Directional Complement", vi: "Bổ ngữ chỉ phương hướng dạng kết hợp", zh: "复合趋向补语" }, explanation: { en: ["Combining a simple directional complement (like 上, 下) with 来 or 去 to show more complex direction relative to the speaker."], vi: ["Kết hợp bổ ngữ chỉ phương hướng đơn giản (như 上, 下) với 来 hoặc 去 để chỉ phương hướng phức tạp hơn so với người nói."], zh: ["将简单趋向补语（如上、下）与来或去结合，表示相对于说话者更复杂的方向。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Review simple directional complements."], vi: ["Ôn lại bổ ngữ chỉ phương hướng đơn giản."], zh: ["复习简单趋向补语。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                    { type: 'Wrap-up', description: { en: ["Acknowledge interactive students.", "Homework: workbook."], vi: ["Tuyên dương bạn được nhiều điểm tương tác nhất.", "Dặn dò, BTVN: sách bài tập."], zh: ["表扬互动积极的学生。", "作业：练习册。"] } },
                ]
            },
            {
                id: 2802,
                day: 24,
                title: { en: "'一边...一边...' vs '又...又...'", vi: "'一边...一边...' và '又...又...'", zh: "“一边...一边...”与“又...又...”" },
                aims: {
                    en: ["Differentiate between '一边...一边...' and '又...又...'.", "Memorize vocabulary."],
                    vi: ["Học sinh phân biệt được cấu trúc 一边...一边... và cấu trúc 又...又...", "Ghi nhớ từ vựng."],
                    zh: ["区分“一边...一边...”和“又...又...”的用法。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '一般', pinyin: 'yìbān', vietnamese: 'bình thường' },
                    { chinese: '愿意', pinyin: 'yuànyì', vietnamese: 'muốn, bằng lòng' },
                    { chinese: '起来', pinyin: 'qǐlái', vietnamese: 'đứng lên, bắt đầu' },
                    { chinese: '应该', pinyin: 'yīnggāi', vietnamese: 'nên' },
                    { chinese: '生活', pinyin: 'shēnghuó', vietnamese: 'cuộc sống' },
                    { chinese: '校长', pinyin: 'xiàozhǎng', vietnamese: 'hiệu trưởng' },
                    { chinese: '坏', pinyin: 'huài', vietnamese: 'hỏng, xấu' },
                    { chinese: '经常', pinyin: 'jīngcháng', vietnamese: 'thường xuyên' },
                ],
                grammar: [
                    { title: { en: "'一边...一边...' vs '又...又...'", vi: "So sánh cấu trúc 一边...一边... và 又...又...", zh: "“一边...一边...”与“又...又...”比较" }, explanation: { en: ["'一边...一边...' emphasizes two actions happening at the same time.", "'又...又...' describes two coexisting qualities or states."], vi: ["'一边...一边...' nhấn mạnh hai hành động xảy ra cùng lúc.", "'又...又...' miêu tả hai phẩm chất hoặc trạng thái cùng tồn tại."], zh: ["“一边...一边...”强调两个动作同时发生。", "“又...又...”描述两种并存的品质或状态。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                    { type: 'Wrap-up', description: { en: ["Do exercises from page 128, 129.", "Homework: Create 3 sentences with '一边...一边...'."], vi: ["Làm và sửa bài tập trang 128, 129.", "Dặn dò, BTVN: đặt 3 câu với cấu trúc 一边...一边..."], zh: ["完成并订正128, 129页的练习。", "作业：用“一边...一边...”造3个句子。"] } },
                ]
            }
        ]
      },
      {
        id: 29,
        title: { en: 'Unit 14: Bring the fruit over here', vi: 'Bài 14: Bạn mang hoa quả đến đây', zh: '第十四单元: 你把水果拿过来' },
        lessons: [
            {
                id: 2901,
                day: 25,
                title: { en: "The '把' sentence (3) with complements", vi: "Câu '把' (3) với bổ ngữ", zh: "带补语的“把”字句(3)" },
                aims: {
                    en: ["Learn to use '把' sentences combined with resultative and directional complements.", "Memorize vocabulary."],
                    vi: ["Học sinh biết cách sử dụng câu có từ 把 (3), kết hợp với cấu trúc (1) và (2) khi giao tiếp.", "Ghi nhớ từ vựng."],
                    zh: ["学会将“把”字句与结果补语和趋向补语结合使用。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '打扫', pinyin: 'dǎsǎo', vietnamese: 'dọn dẹp' },
                    { chinese: '干净', pinyin: 'gānjìng', vietnamese: 'sạch sẽ' },
                    { chinese: '然后', pinyin: 'ránhòu', vietnamese: 'sau đó' },
                    { chinese: '冰箱', pinyin: 'bīngxiāng', vietnamese: 'tủ lạnh' },
                    { chinese: '洗澡', pinyin: 'xǐzǎo', vietnamese: 'tắm' },
                    { chinese: '节目', pinyin: 'jiémù', vietnamese: 'chương trình' },
                ],
                grammar: [
                    { title: { en: "'把' Sentence (3)", vi: "Câu có từ 把 (3)", zh: "“把”字句(3)" }, explanation: { en: ["Structure: S + 把 + O + V + Complement (resultative/directional)."], vi: ["Cấu trúc: S + 把 + O + V + Bổ ngữ (kết quả/phương hướng)."], zh: ["结构：S + 把 + O + V + 补语（结果/趋向）。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Review '把' sentences (1) & (2)."], vi: ["Ôn tập câu có từ 把 (1) và (2)."], zh: ["复习“把”字句(1)和(2)。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                    { type: 'Wrap-up', description: { en: ["Acknowledge interactive students.", "Homework: Create 3 sentences for each of the 3 '把' sentence structures."], vi: ["Tuyên dương bạn được nhiều điểm tương tác nhất.", "Dặn dò, BTVN: đặt 3 câu với 3 cấu trúc của câu có từ 把."], zh: ["表扬互动积极的学生。", "作业：为3种“把”字句结构各造3个句子。"] } },
                ]
            },
            {
                id: 2902,
                day: 26,
                title: { en: "Sequence of actions with '先...再...'", vi: "Trình tự hành động với '先...再...'", zh: "用“先...再...”表示动作顺序" },
                aims: {
                    en: ["Learn to express a sequence of actions with '先..., 再/又/然后...'.", "Memorize vocabulary."],
                    vi: ["Học sinh biết sử dụng cấu trúc 先..., 再/又/然后... trong giao tiếp.", "Ghi nhớ từ vựng."],
                    zh: ["学会在对话中使用“先...，再/又/然后...”结构。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '月亮', pinyin: 'yuèliang', vietnamese: 'mặt trăng' },
                    { chinese: '像', pinyin: 'xiàng', vietnamese: 'giống như' },
                    { chinese: '盘子', pinyin: 'pánzi', vietnamese: 'cái đĩa' },
                    { chinese: '刮风', pinyin: 'guāfēng', vietnamese: 'gió thổi' },
                    { chinese: '叔叔', pinyin: 'shūshu', vietnamese: 'chú' },
                    { chinese: '阿姨', pinyin: 'āyí', vietnamese: 'cô, dì' },
                    { chinese: '故事', pinyin: 'gùshi', vietnamese: 'câu chuyện' },
                    { chinese: '声音', pinyin: 'shēngyīn', vietnamese: 'âm thanh' },
                    { chinese: '菜单', pinyin: 'càidān', vietnamese: 'thực đơn' },
                    { chinese: '简单', pinyin: 'jiǎndān', vietnamese: 'đơn giản' },
                    { chinese: '香蕉', pinyin: 'xiāngjiāo', vietnamese: 'chuối' },
                ],
                grammar: [
                    { title: { en: "Structure: 先..., 再/又/然后...", vi: "Cấu trúc: 先..., 再/又/然后...", zh: "结构：先...，再/又/然后..." }, explanation: { en: ["Expresses a sequence of actions: 'first..., then...'."], vi: ["Diễn tả trình tự hành động: 'trước tiên..., sau đó...'."], zh: ["表示动作顺序：“先...，然后...”。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                    { type: 'Wrap-up', description: { en: ["Do exercises from page 136, 137.", "Homework: Write a short paragraph about a trip using the sequence structure."], vi: ["Làm và sửa bài tập trang 136, 137.", "Dặn dò, BTVN: Viết một đoạn văn ngắn về chủ đề du lịch (có sử dụng cấu trúc 先..., 再/又/然后...)."], zh: ["完成并订正136, 137页的练习。", "作业：写一篇关于旅行的短文，使用顺序结构。"] } },
                ]
            }
        ]
      },
      {
        id: 30,
        title: { en: 'Unit 15: Everything else is not a problem', vi: 'Bài 15: Những cái khác đều không có vấn đề gì', zh: '第十五单元: 其他都没什么问题' },
        lessons: [
            {
                id: 3001,
                day: 27,
                title: { en: "Structure '除了...以外...'", vi: "Cấu trúc '除了...以外...'", zh: "“除了...以外...”结构" },
                aims: {
                    en: ["Learn to use the structure '除了...以外, 都/也...'.", "Memorize vocabulary."],
                    vi: ["Học sinh biết cách sử dụng cấu trúc 除了...以外, 都/也...", "Ghi nhớ từ vựng."],
                    zh: ["学会使用“除了...以外，都/也...”结构。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '留学', pinyin: 'liúxué', vietnamese: 'du học' },
                    { chinese: '水平', pinyin: 'shuǐpíng', vietnamese: 'trình độ' },
                    { chinese: '提高', pinyin: 'tígāo', vietnamese: 'nâng cao' },
                    { chinese: '联系', pinyin: 'liánxì', vietnamese: 'liên lạc' },
                    { chinese: '完成', pinyin: 'wánchéng', vietnamese: 'hoàn thành' },
                    { chinese: '句子', pinyin: 'jùzi', vietnamese: 'câu' },
                    { chinese: '其他', pinyin: 'qítā', vietnamese: 'khác' },
                    { chinese: '发', pinyin: 'fā', vietnamese: 'gửi' },
                    { chinese: '要求', pinyin: 'yāoqiú', vietnamese: 'yêu cầu' },
                    { chinese: '注意', pinyin: 'zhùyì', vietnamese: 'chú ý' },
                    { chinese: '小云', pinyin: 'Xiǎo Yún', vietnamese: 'Tiểu Vân' },
                ],
                grammar: [
                    { title: { en: "Structure: 除了...以外, 都/也...", vi: "Cấu trúc: 除了...以外, 都/也...", zh: "结构：除了...以外，都/也..." }, explanation: { en: ["Means 'besides...' or 'except for...'. The part after '除了' is the exception or the additional item."], vi: ["Có nghĩa là 'ngoài...ra' hoặc 'trừ...ra'. Phần sau '除了' là ngoại lệ hoặc phần bổ sung."], zh: ["意思是“除了...之外”或“除了...”。“除了”后面的部分是例外或补充项。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                    { type: 'Wrap-up', description: { en: ["Acknowledge interactive students.", "Homework: Translate the following sentences."], vi: ["Tuyên dương bạn được nhiều điểm tương tác nhất.", "Dặn dò, BTVN: dịch những câu sau đây:\n+ Ngoài tôi ra, các bạn học đều tan học rồi.\n+ Cuộc họp sắp bắt đầu rồi, sao Tiểu Vương còn chưa tới? Ngoài anh ấy ra, mọi người đều tới cả rồi.\n+ Bài kiểm tra hôm nay không quá khó. Ngoài câu số 2 ra, những câu còn lại tôi đều làm được."], zh: ["表扬互动积极的学生。", "作业：翻译下列句子：\n+ 除了我以外，同学们都下课了。\n+ 会议快要开始了，小王怎么还没来？除了他以外，大家都到了。\n+ 今天的考试不太难。除了第二题以外，其他的题我都会做。"] } },
                ]
            },
            {
                id: 3002,
                day: 28,
                title: { en: "Flexible use of interrogative pronouns (2)", vi: "Sử dụng linh hoạt đại từ nghi vấn (2)", zh: "疑问代词的灵活使用(2)" },
                aims: {
                    en: ["Learn to use interrogative pronouns to refer to something non-specific.", "Use learned grammar and vocabulary to write a short paragraph.", "Memorize vocabulary."],
                    vi: ["Học sinh biết cách sử dụng đại từ nghi vấn làm một vai trò khác trong câu.", "Sử dụng được những ngữ pháp và từ vựng đã học để viết một đoạn văn ngắn.", "Ghi nhớ từ vựng."],
                    zh: ["学会使用疑问代词指代不特定的事物。", "使用所学语法和词汇写一篇短文。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '上网', pinyin: 'shàngwǎng', vietnamese: 'lên mạng' },
                    { chinese: '除了', pinyin: 'chúle', vietnamese: 'ngoài ra, trừ' },
                    { chinese: '新闻', pinyin: 'xīnwén', vietnamese: 'tin tức' },
                    { chinese: '花', pinyin: 'huā', vietnamese: 'hoa, tiêu (tiền)' },
                    { chinese: '极了', pinyin: 'jíle', vietnamese: 'cực kỳ' },
                    { chinese: '节日', pinyin: 'jiérì', vietnamese: 'ngày lễ' },
                    { chinese: '举行', pinyin: 'jǔxíng', vietnamese: 'tổ chức' },
                    { chinese: '世界', pinyin: 'shìjiè', vietnamese: 'thế giới' },
                    { chinese: '街道', pinyin: 'jiēdào', vietnamese: 'đường phố' },
                    { chinese: '各', pinyin: 'gè', vietnamese: 'mỗi, các' },
                    { chinese: '文化', pinyin: 'wénhuà', vietnamese: 'văn hóa' },
                ],
                grammar: [
                    { title: { en: "Flexible use of interrogative pronouns (2)", vi: "Đại từ nghi vấn được sử dụng linh hoạt (2)", zh: "疑问代词的灵活使用(2)" }, explanation: { en: ["Using interrogative pronouns to refer to non-specific people, things, or places."], vi: ["Sử dụng đại từ nghi vấn để chỉ người, vật, hoặc nơi chốn không xác định."], zh: ["使用疑问代词指代不特定的人、事、地。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                    { type: 'Wrap-up', description: { en: ["Do exercises from page 144, 145.", "Homework: Write a short paragraph on 'My favorite festival', using learned grammar and vocabulary."], vi: ["Làm và sửa bài tập trang 144, 145.", "Dặn dò, BTVN: Viết một đoạn văn ngắn về chủ đề 'Ngày lễ hội mà em thích nhất trong năm'. Có sử dụng những ngữ pháp và từ vựng đã học."], zh: ["完成并订正144, 145页的练习。", "作业：写一篇关于“我最喜欢的节日”的短文，使用已学语法和词汇。"] } },
                ]
            }
        ]
      },
      {
        id: 31,
        title: { en: 'Unit 16: I want to sleep as soon as I get off work', vi: 'Bài 16: Tôi mệt đến nỗi tan làm chỉ muốn đi ngủ', zh: '第十六单元: 我现在累得下了班就想睡觉' },
        lessons: [
            {
                id: 3101,
                day: 29,
                title: { en: "Structure '如果...就...' and adjective reduplication", vi: "Cấu trúc '如果...就...' và lặp lại tính từ", zh: "“如果...就...”结构和形容词重叠" },
                aims: {
                    en: ["Use the '如果...就...' (if...then...) structure.", "Learn to reduplicate adjectives for emphasis.", "Memorize vocabulary."],
                    vi: ["Học sinh sử dụng được ngữ pháp 如果.", "Biết cách lặp lại tính từ để nhấn mạnh khi giao tiếp.", "Ghi nhớ từ vựng."],
                    zh: ["学会使用“如果...就...”结构。", "学会重叠形容词以加强语气。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '城市', pinyin: 'chéngshì', vietnamese: 'thành phố' },
                    { chinese: '如果', pinyin: 'rúguǒ', vietnamese: 'nếu như' },
                    { chinese: '认为', pinyin: 'rènwéi', vietnamese: 'cho rằng' },
                    { chinese: '皮鞋', pinyin: 'píxié', vietnamese: 'giày da' },
                    { chinese: '帽子', pinyin: 'màozi', vietnamese: 'mũ' },
                    { chinese: '长', pinyin: 'zhǎng', vietnamese: 'dài, lớn, trưởng' },
                    { chinese: '可爱', pinyin: 'kě\'ài', vietnamese: 'dễ thương' },
                    { chinese: '米', pinyin: 'mǐ', vietnamese: 'mét' },
                    { chinese: '公斤', pinyin: 'gōngjīn', vietnamese: 'kilogram' },
                    { chinese: '鼻子', pinyin: 'bízi', vietnamese: 'mũi' },
                    { chinese: '头发', pinyin: 'tóufa', vietnamese: 'tóc' },
                ],
                grammar: [
                    { title: { en: "Structure: 如果...(的话), (S)就...", vi: "Cấu trúc: 如果...(的话), (S)就...", zh: "结构：如果...(的话), (S)就..." }, explanation: { en: ["Conditional structure, meaning 'if..., then...'."], vi: ["Cấu trúc điều kiện, có nghĩa là 'nếu..., thì...'."], zh: ["条件结构，意思是“如果...，那么...”。"] }},
                    { title: { en: "Reduplication of single-syllable adjectives", vi: "Tính từ có một âm tiết được lặp lại", zh: "单音节形容词重叠" }, explanation: { en: ["Reduplicating a single-syllable adjective (e.g., 高高) can make the description more vivid."], vi: ["Lặp lại một tính từ đơn âm tiết (ví dụ: 高高) có thể làm cho mô tả sống động hơn."], zh: ["重叠单音节形容词（如：高高）可以使描述更生动。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                    { type: 'Wrap-up', description: { en: ["Activity 1: page 157.", "Homework: Create 3 sentences with '如果'."], vi: ["Hoạt động 1: trang 157.", "Dặn dò, BTVN: đặt 3 câu có ngữ pháp 如果."], zh: ["活动1：第157页。", "作业：用“如果”造3个句子。"] } },
                ]
            },
            {
                id: 3102,
                day: 30,
                title: { en: "Complement of state with '得'", vi: "Bổ ngữ chỉ trạng thái có '得'", zh: "带“得”的状态补语" },
                aims: {
                    en: ["Learn to use the complement of state with '得'.", "Memorize vocabulary."],
                    vi: ["Học sinh biết cách dùng bổ ngữ chỉ trạng thái có 得.", "Ghi nhớ từ vựng."],
                    zh: ["学会使用带“得”的状态补语。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '检查', pinyin: 'jiǎnchá', vietnamese: 'kiểm tra' },
                    { chinese: '刷牙', pinyin: 'shuāyá', vietnamese: 'đánh răng' },
                    { chinese: '关系', pinyin: 'guānxì', vietnamese: 'mối quan hệ' },
                    { chinese: '别人', pinyin: 'biérén', vietnamese: 'người khác' },
                    { chinese: '词语', pinyin: 'cíyǔ', vietnamese: 'từ ngữ' },
                ],
                grammar: [
                    { title: { en: "Complement of state with '得'", vi: "Bổ ngữ chỉ trạng thái có 得", zh: "带“得”的状态补语" }, explanation: { en: ["Describes the state or result of an action. Structure: V + 得 + Adj/Phrase."], vi: ["Miêu tả trạng thái hoặc kết quả của một hành động. Cấu trúc: V + 得 + Adj/Cụm từ."], zh: ["描述动作的状态或结果。结构：V + 得 + 形容词/短语。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                    { type: 'Wrap-up', description: { en: ["Do exercises from page 155, 156.", "Homework: Translate the following sentences."], vi: ["Làm và sửa bài tập trang 155, 156.", "Dặn dò, BTVN: dịch các câu dưới đây:\n+ Nếu tôi có tiền, tôi sẽ mua một căn nhà mới.\n+ Ba của Tiểu Vân tặng cho cô ấy một chiếc váy mới, cô ấy vui đến nỗi váy vẫn chưa giặt mà đã mặc rồi."], zh: ["完成并订正155, 156页的练习。", "作业：翻译下列句子：\n+ 如果我有钱，我就买一套新房子。\n+ 小云的爸爸送给她一条新裙子，她高兴得还没洗就穿上了。"] } },
                ]
            }
        ]
      },
      {
        id: 32,
        title: { en: 'Unit 17: Everyone has a way to cure your "illness"', vi: 'Bài 17: Ai cũng có cách chữa khỏi "bệnh" của bạn', zh: '第十七单元: 谁都有办法看好你的“病”' },
        lessons: [
            {
                id: 3201,
                day: 31,
                title: { en: "Reduplication of two-syllable verbs", vi: "Lặp lại động từ hai âm tiết", zh: "双音节动词重叠" },
                aims: {
                    en: ["Learn to reduplicate two-syllable verbs.", "Learn flexible use of interrogative pronouns (3).", "Memorize vocabulary."],
                    vi: ["Học sinh biết cách lặp lại động từ 2 âm tiết.", "Dùng được đại từ nghi vấn linh hoạt (3).", "Ghi nhớ từ vựng."],
                    zh: ["学会重叠双音节动词。", "学会灵活使用疑问代词(3)。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '请假', pinyin: 'qǐngjià', vietnamese: 'xin nghỉ' },
                    { chinese: '一共', pinyin: 'yígòng', vietnamese: 'tổng cộng' },
                    { chinese: '邻居', pinyin: 'línjū', vietnamese: 'hàng xóm' },
                    { chinese: '后来', pinyin: 'hòulái', vietnamese: 'sau này' },
                    { chinese: '爱好', pinyin: 'àihào', vietnamese: 'sở thích' },
                    { chinese: '办法', pinyin: 'bànfǎ', vietnamese: 'biện pháp' },
                    { chinese: '饱', pinyin: 'bǎo', vietnamese: 'no' },
                    { chinese: '为了', pinyin: 'wèile', vietnamese: 'để, vì' },
                    { chinese: '决定', pinyin: 'juédìng', vietnamese: 'quyết định' },
                    { chinese: '选择', pinyin: 'xuǎnzé', vietnamese: 'lựa chọn' },
                    { chinese: '冬天', pinyin: 'dōngtiān', vietnamese: 'mùa đông' },
                    { chinese: '必须', pinyin: 'bìxū', vietnamese: 'phải' },
                    { chinese: '根据', pinyin: 'gēnjù', vietnamese: 'căn cứ' },
                    { chinese: '情况', pinyin: 'qíngkuàng', vietnamese: 'tình hình' },
                    { chinese: '口', pinyin: 'kǒu', vietnamese: 'miệng' },
                    { chinese: '渴', pinyin: 'kě', vietnamese: 'khát' },
                ],
                grammar: [
                    { title: { en: "Reduplication of two-syllable verbs", vi: "Động từ có hai âm tiết được lặp lại", zh: "双音节动词重叠" }, explanation: { en: ["Two-syllable verbs are reduplicated in the AABB pattern (e.g. 学习学习) to indicate a casual or brief action."], vi: ["Động từ hai âm tiết được lặp lại theo mẫu AABB (ví dụ: 学习学习) để chỉ một hành động thông thường hoặc ngắn gọn."], zh: ["双音节动词以AABB的形式重叠（例如：学习学习），表示随意的或短暂的动作。"] }},
                    { title: { en: "Flexible use of interrogative pronouns (3)", vi: "Đại từ nghi vấn được sử dụng linh hoạt (3)", zh: "疑问代词的灵活使用(3)" }, explanation: { en: ["Using pronouns like 谁, 什么 with 都/也 to mean 'everyone', 'everything'."], vi: ["Sử dụng các đại từ như 谁, 什么 với 都/也 để có nghĩa là 'mọi người', 'mọi thứ'."], zh: ["使用像谁、什么这样的代词与都/也连用，表示“每个人”、“每件事”。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Review flexible use of interrogative pronouns (1) & (2)."], vi: ["Ôn lại đại từ nghi vấn được sử dụng linh hoạt (1) và (2)."], zh: ["复习疑问代词的灵活使用(1)和(2)。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                    { type: 'Wrap-up', description: { en: ["Do exercises from page 163, 164.", "Homework: workbook."], vi: ["Làm và sửa bài tập trang 163, 164.", "Dặn dò, BTVN: sách bài tập."], zh: ["完成并订正163, 164页的练习。", "作业：课本。"] } },
                ]
            }
        ]
      },
      {
        id: 33,
        title: { en: 'Unit 18: I believe they will agree', vi: 'Bài 18: Tôi tin họ sẽ đồng ý', zh: '第十八单元: 我相信他们会同意的' },
        lessons: [
            {
                id: 3301,
                day: 32,
                title: { en: "Structure '只要...就...'", vi: "Cấu trúc '只要...就...'", zh: "“只要...就...”结构" },
                aims: {
                    en: ["Learn to use the structure '只要...就...' (as long as...then...).", "Memorize vocabulary."],
                    vi: ["Học sinh biết cách dùng cấu trúc 只要...就...", "Ghi nhớ từ vựng."],
                    zh: ["学会使用“只要...就...”结构。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '向', pinyin: 'xiàng', vietnamese: 'hướng' },
                    { chinese: '万', pinyin: 'wàn', vietnamese: 'vạn (10,000)' },
                    { chinese: '只', pinyin: 'zhī', vietnamese: 'con (lượng từ)' },
                    { chinese: '嘴', pinyin: 'zuǐ', vietnamese: 'miệng' },
                    { chinese: '动物', pinyin: 'dòngwù', vietnamese: 'động vật' },
                    { chinese: '段', pinyin: 'duàn', vietnamese: 'đoạn' },
                ],
                grammar: [
                    { title: { en: "Structure: 只要...就...", vi: "Cấu trúc: 只要...就...", zh: "结构：只要...就..." }, explanation: { en: ["Means 'as long as..., then...'. It expresses a sufficient condition."], vi: ["Có nghĩa là 'chỉ cần..., thì...'. Nó diễn tả một điều kiện đủ."], zh: ["意思是“只要...，就...”。它表示一个充分条件。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                    { type: 'Wrap-up', description: { en: ["Activity 2: page 173.", "Homework: workbook."], vi: ["Hoạt động 2: trang 173.", "Dặn dò, BTVN: sách bài tập."], zh: ["活动2：第173页。", "作业：课本。"] } },
                ]
            },
            {
                id: 3302,
                day: 33,
                title: { en: "Structure '不但...而且...' and preposition '关于'", vi: "Cấu trúc '不但...而且...' và giới từ '关于'", zh: "“不但...而且...”结构和介词“关于”" },
                aims: {
                    en: ["Learn to use '不但...而且...' (not only...but also...).", "Learn to use the preposition '关于' (about).", "Memorize vocabulary."],
                    vi: ["Học sinh biết cách dùng giới từ 关于.", "Ghi nhớ từ vựng."],
                    zh: ["学会使用“不但...而且...”。", "学会使用介词“关于”。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '不但...而且...', pinyin: 'búdàn...érqiě...', vietnamese: 'không những...mà còn...' },
                    { chinese: '有名', pinyin: 'yǒumíng', vietnamese: 'nổi tiếng' },
                    { chinese: '同意', pinyin: 'tóngyì', vietnamese: 'đồng ý' },
                    { chinese: '相信', pinyin: 'xiāngxìn', vietnamese: 'tin tưởng' },
                    { chinese: '关于', pinyin: 'guānyú', vietnamese: 'về' },
                    { chinese: '机会', pinyin: 'jīhuì', vietnamese: 'cơ hội' },
                    { chinese: '国家', pinyin: 'guójiā', vietnamese: 'đất nước' },
                    { chinese: '种', pinyin: 'zhǒng', vietnamese: 'loại' },
                    { chinese: '特点', pinyin: 'tèdiǎn', vietnamese: 'đặc điểm' },
                    { chinese: '奇怪', pinyin: 'qíguài', vietnamese: 'kỳ lạ' },
                    { chinese: '地', pinyin: 'de', vietnamese: '(trợ từ kết cấu)' },
                ],
                grammar: [
                    { title: { en: "Preposition '关于' (guānyú)", vi: "Giới từ 关于", zh: "介词“关于”" }, explanation: { en: ["Means 'about' or 'concerning'. It introduces the topic being discussed."], vi: ["Có nghĩa là 'về' hoặc 'liên quan đến'. Nó giới thiệu chủ đề đang được thảo luận."], zh: ["意思是“关于”。它引出正在讨论的主题。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                    { type: 'Wrap-up', description: { en: ["Activity 1: page 173.", "Homework: workbook."], vi: ["Hoạt động 1: trang 173.", "Dặn dò, BTVN: sách bài tập."], zh: ["活动1：第173页。", "作业：课本。"] } },
                ]
            }
        ]
      },
      {
        id: 34,
        title: { en: "Unit 19: Didn't you realize?", vi: 'Bài 19: Bạn không nhận ra à?', zh: '第十九单元: 你没看出来吗？' },
        lessons: [
            {
                id: 3401,
                day: 34,
                title: { en: "Extended meaning of directional complements", vi: "Nghĩa mở rộng của bổ ngữ chỉ phương hướng", zh: "趋向补语的引申义" },
                aims: {
                    en: ["Understand the extended meanings of directional complements.", "Differentiate between '使', '叫', and '让'.", "Memorize vocabulary."],
                    vi: ["Học sinh biết cách sử dụng nghĩa mở rộng của bổ ngữ chỉ phương hướng.", "Biết cách phân biệt 3 từ 使, 叫, và 让.", "Ghi nhớ từ vựng."],
                    zh: ["理解趋向补语的引申义。", "区分“使”、“叫”和“让”。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '耳朵', pinyin: 'ěrduo', vietnamese: 'tai' },
                    { chinese: '脸', pinyin: 'liǎn', vietnamese: 'mặt' },
                    { chinese: '短', pinyin: 'duǎn', vietnamese: 'ngắn' },
                    { chinese: '马', pinyin: 'mǎ', vietnamese: 'ngựa' },
                    { chinese: '张', pinyin: 'zhāng', vietnamese: 'tờ, cái (lượng từ)' },
                    { chinese: '位', pinyin: 'wèi', vietnamese: 'vị (lượng từ trang trọng)' },
                    { chinese: '蓝', pinyin: 'lán', vietnamese: 'màu xanh lam' },
                    { chinese: '秋天', pinyin: 'qiūtiān', vietnamese: 'mùa thu' },
                    { chinese: '过', pinyin: 'guò', vietnamese: 'qua, trôi qua' },
                    { chinese: '鸟', pinyin: 'niǎo', vietnamese: 'chim' },
                    { chinese: '哭', pinyin: 'kū', vietnamese: 'khóc' },
                    { chinese: '黄河', pinyin: 'Huáng Hé', vietnamese: 'sông Hoàng Hà' },
                    { chinese: '船', pinyin: 'chuán', vietnamese: 'thuyền' },
                    { chinese: '经过', pinyin: 'jīngguò', vietnamese: 'đi qua' },
                ],
                grammar: [
                    { title: { en: "Extended Meaning of Directional Complements", vi: "Nghĩa mở rộng của bổ ngữ chỉ phương hướng", zh: "趋向补语的引申义" }, explanation: { en: ["Directional complements like '起来' can mean 'to start', and '下去' can mean 'to continue'."], vi: ["Bổ ngữ chỉ phương hướng như '起来' có thể có nghĩa là 'bắt đầu', và '下去' có thể có nghĩa là 'tiếp tục'."], zh: ["趋向补语如“起来”可以表示“开始”，“下去”可以表示“继续”。"] }},
                    { title: { en: "'使', '叫', '让' (shǐ, jiào, ràng)", vi: "使, 叫, và 让", zh: "“使”、“叫”、“让”" }, explanation: { en: ["All mean 'to make' or 'to let' someone do something, but '使' is more formal."], vi: ["Tất cả đều có nghĩa là 'khiến' hoặc 'để' ai đó làm gì, nhưng '使' trang trọng hơn."], zh: ["都表示“使”或“让”某人做某事，但“使”更正式。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                    { type: 'Wrap-up', description: { en: ["Do exercises from page 180, 181.", "Homework: Create 2 sentences using extended directional complements. Create 3 sentences, using '使', '叫', and '让' respectively."], vi: ["Làm và sửa bài tập trang 180, 181.", "Dặn dò, BTVN: Đặt 2 câu có sử dụng nghĩa mở rộng của bổ ngữ chỉ phương hướng. Đặt 3 câu, lần lượt sử dụng 使, 叫, và 让."], zh: ["完成并订正180, 181页的练习。", "作业：用趋向补语的引申义造2个句子。分别用“使”、“叫”、“让”造3个句子。"] } },
                ]
            }
        ]
      },
      {
        id: 35,
        title: { en: 'Unit 20: I was influenced by him', vi: 'Bài 20: Tôi bị anh ấy ảnh hưởng', zh: '第二十单元: 我被他影响了' },
        lessons: [
            {
                id: 3501,
                day: 35,
                title: { en: "The '被' sentence and '只要...才...'", vi: "Câu '被' và '只要...才...'", zh: "“被”字句和“只要...才...”" },
                aims: {
                    en: ["Learn to use the passive '被' sentence.", "Learn to use the structure '只要...才...'.", "Memorize vocabulary."],
                    vi: ["Học sinh biết cách sử dụng từ 被 để diễn đạt.", "Biết cách sử dụng cấu trúc 要...才...", "Ghi nhớ từ vựng."],
                    zh: ["学会使用被动句“被”字句。", "学会使用“只要...才...”结构。", "记住生词。"]
                },
                vocabulary: [
                    { chinese: '照相机', pinyin: 'zhàoxiàngjī', vietnamese: 'máy ảnh' },
                    { chinese: '被', pinyin: 'bèi', vietnamese: 'bị, được' },
                    { chinese: '难过', pinyin: 'nánguò', vietnamese: 'buồn' },
                    { chinese: '东', pinyin: 'dōng', vietnamese: 'phía đông' },
                    { chinese: '信用卡', pinyin: 'xìnyòngkǎ', vietnamese: 'thẻ tín dụng' },
                    { chinese: '关心', pinyin: 'guānxīn', vietnamese: 'quan tâm' },
                    { chinese: '只要...才...', pinyin: 'zhǐyào...cái...', vietnamese: 'chỉ cần...mới...' },
                    { chinese: '成绩', pinyin: 'chéngjì', vietnamese: 'thành tích' },
                    { chinese: '碗', pinyin: 'wǎn', vietnamese: 'cái bát' },
                    { chinese: '分', pinyin: 'fēn', vietnamese: 'phân chia, điểm' },
                    { chinese: '解决', pinyin: 'jiějué', vietnamese: 'giải quyết' },
                    { chinese: '试', pinyin: 'shì', vietnamese: 'thử' },
                    { chinese: '真正', pinyin: 'zhēnzhèng', vietnamese: 'thực sự' },
                    { chinese: '多么', pinyin: 'duōme', vietnamese: 'biết bao' },
                ],
                grammar: [
                    { title: { en: "The '被' sentence", vi: "Câu có từ 被", zh: "“被”字句" }, explanation: { en: ["Used to form passive sentences. Structure: Receiver + 被 + Agent + Verb (+ Other elements)."], vi: ["Dùng để tạo câu bị động. Cấu trúc: Đối tượng tiếp nhận + 被 + Tác nhân + Động từ (+ Thành phần khác)."], zh: ["用于构成被动句。结构：接受者 + 被 + 施动者 + 动词 (+ 其他成分)。"] }},
                    { title: { en: "Structure: 只要...才...", vi: "Cấu trúc: 只要...才...", zh: "结构：只要...才..." }, explanation: { en: ["Expresses a necessary condition, meaning 'only if...then...'."], vi: ["Diễn tả một điều kiện cần thiết, có nghĩa là 'chỉ có...mới...'."], zh: ["表示必要条件，意思是“只有...才...”。"] }}
                ],
                activities: [
                    { type: 'Warm-up', description: { en: ["Check homework."], vi: ["Kiểm tra bài tập về nhà."], zh: ["检查作业。"] } },
                    { type: 'During', description: { en: ["Review.", "New lesson."], vi: ["Ôn tập.", "Bài mới."], zh: ["复习。", "新课。"] } },
                    { type: 'Wrap-up', description: { en: ["Do exercises from page 189, 190.", "Homework: review for the test."], vi: ["Làm và sửa bài tập trang 189, 190.", "Dặn dò ôn tập để làm test."], zh: ["完成并订正189, 190页的练习。", "作业：复习准备考试。"] } },
                ]
            }
        ]
      }
    ],
    finalTest: {
      day: 36,
      title: {
        en: "HSK 3 Final Test Structure",
        vi: "Cấu trúc bài kiểm tra cuối kỳ HSK 3",
        zh: "HSK 3 期末考试结构"
      },
      description: {
        en: "The test consists of 3 parts (50 questions - 10 points):",
        vi: "ĐỀ GỒM 3 PHẦN (50 câu - 10 điểm):",
        zh: "考试包括三部分（50题 - 10分）："
      },
      sections: [
        {
          title: {
            en: "A. LISTENING (3 points - 0.2 points/question)",
            vi: "A. NGHE (3đ - mỗi câu 0,2đ)",
            zh: "A. 听力 (3分 - 每题0.2分)"
          },
          parts: [
            {
              en: "10 questions: For each question, you will hear a short dialogue and see 10 pictures. Choose the picture that matches the context of the dialogue.",
              vi: "Gồm 10 câu, cho 10 hình ảnh, mỗi câu sẽ phát một đoạn đối thoại ngắn, học sinh chọn hình miêu tả đúng với bối cảnh/tình huống trong đoạn thoại được nghe.",
              zh: "10题：每题播放一段简短对话，并提供10张图片。选择与对话情景相符的图片。"
            },
            {
              en: "5 questions: For each question, you will hear a short statement. Listen and compare it with the given sentence, then choose true or false.",
              vi: "Gồm 5 câu, mỗi câu sẽ phát một đoạn thoại ngắn, học sinh nghe và đối chiếu với câu được cho trong đề và chọn đúng/sai.",
              zh: "5题：每题播放一段简短对话。听内容并与所给句子对比，然后选择对/错。"
            }
          ]
        },
        {
          title: {
            en: "B. READING (3 points - 0.2 points/question)",
            vi: "B. ĐỌC (3đ - mỗi câu 0,2đ)",
            zh: "B. 阅读 (3分 - 每题0.2分)"
          },
          parts: [
            {
              en: "10 questions: Match the questions with the corresponding answers.",
              vi: "Gồm 10 câu: nối câu hỏi với câu trả lời tương ứng.",
              zh: "10题：将问题与相应的答案配对。"
            },
            {
              en: "10 questions: Choose the appropriate vocabulary to fill in the blanks.",
              vi: "Gồm 10 câu: chọn từ vựng thích hợp để điền vào chỗ trống.",
              zh: "10题：选择合适的词语填空。"
            },
            {
              en: "5 questions: Each question consists of a short passage (2-3 sentences) and a related question. Choose the best answer.",
              vi: "Gồm 5 câu: mỗi câu sẽ là một đoạn văn ngắn khoảng 2-3 câu và 1 câu hỏi liên quan đến nội dung đoạn văn, học sinh chọn đáp án đúng nhất.",
              zh: "5题：每题包括一段短文（2-3句）和一个相关问题。选择最佳答案。"
            }
          ]
        },
        {
          title: {
            en: "C. WRITING (4 points - 0.2 points/question)",
            vi: "C. VIẾT (4đ - mỗi câu 0,2đ)",
            zh: "C. 写作 (4分 - 每题0.2分)"
          },
          parts: [
            {
              en: "5 questions: Make a sentence with the given words.",
              vi: "Gồm 5 câu: đặt câu với từ được cho sẵn.",
              zh: "5题：用所给词语造句。"
            },
            {
              en: "10 questions: Arrange the given words to form a complete sentence.",
              vi: "Gồm 10 câu: sắp xếp các từ được cho để hoàn thiện câu.",
              zh: "10题：将所给词语排列成一个完整的句子。"
            },
            {
              en: "Translation (5 questions): 3 sentences from Chinese to Vietnamese, 2 sentences from Vietnamese to Chinese.",
              vi: "Dịch (5 câu): 3 câu dịch từ tiếng Trung sang tiếng Việt, 2 câu dịch từ tiếng Việt sang tiếng Trung.",
              zh: "翻译（5题）：3个句子从中译越，2个句子从越译中。"
            }
          ]
        }
      ]
    }
  };