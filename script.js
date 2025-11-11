// script.js

const quizData = [
    {
        question: "Q1: 色相環で反対側に位置し、最も対照的な色の組み合わせを何と呼びますか？",
        options: ["(a) 同一色相配色", "(b) 類似色相配色", "(c) 補色色相配色", "(d) 対照色相配色"],
        answer: "(c) 補色色相配色"
    },
    {
        question: "Q2: PCCS (日本色研配色体系) のトーンのうち、彩度が最も高いトーンは何ですか？",
        options: ["(a) v (ビビッド)", "(b) b (ブライト)", "(c) dp (ディープ)", "(d) sf (ストロング)"],
        answer: "(a) v (ビビッド)"
    },
    {
        question: "Q3: 補色関係にある片方の色を左右に分裂させた３色配色を何と呼びますか？",
        options: ["(a) トリコロール", "(b) スプリットコンプリメンタリー", "(c) ドミナント・カラー配色", "(d) フォカマイユ配色"],
        answer: "(b) スプリットコンプリメンタリー"
    },
    {
        question: "Q4: 配色技法の一つである「グラデーション配色」の説明として最も適切なものはどれですか？",
        options: ["(a) 同一トーンで色相を段階的に変化させる配色", "(b) 色相、明度、彩度のいずれかを段階的に変化させる配色", "(c) 補色同士を使い、強い対比効果を狙う配色", "(d) 無彩色と有彩色を組み合わせた配色"],
        answer: "(b) 色相、明度、彩度のいずれかを段階的に変化させる配色"
    },
    {
        question: "Q5: 明るい色（高明度）の持つイメージとして、適切でないものはどれですか？",
        options: ["(a) 軽快", "(b) 柔らかい", "(c) 幼い", "(d) 堅い"],
        answer: "(d) 堅い"
    },
    {
        question: "Q6: 暖色系の色の組み合わせで、暖かく心地よい感じを与える配色を何と呼びますか？",
        options: ["(a) ハーモニー配色", "(b) カマイユ配色", "(c) ドミナント・カラー配色", "(d) ドミナント・トーン配色"],
        answer: "(a) ハーモニー配色"
    },
    {
        question: "Q7: 明度差が小さく、色の違いがわずかな配色で、柔らかくぼんやりした印象を与えるのはどれですか？",
        options: ["(a) トーナル配色", "(b) カマイユ配色", "(c) フォカマイユ配色", "(d) 対照配色"],
        answer: "(b) カマイユ配色"
    },
    {
        question: "Q8: 面積効果として、同じ色でも、大きな面積で見ると色がどのように変化して見える傾向がありますか？",
        options: ["(a) 明度が高く、彩度が低く見える", "(b) 明度が低く、彩度が高く見える", "(c) 明度が低く、彩度が低く見える", "(d) 明度が高く、彩度が高く見える"],
        answer: "(d) 明度が高く、彩度が高く見える"
    },
    {
        question: "Q9: JIS（日本工業規格）では、赤・黄・緑・青の4色と、これらの中間色として定められた8色を合わせて、色相環は何色相で構成されていますか？",
        options: ["(a) 10色相", "(b) 12色相", "(c) 15色相", "(d) 24色相"],
        answer: "(b) 12色相"
    },
    {
        question: "Q10: 色の三属性（色相、明度、彩度）の全てに大きな差をつけた、最も対照的な配色を何と呼びますか？",
        options: ["(a) ビコロール配色", "(b) トリコロール配色", "(c) ダイアード配色", "(d) アクセント配色"],
        answer: "(a) ビコロール配色"
    }
];

let currentQuiz = 0;
let score = 0;
let selectedOption = null;
let hasAnswered = false;

const totalQuestions = quizData.length;

// DOM要素の取得
const quizContainer = document.getElementById('quiz-container');
const progressText = document.getElementById('progress-text');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextButton = document.getElementById('next-button');
const retryButton = document.getElementById('retry-button');
const resultArea = document.getElementById('result-area');

// 2. クイズの表示 (初期状態およびリセット時に使用)
function loadQuiz() {
    quizContainer.classList.remove('answered', 'finished');
    resultArea.innerHTML = '';
    resultArea.className = 'result-area';
    nextButton.textContent = '回答する';
    nextButton.disabled = true;
    nextButton.style.display = 'block';
    retryButton.style.display = 'none';
    selectedOption = null;
    hasAnswered = false;

    if (currentQuiz < totalQuestions) {
        // 問題進行状況の表示を更新
        progressText.textContent = `第 ${currentQuiz + 1} 問 / 全 ${totalQuestions} 問`;

        const currentData = quizData[currentQuiz];
        questionText.textContent = currentData.question;
        optionsContainer.innerHTML = '';

        currentData.options.forEach(option => {
            const div = document.createElement('div');
            div.classList.add('option');
            div.textContent = option;
            div.addEventListener('click', () => selectOption(div, option));
            optionsContainer.appendChild(div);
        });
    } else {
        // 全問終了処理
        finishQuiz();
    }
}

// 3. クイズ終了時の処理
function finishQuiz() {
    quizContainer.classList.add('finished');
    progressText.textContent = '';

    // 正答率の計算と表示
    const accuracyRate = Math.round((score / totalQuestions) * 100);

    questionText.textContent = `✨ クイズ終了！ ${totalQuestions} 問中 ${score} 問正解でした。`;
    optionsContainer.innerHTML = '';
    nextButton.style.display = 'none';

    resultArea.textContent = `最終正答率: ${accuracyRate}%`;
    resultArea.classList.add('correct');

    retryButton.style.display = 'block';
}

// 4. 選択肢のクリック処理
function selectOption(element, option) {
    if (hasAnswered) return;

    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected');
    });

    element.classList.add('selected');
    selectedOption = option;
    nextButton.disabled = false;
}

// 5. 「回答する」ボタンのクリック処理
nextButton.addEventListener('click', () => {
    if (hasAnswered) {
        // 次のステップへ
        currentQuiz++;
        loadQuiz();
        return;
    }

    if (!selectedOption) return;

    hasAnswered = true;
    quizContainer.classList.add('answered');

    const currentData = quizData[currentQuiz];
    const isCorrect = selectedOption === currentData.answer;

    // スコアの更新
    if (isCorrect) {
        score++;
    }

    // 結果の表示
    resultArea.className = 'result-area';
    if (isCorrect) {
        resultArea.classList.add('correct');
        resultArea.innerHTML = '✅ 正解！';
    } else {
        resultArea.classList.add('incorrect');
        resultArea.innerHTML = `❌ 不正解...正解は「${currentData.answer}」です`;
    }

    // 正解・不正解の選択肢にクラスを付与
    document.querySelectorAll('.option').forEach(opt => {
        if (opt.textContent === currentData.answer) {
            opt.classList.add('correct-answer');
        } else if (opt.classList.contains('selected')) {
            opt.classList.add('wrong-answer');
        }
    });

    // ボタンのテキストを変更
    nextButton.textContent = (currentQuiz < totalQuestions - 1) ? '次の問題へ' : '結果を見る';
});

// 6. 「もう一度挑戦する」ボタンのクリック処理
retryButton.addEventListener('click', () => {
    currentQuiz = 0;
    score = 0;
    loadQuiz();
});

// 最初のクイズをロード
loadQuiz();