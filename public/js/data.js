// 学习素材数据：汉字、拼音、英语单词
window.KID_DATA = {
  // 小学常用汉字（幼升小）—— 配图用 emoji，直观生动
  characters: [
    { char: '一', pinyin: 'yī', emoji: '1️⃣', meaning: '数字一' },
    { char: '二', pinyin: 'èr', emoji: '2️⃣', meaning: '数字二' },
    { char: '三', pinyin: 'sān', emoji: '3️⃣', meaning: '数字三' },
    { char: '十', pinyin: 'shí', emoji: '🔟', meaning: '数字十' },
    { char: '人', pinyin: 'rén', emoji: '🧍', meaning: '人' },
    { char: '口', pinyin: 'kǒu', emoji: '👄', meaning: '嘴巴' },
    { char: '手', pinyin: 'shǒu', emoji: '✋', meaning: '小手' },
    { char: '日', pinyin: 'rì', emoji: '☀️', meaning: '太阳' },
    { char: '月', pinyin: 'yuè', emoji: '🌙', meaning: '月亮' },
    { char: '水', pinyin: 'shuǐ', emoji: '💧', meaning: '喝水的水' },
    { char: '火', pinyin: 'huǒ', emoji: '🔥', meaning: '火苗' },
    { char: '山', pinyin: 'shān', emoji: '⛰️', meaning: '大山' },
    { char: '木', pinyin: 'mù', emoji: '🌳', meaning: '树木' },
    { char: '鸟', pinyin: 'niǎo', emoji: '🐦', meaning: '小鸟' },
    { char: '牛', pinyin: 'niú', emoji: '🐮', meaning: '黄牛' },
    { char: '羊', pinyin: 'yáng', emoji: '🐑', meaning: '山羊' },
    { char: '大', pinyin: 'dà', emoji: '🐘', meaning: '大' },
    { char: '小', pinyin: 'xiǎo', emoji: '🐭', meaning: '小' },
    { char: '上', pinyin: 'shàng', emoji: '⬆️', meaning: '上面' },
    { char: '下', pinyin: 'xià', emoji: '⬇️', meaning: '下面' },
    { char: '中', pinyin: 'zhōng', emoji: '🎯', meaning: '中间' },
    { char: '马', pinyin: 'mǎ', emoji: '🐴', meaning: '小马' },
    { char: '车', pinyin: 'chē', emoji: '🚗', meaning: '汽车' },
    { char: '女', pinyin: 'nǚ', emoji: '👧', meaning: '女孩' },
    { char: '子', pinyin: 'zǐ', emoji: '🧒', meaning: '孩子' }
  ],

  // 汉语拼音 —— 声母（23个）与呼读音
  shengmu: [
    { letter: 'b', read: 'bō' }, { letter: 'p', read: 'pō' },
    { letter: 'm', read: 'mō' }, { letter: 'f', read: 'fō' },
    { letter: 'd', read: 'dē' }, { letter: 't', read: 'tē' },
    { letter: 'n', read: 'nē' }, { letter: 'l', read: 'lē' },
    { letter: 'g', read: 'gē' }, { letter: 'k', read: 'kē' },
    { letter: 'h', read: 'hē' }, { letter: 'j', read: 'jī' },
    { letter: 'q', read: 'qī' }, { letter: 'x', read: 'xī' },
    { letter: 'zh', read: 'zhī' }, { letter: 'ch', read: 'chī' },
    { letter: 'sh', read: 'shī' }, { letter: 'r', read: 'rī' },
    { letter: 'z', read: 'zī' }, { letter: 'c', read: 'cī' },
    { letter: 's', read: 'sī' }, { letter: 'y', read: 'yī' },
    { letter: 'w', read: 'wū' }
  ],

  // 汉语拼音 —— 韵母（24个）
  yunmu: [
    { letter: 'a', read: 'a' }, { letter: 'o', read: 'o' },
    { letter: 'e', read: 'e' }, { letter: 'i', read: 'i' },
    { letter: 'u', read: 'u' }, { letter: 'ü', read: 'ü' },
    { letter: 'ai', read: 'ai' }, { letter: 'ei', read: 'ei' },
    { letter: 'ui', read: 'ui' }, { letter: 'ao', read: 'ao' },
    { letter: 'ou', read: 'ou' }, { letter: 'iu', read: 'iu' },
    { letter: 'ie', read: 'ie' }, { letter: 'üe', read: 'üe' },
    { letter: 'er', read: 'er' }, { letter: 'an', read: 'an' },
    { letter: 'en', read: 'en' }, { letter: 'in', read: 'in' },
    { letter: 'un', read: 'un' }, { letter: 'ün', read: 'ün' },
    { letter: 'ang', read: 'ang' }, { letter: 'eng', read: 'eng' },
    { letter: 'ing', read: 'ing' }, { letter: 'ong', read: 'ong' }
  ],

  // 常用英语单词（图文 + 中文释义）
  english: [
    { en: 'apple', zh: '苹果', emoji: '🍎' },
    { en: 'banana', zh: '香蕉', emoji: '🍌' },
    { en: 'cat', zh: '猫', emoji: '🐱' },
    { en: 'dog', zh: '狗', emoji: '🐶' },
    { en: 'sun', zh: '太阳', emoji: '☀️' },
    { en: 'moon', zh: '月亮', emoji: '🌙' },
    { en: 'star', zh: '星星', emoji: '⭐' },
    { en: 'book', zh: '书', emoji: '📖' },
    { en: 'ball', zh: '球', emoji: '⚽' },
    { en: 'car', zh: '汽车', emoji: '🚗' },
    { en: 'tree', zh: '树', emoji: '🌳' },
    { en: 'flower', zh: '花', emoji: '🌸' },
    { en: 'fish', zh: '鱼', emoji: '🐟' },
    { en: 'bird', zh: '鸟', emoji: '🐦' },
    { en: 'red', zh: '红色', emoji: '🔴' },
    { en: 'blue', zh: '蓝色', emoji: '🔵' },
    { en: 'yellow', zh: '黄色', emoji: '🟡' },
    { en: 'one', zh: '一', emoji: '1️⃣' },
    { en: 'two', zh: '二', emoji: '2️⃣' },
    { en: 'happy', zh: '开心', emoji: '😊' }
  ]
};
