import { getDailyRules } from './rules.js';

const rules = getDailyRules();
const input = document.getElementById('password-input');
const rulesContainer = document.getElementById('rules-container');
const charCount = document.getElementById('char-count');
const progress = document.getElementById('progress');
const totalRulesEl = document.getElementById('total-rules');
const victory = document.getElementById('victory');
const victoryCount = document.getElementById('victory-count');
const dayNumber = document.getElementById('day-number');

const startDate = new Date('2024-01-01');
const todayDate = new Date();
const dayNum = Math.floor((todayDate - startDate) / 86400000);
dayNumber.textContent = dayNum;
totalRulesEl.textContent = rules.length;

let unlockedCount = 1;

function renderRules(pw) {
    rulesContainer.innerHTML = '';
    let allPassed = true;
    let firstFailed = false;

    for (let i = 0; i < rules.length; i++) {
        const rule = rules[i];
        const isUnlocked = i < unlockedCount;
        const passed = isUnlocked && pw.length > 0 && rule.check(pw);

        if (isUnlocked && !passed) allPassed = false;

        const div = document.createElement('div');
        div.className = `rule ${!isUnlocked ? 'locked' : passed ? 'passed' : 'failed'}`;

        const statusIcon = !isUnlocked ? '🔒' : passed ? '✅' : '❌';

        div.innerHTML = `
            <div class="rule-header">
                <span class="rule-number">#${i + 1}</span>
                <span class="rule-status">${statusIcon}</span>
            </div>
            <div class="rule-text">${isUnlocked ? rule.text : '通过上一条规则来解锁...'}</div>
        `;

        rulesContainer.appendChild(div);

        if (isUnlocked && !passed && !firstFailed) {
            firstFailed = true;
        }
    }

    // Unlock next rule if all current ones pass
    let passedCount = 0;
    for (let i = 0; i < unlockedCount && i < rules.length; i++) {
        if (pw.length > 0 && rules[i].check(pw)) passedCount++;
    }

    if (passedCount === unlockedCount && unlockedCount < rules.length) {
        unlockedCount++;
        renderRules(pw);
        return;
    }

    charCount.textContent = `${[...pw].length} 个字符`;
    progress.innerHTML = `${passedCount}/<span>${rules.length}</span> 条规则`;

    if (passedCount === rules.length && pw.length > 0) {
        victory.classList.remove('hidden');
        victoryCount.textContent = rules.length;
    } else {
        victory.classList.add('hidden');
    }
}

input.addEventListener('input', () => {
    renderRules(input.value);
});

window.shareResult = function() {
    const text = `🔐 密码地狱 第${dayNum}期\n我通过了全部 ${rules.length} 条变态规则！\n你也来试试？`;
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            const btn = document.getElementById('share-btn');
            btn.textContent = '✅ 已复制到剪贴板';
            setTimeout(() => btn.textContent = '📤 分享战绩', 2000);
        });
    }
};

renderRules('');
