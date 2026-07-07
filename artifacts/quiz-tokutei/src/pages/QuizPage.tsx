import React, { useState, useEffect, useMemo } from 'react';
import { questions, type Question } from '@/data/questions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, CheckCircle2, XCircle, Info, RotateCcw, Home, Clock, Trophy, PlayCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

type Screen = "home" | "quiz" | "results";
type Mode = "all" | "gakka" | "jitsugi" | null;

function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

const formatTime = (seconds: number) => {
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
};

export default function QuizPage() {
  const [screen, setScreen] = useState<Screen>("home");
  const [mode, setMode] = useState<Mode>(null);
  const [currentQuestions, setCurrentQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({}); // { questionId: selectedKey }
  const [showExplanation, setShowExplanation] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimerSeconds(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const startQuiz = (selectedMode: Mode) => {
    let filtered = [];
    if (selectedMode === "all") {
      filtered = [...questions];
    } else {
      filtered = questions.filter(q => q.section === selectedMode);
    }
    
    setCurrentQuestions(shuffleArray(filtered));
    setMode(selectedMode);
    setCurrentIndex(0);
    setAnswers({});
    setShowExplanation(false);
    setTimerSeconds(0);
    setScreen("quiz");
    setIsTimerRunning(true);
  };

  const handleAnswer = (key: string) => {
    const currentQuestion = currentQuestions[currentIndex];
    if (answers[currentQuestion.id]) return; // already answered
    
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: key }));
  };

  const handleNext = () => {
    if (currentIndex + 1 < currentQuestions.length) {
      setCurrentIndex(prev => prev + 1);
      setShowExplanation(false);
    } else {
      setIsTimerRunning(false);
      setScreen("results");
    }
  };

  // Result Calculations
  const results = useMemo(() => {
    let correctCount = 0;
    let gakkaCorrect = 0;
    let gakkaTotal = 0;
    let jitsugiCorrect = 0;
    let jitsugiTotal = 0;

    currentQuestions.forEach(q => {
      const isCorrect = answers[q.id] === q.correctAnswer;
      if (isCorrect) correctCount++;
      
      if (q.section === "gakka") {
        gakkaTotal++;
        if (isCorrect) gakkaCorrect++;
      } else if (q.section === "jitsugi") {
        jitsugiTotal++;
        if (isCorrect) jitsugiCorrect++;
      }
    });

    let isPass = false;
    if (mode === "gakka") {
      isPass = gakkaCorrect >= 20; // 20/30
    } else if (mode === "jitsugi") {
      isPass = jitsugiCorrect >= 6; // 6/10
    } else if (mode === "all") {
      isPass = gakkaCorrect >= 20 && jitsugiCorrect >= 6;
    }

    return {
      total: currentQuestions.length,
      correct: correctCount,
      wrong: currentQuestions.length - correctCount,
      gakkaCorrect,
      gakkaTotal,
      jitsugiCorrect,
      jitsugiTotal,
      isPass
    };
  }, [currentQuestions, answers, mode]);

  const renderHome = () => (
    <div className="w-full max-w-2xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="text-center space-y-4 pt-12 pb-6">
        <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4 shadow-inner">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-xl">
            特
          </div>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-primary">
          Quiz 特定技能 電気電子機器組立て
        </h1>
        <p className="text-lg text-muted-foreground font-medium">
          Ujian Sertifikasi Keahlian Khusus Jepang - Bidang Elektronik
        </p>
      </div>

      <div className="grid gap-4">
        <Button 
          size="xl" 
          onClick={() => startQuiz("all")}
          className="w-full shadow-lg hover:shadow-xl transition-all font-semibold"
          data-testid="btn-mode-all"
        >
          <PlayCircle className="w-6 h-6 mr-3" />
          Mulai Quiz (Semua 40 Soal)
        </Button>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button 
            variant="outline" 
            size="xl"
            onClick={() => startQuiz("gakka")}
            className="w-full border-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-200"
            data-testid="btn-mode-gakka"
          >
            Latihan Bagian: 学科試験 (30 Soal)
          </Button>
          <Button 
            variant="outline" 
            size="xl"
            onClick={() => startQuiz("jitsugi")}
            className="w-full border-2 hover:bg-amber-50 dark:hover:bg-amber-900/20 hover:border-amber-200"
            data-testid="btn-mode-jitsugi"
          >
            Latihan Bagian: 実技試験 (10 Soal)
          </Button>
        </div>
      </div>

      <Card className="mt-8 border-none bg-white/50 dark:bg-black/20 backdrop-blur">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Trophy className="w-5 h-5 text-accent" /> Kriteria Kelulusan
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-4 bg-background/50 p-3 rounded-lg border">
            <Badge variant="gakka" className="text-sm shrink-0">学科試験</Badge>
            <span className="text-sm font-medium">Lulus jika ≥ 20 dari 30 soal benar (65%)</span>
          </div>
          <div className="flex items-center gap-4 bg-background/50 p-3 rounded-lg border">
            <Badge variant="jitsugi" className="text-sm shrink-0">実技試験</Badge>
            <span className="text-sm font-medium">Lulus jika ≥ 6 dari 10 soal benar (60%)</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderQuiz = () => {
    const currentQuestion = currentQuestions[currentIndex];
    const isAnswered = !!answers[currentQuestion?.id];
    const selectedAnswer = answers[currentQuestion?.id];
    const isCorrect = isAnswered && selectedAnswer === currentQuestion?.correctAnswer;
    const progress = ((currentIndex + 1) / currentQuestions.length) * 100;

    return (
      <div className="w-full max-w-3xl mx-auto space-y-6 pb-20">
        {/* Header */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-card p-4 rounded-2xl shadow-sm border sticky top-4 z-10">
          <div className="flex-1 w-full space-y-2">
            <div className="flex justify-between text-sm font-semibold text-muted-foreground">
              <span>Soal {currentIndex + 1} dari {currentQuestions.length}</span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" /> {formatTime(timerSeconds)}
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>

        {/* Question Card */}
        <Card className="border-t-4 border-t-primary shadow-md">
          <CardHeader className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="font-bold px-3 text-sm">問題 {currentIndex + 1}</Badge>
              {currentQuestion.section === "gakka" ? (
                <Badge variant="gakka">学科試験 (Akademik)</Badge>
              ) : (
                <Badge variant="jitsugi">実技試験 (Praktik)</Badge>
              )}
            </div>
            <CardTitle className="text-2xl md:text-3xl leading-snug font-bold mt-4 font-sans">
              {currentQuestion.questionJa}
            </CardTitle>
            {currentQuestion.questionNote && (
              <p className="text-muted-foreground font-medium text-sm">
                ({currentQuestion.questionNote})
              </p>
            )}
          </CardHeader>

          {currentQuestion.imagePath && (
            <div className="px-6 pb-2">
              <img
                src={`${import.meta.env.BASE_URL}${currentQuestion.imagePath}`}
                alt="Gambar soal"
                className="mx-auto max-h-80 w-auto rounded-xl border border-border shadow-sm object-contain bg-white"
              />
            </div>
          )}

          <CardContent className="space-y-3 pt-4">
            <div className="grid grid-cols-1 gap-3">
              {currentQuestion.options.map(opt => {
                const isSelected = selectedAnswer === opt.key;
                const isActuallyCorrect = currentQuestion.correctAnswer === opt.key;
                
                let variant: "outline" | "correct" | "wrong" = "outline";
                let btnClass = "w-full justify-start text-left h-auto py-4 px-5 text-base md:text-lg relative overflow-hidden transition-all duration-300 border-2";
                
                if (isAnswered) {
                  if (isActuallyCorrect) {
                    variant = "correct";
                    btnClass += " ring-2 ring-correct ring-offset-2 scale-[1.02] shadow-lg z-10";
                  } else if (isSelected) {
                    variant = "wrong";
                    btnClass += " animate-shake";
                  } else {
                    btnClass += " opacity-40 grayscale";
                  }
                } else {
                  btnClass += " hover:border-primary hover:bg-primary/5 hover:scale-[1.01]";
                }

                return (
                  <Button 
                    key={opt.key} 
                    variant={variant} 
                    className={btnClass}
                    onClick={() => handleAnswer(opt.key)}
                    disabled={isAnswered}
                    data-testid={`btn-answer-${opt.key}`}
                  >
                    <div className="flex items-center gap-4 w-full">
                      <div className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 font-bold transition-colors",
                        isAnswered && isActuallyCorrect ? "border-white bg-white/20" : 
                        isAnswered && isSelected && !isActuallyCorrect ? "border-white bg-white/20" :
                        "border-muted-foreground/30 bg-background/50 text-foreground"
                      )}>
                        {opt.key}
                      </div>
                      <span className="flex-1 font-medium whitespace-normal">{opt.text}</span>
                    </div>
                  </Button>
                );
              })}
            </div>

            {/* Post-Answer Section */}
            {isAnswered && (
              <div className="mt-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t">
                  <div className={cn(
                    "text-xl font-bold flex items-center gap-2", 
                    isCorrect ? "text-correct" : "text-destructive"
                  )}>
                    {isCorrect ? <CheckCircle2 className="h-7 w-7" /> : <XCircle className="h-7 w-7" />}
                    {isCorrect ? "Benar!" : "Salah"}
                  </div>
                  <Button 
                    size="lg"
                    onClick={handleNext} 
                    data-testid="btn-next"
                    className="w-full sm:w-auto font-bold gap-2 pl-8 pr-6 shadow-md group h-14 text-lg"
                  >
                    {currentIndex + 1 < currentQuestions.length ? "Soal Berikutnya" : "Lihat Hasil"}
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>
                
                <Card className="border-l-4 border-l-accent bg-accent/5 shadow-none overflow-hidden">
                  <button 
                    onClick={() => setShowExplanation(!showExplanation)}
                    className="w-full text-left p-4 flex items-center justify-between hover:bg-accent/10 transition-colors focus:outline-none focus:bg-accent/10"
                    data-testid="btn-toggle-explanation"
                  >
                    <span className="font-bold flex items-center gap-2 text-foreground">
                      <Info className="h-5 w-5 text-accent" />
                      Penjelasan & Terjemahan
                    </span>
                    <span className="text-sm font-medium text-accent hover:underline">
                      {showExplanation ? "Sembunyikan" : "Tampilkan"}
                    </span>
                  </button>
                  
                  {showExplanation && (
                    <CardContent className="space-y-5 pt-0 pb-5 animate-in slide-in-from-top-2 text-sm md:text-base">
                      <div className="space-y-2">
                        <div className="font-bold text-primary text-xs uppercase tracking-wider bg-primary/10 inline-block px-2 py-1 rounded">Terjemahan Pertanyaan</div>
                        <p className="text-foreground font-medium leading-relaxed bg-white/50 dark:bg-black/20 p-3 rounded border">
                          {currentQuestion.translationId}
                        </p>
                      </div>
                      <div className="space-y-2">
                        <div className="font-bold text-accent-foreground text-xs uppercase tracking-wider bg-accent/20 inline-block px-2 py-1 rounded">Pembahasan</div>
                        <p className="text-foreground whitespace-pre-wrap leading-relaxed bg-white/50 dark:bg-black/20 p-4 rounded border font-medium">
                          {currentQuestion.explanationId}
                        </p>
                      </div>
                    </CardContent>
                  )}
                </Card>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderResults = () => {
    const { total, correct, wrong, gakkaCorrect, gakkaTotal, jitsugiCorrect, jitsugiTotal, isPass } = results;
    const percentage = Math.round((correct / total) * 100);
    
    return (
      <div className="w-full max-w-2xl mx-auto space-y-6 animate-in fade-in zoom-in-95 duration-500 py-8">
        <Card className={cn(
          "border-t-8 shadow-xl text-center overflow-hidden",
          isPass ? "border-t-correct" : "border-t-destructive"
        )}>
          <div className={cn(
            "w-full py-4 text-white font-bold text-xl tracking-wider uppercase",
            isPass ? "bg-correct" : "bg-destructive"
          )}>
            {isPass ? "Selamat! Anda Lulus" : "Maaf, Anda Belum Lulus"}
          </div>
          
          <CardHeader className="pt-8 pb-4">
            <div className="mx-auto w-32 h-32 rounded-full border-8 flex items-center justify-center mb-4" 
              style={{ borderColor: isPass ? "hsl(var(--correct))" : "hsl(var(--destructive))" }}>
              <div className="text-4xl font-bold">{percentage}%</div>
            </div>
            <CardTitle className="text-3xl font-bold">
              {correct} <span className="text-muted-foreground text-xl">/ {total} Benar</span>
            </CardTitle>
            <CardDescription className="text-base flex items-center justify-center gap-2 mt-2">
              <Clock className="w-4 h-4" /> Waktu: {formatTime(timerSeconds)}
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-correct/10 border border-correct/20 p-4 rounded-xl">
                <div className="text-correct text-sm font-bold uppercase tracking-wider mb-1">Benar</div>
                <div className="text-2xl font-bold text-correct">{correct}</div>
              </div>
              <div className="bg-destructive/10 border border-destructive/20 p-4 rounded-xl">
                <div className="text-destructive text-sm font-bold uppercase tracking-wider mb-1">Salah</div>
                <div className="text-2xl font-bold text-destructive">{wrong}</div>
              </div>
            </div>

            {(mode === "all" || mode === "gakka") && gakkaTotal > 0 && (
              <div className="bg-muted p-4 rounded-xl text-left space-y-2">
                <div className="flex justify-between items-center">
                  <Badge variant="gakka">学科試験 (Akademik)</Badge>
                  <span className={cn(
                    "font-bold", 
                    gakkaCorrect >= 20 ? "text-correct" : "text-destructive"
                  )}>
                    {gakkaCorrect} / {gakkaTotal}
                  </span>
                </div>
                <Progress value={(gakkaCorrect / gakkaTotal) * 100} className="h-2" />
                <p className="text-xs text-muted-foreground">Syarat lulus: 20 benar</p>
              </div>
            )}

            {(mode === "all" || mode === "jitsugi") && jitsugiTotal > 0 && (
              <div className="bg-muted p-4 rounded-xl text-left space-y-2">
                <div className="flex justify-between items-center">
                  <Badge variant="jitsugi">実技試験 (Praktik)</Badge>
                  <span className={cn(
                    "font-bold", 
                    jitsugiCorrect >= 6 ? "text-correct" : "text-destructive"
                  )}>
                    {jitsugiCorrect} / {jitsugiTotal}
                  </span>
                </div>
                <Progress value={(jitsugiCorrect / jitsugiTotal) * 100} className="h-2" />
                <p className="text-xs text-muted-foreground">Syarat lulus: 6 benar</p>
              </div>
            )}
          </CardContent>
          
          <CardFooter className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-muted/50 py-6">
            <Button 
              variant="outline" 
              size="xl" 
              onClick={() => setScreen("home")}
              className="w-full bg-background"
              data-testid="btn-go-home"
            >
              <Home className="w-5 h-5 mr-2" /> Kembali ke Menu
            </Button>
            <Button 
              size="xl" 
              onClick={() => startQuiz(mode)}
              className="w-full font-bold shadow-md"
              data-testid="btn-retry"
            >
              <RotateCcw className="w-5 h-5 mr-2" /> Coba Lagi
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  };

  return (
    <div className="min-h-[100dvh] bg-background w-full px-4 py-6 md:py-12">
      {screen === "home" && renderHome()}
      {screen === "quiz" && renderQuiz()}
      {screen === "results" && renderResults()}
    </div>
  );
}
