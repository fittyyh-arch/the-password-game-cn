import { solarToLunar } from './lunar.js';

const today = new Date();
const lunar = solarToLunar(today);
const dayOfWeek = today.getDay();
const dayOfMonth = today.getDate();
const WEEKDAYS = ['日','一','二','三','四','五','六'];

const ANIMALS_EMOJI = ['🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐼','🐨','🐯','🦁','🐮','🐷','🐸','🐵','🐔','🐧','🐦','🦄','🐝','🐛','🦋','🐌','🐞','🐙','🦀','🐠','🐬','🐳','🦈'];
const FOOD_EMOJI = ['🍎','🍐','🍊','🍋','🍌','🍉','🍇','🍓','🍒','🍑','🥝','🍅','🥑','🍆','🥦','🥕','🌽','🍕','🍔','🍟','🌭','🍿','🧁','🍰','🍩','🍪'];
const ELEMENTS = ['H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl','Ar','K','Ca','Fe','Cu','Zn','Ag','Au','Hg','Pb','U'];
const ROMAN = { I:1, V:5, X:10, L:50, C:100, D:500, M:1000 };

function getDigitSum(str) {
    return [...str].reduce((s, c) => s + ((/\d/.test(c)) ? parseInt(c) : 0), 0);
}

function getDigits(str) {
    return [...str].filter(c => /\d/.test(c)).map(Number);
}

function getEmojis(str) {
    return [...str].filter(c => /\p{Emoji_Presentation}/u.test(c));
}

function hasUpperCase(str) { return /[A-Z]/.test(str); }
function hasLowerCase(str) { return /[a-z]/.test(str); }
function hasDigit(str) { return /\d/.test(str); }
function hasSpecial(str) { return /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~`]/.test(str); }

function parseRoman(str) {
    const match = str.match(/[IVXLCDM]+/g);
    if (!match) return [];
    return match.map(s => {
        let val = 0;
        for (let i = 0; i < s.length; i++) {
            const cur = ROMAN[s[i]], next = ROMAN[s[i+1]];
            if (next && cur < next) val -= cur; else val += cur;
        }
        return val;
    });
}

function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
    return true;
}

const targetSum = (dayOfMonth % 20) + 10;

export const ALL_RULES = [
    {
        id: 1,
        text: '密码至少 5 个字符',
        check: pw => [...pw].length >= 5
    },
    {
        id: 2,
        text: '必须包含至少一个数字',
        check: pw => hasDigit(pw)
    },
    {
        id: 3,
        text: '必须包含至少一个大写英文字母',
        check: pw => hasUpperCase(pw)
    },
    {
        id: 4,
        text: '必须包含一个特殊字符（如 !@#$%）',
        check: pw => hasSpecial(pw)
    },
    {
        id: 5,
        text: `密码中所有数字之和必须等于 ${targetSum}`,
        check: pw => getDigitSum(pw) === targetSum
    },
    {
        id: 6,
        text: '必须包含至少一个 emoji',
        check: pw => getEmojis(pw).length > 0
    },
    {
        id: 7,
        text: `必须包含今天的星期数"${WEEKDAYS[dayOfWeek]}"`,
        check: pw => pw.includes(WEEKDAYS[dayOfWeek])
    },
    {
        id: 8,
        text: '必须包含一个罗马数字（I, V, X, L, C, D, M）',
        check: pw => /[IVXLCDM]/.test(pw)
    },
    {
        id: 9,
        text: '不能有连续三个相同的字符',
        check: pw => !/(.)\1\1/.test(pw)
    },
    {
        id: 10,
        text: `必须包含今天的农历日期"${lunar.dayStr}"`,
        check: pw => pw.includes(lunar.dayStr)
    },
    {
        id: 11,
        text: '必须包含一个动物 emoji 🐶🐱🐭🐰🐻🐼🐯🦁🐮🐷🐸🐵🐔🐧🐦🦄🐝🐛🦋🐌🐞🐙🦀🐠🐬🐳🦈',
        check: pw => getEmojis(pw).some(e => ANIMALS_EMOJI.includes(e))
    },
    {
        id: 12,
        text: '密码长度必须是质数',
        check: pw => isPrime([...pw].length)
    },
    {
        id: 13,
        text: '必须包含一个化学元素符号（如 Fe, Au, Na）',
        check: pw => ELEMENTS.some(e => pw.includes(e))
    },
    {
        id: 14,
        text: `罗马数字的值必须等于今天的日期 ${dayOfMonth}`,
        check: pw => {
            const vals = parseRoman(pw);
            return vals.some(v => v === dayOfMonth);
        }
    },
    {
        id: 15,
        text: '必须包含"密码"这两个字',
        check: pw => pw.includes('密码')
    },
    {
        id: 16,
        text: '必须同时包含一个食物 emoji 🍎🍐🍊🍌🍉🍇🍓🍒🍑🍕🍔🍟🍿🧁🍰🍩🍪',
        check: pw => getEmojis(pw).some(e => FOOD_EMOJI.includes(e))
    },
    {
        id: 17,
        text: '英文字母的数量必须是偶数',
        check: pw => {
            const letters = [...pw].filter(c => /[a-zA-Z]/.test(c));
            return letters.length > 0 && letters.length % 2 === 0;
        }
    },
    {
        id: 18,
        text: `必须包含当前小时数（现在是 ${today.getHours()} 点）`,
        check: pw => pw.includes(String(today.getHours()))
    },
    {
        id: 19,
        text: '必须包含一个十六进制颜色代码（如 #FF5733）',
        check: pw => /#[0-9A-Fa-f]{6}/.test(pw)
    },
    {
        id: 20,
        text: `必须包含农历月份"${lunar.monthStr}"`,
        check: pw => pw.includes(lunar.monthStr)
    },
    {
        id: 21,
        text: '密码中不能包含字母 "p","a","s","w","o","r","d" 中的任何一个（小写）',
        check: pw => ![...'password'].some(c => pw.includes(c))
    },
    {
        id: 22,
        text: 'emoji 的数量必须恰好是 3 个',
        check: pw => getEmojis(pw).length === 3
    },
    {
        id: 23,
        text: '必须包含至少一个中文标点符号（。！？、；：""）',
        check: pw => /[。！？、；：""''（）【】《》]/.test(pw)
    },
    {
        id: 24,
        text: '所有数字的乘积必须大于 50',
        check: pw => {
            const digits = getDigits(pw).filter(d => d > 0);
            if (digits.length === 0) return false;
            return digits.reduce((a, b) => a * b, 1) > 50;
        }
    },
    {
        id: 25,
        text: `密码的字符数必须等于所有数字之和`,
        check: pw => [...pw].length === getDigitSum(pw)
    },
];

export function getDailyRules() {
    const dateStr = today.toISOString().slice(0, 10);
    let seed = [...dateStr].reduce((h, c) => ((h << 5) - h + c.charCodeAt(0)) | 0, 0);
    seed = Math.abs(seed);

    const pool = ALL_RULES.slice();
    // Fisher-Yates with seeded random
    const seededRandom = () => {
        seed = (seed * 1664525 + 1013904223) & 0x7fffffff;
        return seed / 0x7fffffff;
    };

    for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(seededRandom() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    // Always keep first 3 rules as easy ones (id 1-4), then shuffle the rest
    const easy = ALL_RULES.filter(r => r.id <= 4).slice(0, 3);
    const hard = pool.filter(r => r.id > 4).slice(0, 12);
    return [...easy, ...hard];
}
