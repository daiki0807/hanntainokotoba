import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, X, Star, Trophy, BookOpen } from 'lucide-react';

const QuizApp = () => {
  const [gameState, setGameState] = useState('start'); // start, playing, result
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null); // 'correct' or 'incorrect'
  const [shuffledOptions, setShuffledOptions] = useState([]);
  const [isRetrying, setIsRetrying] = useState(false);

  // 問題データ（2年生までの配当漢字に限定。3年生以上はひらがな）
  // 修正：暗い→くらい、短い→みじかい、暑い→あつい、寒い→さむい、勝つ→かつ、負ける→まける、等
  const allQuestions = [
    // --- 教科書の内容 ---
    { word: '大きい', answer: '小さい', type: 'basic', options: ['広い', '小さい', 'ほそい'] },
    { word: '強い', answer: '弱い', type: 'basic', options: ['わるい', '弱い', 'くらい'] },
    { word: '遠い', answer: '近い', type: 'basic', options: ['近い', 'おそい', 'はやい'] },
    { word: '売る', answer: '買う', type: 'basic', options: ['帰る', '買う', '会う'] },
    { word: '前', answer: '後ろ', type: 'basic', options: ['横', '後ろ', '中'] },
    { word: '右', answer: '左', type: 'basic', options: ['上', '左', '下'] },
    { word: '明るい', answer: 'くらい', type: 'basic', options: ['くろい', 'おもい', 'くらい'] },
    { word: '多い', answer: '少ない', type: 'basic', options: ['少し', '少ない', '小さい'] },
    { word: '古い', answer: '新しい', type: 'basic', options: ['ただしい', '新しい', 'うつくしい'] },
    { word: 'あげる', context: '（手を）', answer: 'さげる', type: 'context', options: ['さげる', 'まげる', 'なげる'] },
    { word: 'あける', context: '（ドアを）', answer: 'しめる', type: 'context', options: ['とめる', 'きめる', 'しめる'] },
    { word: '広い', answer: 'せまい', type: 'basic', options: ['ひくい', 'せまい', 'ちかい'] },
    { word: '高い', context: '（山）', answer: 'ひくい', type: 'context', options: ['やすい', 'ひくい', 'みじかい'] },
    { word: '高い', context: '（ねだん）', answer: 'やすい', type: 'context', options: ['ひくい', 'やすい', 'わるい'] },

    // --- オリジナル追加問題 ---
    { word: '長い', answer: 'みじかい', type: 'original', options: ['まるい', 'みじかい', 'ふとい'] },
    { word: 'あつい', answer: 'さむい', type: 'original', options: ['ぬるい', 'つめたい', 'さむい'] },
    { word: '行く', answer: '帰る', type: 'original', options: ['来る', '帰る', '走る'] },
    { word: '入る', answer: '出る', type: 'original', options: ['出す', '出る', 'とじる'] },
    { word: 'かつ', answer: 'まける', type: 'original', options: ['にげる', 'まける', 'おわる'] },
  ];

  const [quizQuestions, setQuizQuestions] = useState([]);

  // ゲーム開始処理
  const startGame = () => {
    const shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
    setQuizQuestions(shuffled.slice(0, 10));
    setCurrentQuestionIndex(0);
    setScore(0);
    setGameState('playing');
    setFeedback(null);
    setIsRetrying(false);
  };

  // 選択肢シャッフル
  useEffect(() => {
    if (gameState === 'playing' && quizQuestions[currentQuestionIndex]) {
      const currentQ = quizQuestions[currentQuestionIndex];
      const opts = [...currentQ.options].sort(() => 0.5 - Math.random());
      setShuffledOptions(opts);
      setIsRetrying(false);
    }
  }, [currentQuestionIndex, gameState, quizQuestions]);

  // 回答処理
  const handleAnswer = (selectedOption) => {
    if (feedback) return;

    const currentQ = quizQuestions[currentQuestionIndex];
    const isCorrect = selectedOption === currentQ.answer;

    if (isCorrect) {
      if (!isRetrying) {
        setScore(prev => prev + 1);
      }
      setFeedback('correct');

      setTimeout(() => {
        setFeedback(null);
        if (currentQuestionIndex < quizQuestions.length - 1) {
          setCurrentQuestionIndex(prev => prev + 1);
        } else {
          setGameState('result');
        }
      }, 1500);

    } else {
      setFeedback('incorrect');
      setIsRetrying(true);
      setTimeout(() => {
        setFeedback(null);
      }, 1200);
    }
  };

  // --- 画面コンポーネント ---

  const StartScreen = () => (
    <div className="flex flex-col items-center justify-center h-full p-4 text-center space-y-6 bg-sky-50 animate-fade-in w-full">
      <div className="bg-white p-4 rounded-full shadow-lg border-4 border-sky-100">
        <BookOpen className="w-12 h-12 text-blue-500" />
      </div>

      <div>
        <h1 className="text-3xl md:text-5xl font-black text-gray-800 tracking-wider mb-2">
          <span className="text-blue-500">はんたい</span>
          <span className="text-pink-500">ことば</span>
          <br />
          クイズ
        </h1>
        <p className="text-lg text-gray-600 font-bold mt-2">2ねんせいのみんな、<br />ちょうせんしよう！</p>
      </div>

      <button
        onClick={startGame}
        className="group relative inline-flex items-center justify-center px-8 py-4 bg-blue-500 text-white text-xl md:text-2xl font-bold rounded-full shadow-xl hover:bg-blue-600 transition-all hover:scale-105 active:scale-95"
      >
        <Play className="w-6 h-6 mr-2 fill-current" />
        スタート！
      </button>
    </div>
  );

  const QuizScreen = () => {
    const question = quizQuestions[currentQuestionIndex];
    if (!question) return null;

    return (
      <div className="flex flex-col h-full w-full max-w-4xl mx-auto p-2 md:p-4">

        {/* ヘッダー: コンパクトに */}
        <div className="flex flex-col w-full mb-2 flex-shrink-0">
          <div className="flex justify-between items-end mb-1 px-1">
            <span className="text-base font-bold text-gray-500">もんだい {currentQuestionIndex + 1}</span>
            <span className="text-xs font-bold text-gray-400">あと {quizQuestions.length - currentQuestionIndex - 1} もん</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 shadow-inner">
            <div
              className="bg-green-400 h-3 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* メインエリア: 残りの高さを最大限使う */}
        <div className="flex-1 flex flex-col items-center justify-between w-full min-h-0">

          {/* 問題カード: 余白を調整して高さを抑える */}
          <div className="w-full bg-white rounded-2xl shadow-lg border-b-4 border-blue-100 p-4 md:p-8 mb-4 text-center relative overflow-hidden flex flex-col justify-center items-center flex-grow-[2] max-h-[50vh]">
            {question.context && (
              <div className="inline-block bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-base font-bold mb-2">
                {question.context}
              </div>
            )}

            <div className="flex flex-col items-center justify-center">
              <h2 className="text-5xl md:text-7xl font-black text-gray-800 mb-2">
                {question.word}
              </h2>
              <p className="text-xl md:text-2xl text-gray-500 font-bold">
                の はんたいは？
              </p>
            </div>

            {/* フィードバック */}
            {feedback === 'correct' && (
              <div className="absolute inset-0 bg-green-500/90 flex flex-col items-center justify-center animate-bounce-in z-20 backdrop-blur-sm">
                <div className="w-24 h-24 border-8 border-white rounded-full flex items-center justify-center mb-2">
                  <div className="w-14 h-14 bg-white rounded-full"></div>
                </div>
                <div className="text-white text-3xl font-black tracking-widest">せいかい！</div>
              </div>
            )}
            {feedback === 'incorrect' && (
              <div className="absolute inset-0 bg-blue-500/90 flex flex-col items-center justify-center animate-shake z-20 backdrop-blur-sm">
                <X className="w-24 h-24 text-white mb-2" strokeWidth={4} />
                <div className="text-white text-3xl font-black tracking-widest">ちがうよ...</div>
                <div className="text-white text-lg font-bold mt-1">もういちど えらんでね！</div>
              </div>
            )}
          </div>

          {/* 選択肢ボタン: 画面下部に収まるようにGrid調整 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full flex-shrink-0 mb-2">
            {shuffledOptions.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(option)}
                disabled={feedback !== null}
                className="
                  py-4 px-2 
                  bg-orange-100 hover:bg-orange-200 
                  text-orange-900 text-2xl md:text-3xl font-bold 
                  rounded-xl shadow-md 
                  transform transition active:scale-95 hover:-translate-y-1 
                  border-b-4 border-orange-300 
                  disabled:opacity-50 disabled:transform-none disabled:hover:bg-orange-100
                  flex items-center justify-center
                  min-h-[70px]
                "
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const ResultScreen = () => {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6 bg-white rounded-3xl animate-fade-in text-center space-y-6 w-full">
        <div className="relative">
          <Trophy className="w-32 h-32 text-yellow-400 drop-shadow-xl animate-bounce" />
          <div className="absolute -top-4 -right-4">
            <Star className="w-10 h-10 text-orange-400 fill-current animate-spin-slow" />
          </div>
        </div>

        <div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-800 mb-2">
            よくできました！
          </h2>
          <p className="text-xl font-bold text-gray-600">
            ぜんぶ クリアしたね
          </p>
        </div>

        <button
          onClick={startGame}
          className="flex items-center px-8 py-4 bg-green-500 text-white text-xl font-bold rounded-full shadow-lg hover:bg-green-600 transition-all hover:scale-105 active:scale-95"
        >
          <RotateCcw className="w-6 h-6 mr-2" />
          もういちど やる
        </button>
      </div>
    );
  };

  return (
    <div className="w-full h-[100dvh] bg-sky-100 flex items-center justify-center font-sans overflow-hidden p-2">
      {/* アプリコンテナ */}
      <div className="w-full h-full md:max-w-4xl md:h-[90vh] bg-white rounded-2xl md:rounded-[30px] shadow-2xl overflow-hidden relative border-4 border-white ring-4 ring-sky-200 flex flex-col">

        {/* 背景装飾 */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-sky-50 to-transparent -z-0"></div>
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-yellow-50 rounded-full opacity-50 blur-3xl -z-0 transform translate-x-1/2 translate-y-1/2"></div>

        <div className="relative z-10 flex-1 w-full h-full overflow-hidden">
          {gameState === 'start' && <StartScreen />}
          {gameState === 'playing' && <QuizScreen />}
          {gameState === 'result' && <ResultScreen />}
        </div>

      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.98); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes bounce-in {
          0% { transform: scale(0.3); opacity: 0; }
          50% { transform: scale(1.05); opacity: 1; }
          70% { transform: scale(0.9); }
          100% { transform: scale(1); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-fade-in { animation: fade-in 0.4s ease-out; }
        .animate-bounce-in { animation: bounce-in 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
        .animate-shake { animation: shake 0.4s ease-in-out; }
        .animate-spin-slow { animation: spin-slow 8s linear infinite; }
      `}</style>
    </div>
  );
};

export default QuizApp;
