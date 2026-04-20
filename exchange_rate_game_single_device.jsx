import React, { useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { ArrowUpRight, ArrowDownRight, Coins, DollarSign, Trophy, RotateCcw, Newspaper, Save, BarChart3, AlertTriangle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const initialCash = 1000000;
const feeRate = 0.01;

function makeRounds() {
  return [
    { day: 1, date: '2026-02-02', rate: 1453.64, topic: '무역정책', news: '2월 시작과 함께 대외 통상 변수에 대한 경계가 이어졌습니다.', hint: '무역 불확실성은 안전자산 선호를 자극할 수 있습니다.', event: null },
    { day: 2, date: '2026-02-03', rate: 1447.68, topic: '반도체', news: 'AI 수요와 반도체 기대가 한국 수출 심리를 지지했습니다.', hint: '수출 기대가 커지면 원화 강세 재료가 될 수 있습니다.', event: null },
    { day: 3, date: '2026-02-04', rate: 1461.21, topic: '금리', news: '미국 금리 경로에 대한 경계감이 다시 커졌습니다.', hint: '미국 금리 기대가 높아지면 달러 강세 압력이 생길 수 있습니다.', event: null },
    { day: 4, date: '2026-02-05', rate: 1471.78, topic: '자금 흐름', news: '안전자산 선호와 달러 수요가 확대되며 환율이 올랐습니다.', hint: '불확실성이 커질수록 달러 수요가 강해질 수 있습니다.', event: { title: '초반 달러 강세', description: '2월 초 환율이 월중 고점 부근까지 상승했습니다.', teacherPoint: '초반 강달러 구간에서 추격 매수와 관망을 비교할 수 있어요.' } },
    { day: 5, date: '2026-02-06', rate: 1463.8, topic: '중앙은행', news: '정책 발언을 소화하며 환율이 일부 되돌림을 보였습니다.', hint: '시장은 발언의 방향뿐 아니라 강도도 함께 해석합니다.', event: null },
    { day: 6, date: '2026-02-09', rate: 1459.54, topic: '국제 정세', news: '국제 변수는 남아 있었지만 시장 불안이 다소 진정되었습니다.', hint: '위험 회피 심리가 완화되면 달러 강세도 약해질 수 있습니다.', event: null },
    { day: 7, date: '2026-02-10', rate: 1456.33, topic: '원자재', news: '원자재와 수입 부담 우려는 이어졌지만 상승세는 진정되었습니다.', hint: '원자재 가격은 수입국 통화에 부담이 될 수 있습니다.', event: null },
    { day: 8, date: '2026-02-11', rate: 1445.29, topic: '수출', news: '수출 흐름 개선 기대가 환율 하락 쪽에 힘을 보탰습니다.', hint: '수출 증가 기대는 원화 수요를 자극할 수 있습니다.', event: null },
    { day: 9, date: '2026-02-12', rate: 1441.9, topic: '반도체', news: '반도체와 AI 관련 수출 기대가 이어졌습니다.', hint: '주력 산업 수출 기대는 원화 강세 재료가 될 수 있습니다.', event: null },
    { day: 10, date: '2026-02-13', rate: 1440.71, topic: '자금 흐름', news: '달러 강세가 주춤하며 원화가 소폭 회복했습니다.', hint: '달러 수요가 줄면 환율이 내릴 수 있습니다.', event: { title: '중반 안정 구간 진입', description: '2월 중순으로 가며 환율이 점진적으로 낮아졌습니다.', teacherPoint: '시장이 이미 반영한 뉴스인지 판단하는 연습을 시킬 수 있어요.' } },
    { day: 11, date: '2026-02-16', rate: 1441.24, topic: '중앙은행', news: '정책 발표 대기 속에 시장은 관망세를 보였습니다.', hint: '큰 발표 전에는 환율이 좁은 범위에서 움직이기도 합니다.', event: null },
    { day: 12, date: '2026-02-17', rate: 1440.97, topic: '금리', news: '연준 의사록 공개를 앞두고 긴장감이 이어졌습니다.', hint: '연준 메시지는 달러 방향에 직접 영향을 줄 수 있습니다.', event: null },
    { day: 13, date: '2026-02-18', rate: 1441.16, topic: '금리', news: '연준 1월 의사록이 공개되며 물가와 금리 경로에 대한 경계가 유지됐습니다.', hint: '긴축이 오래 갈 수 있다는 해석은 달러 강세로 이어질 수 있습니다.', event: { title: '연준 의사록 공개', description: '연준 의사록에서 인플레이션 우려가 다시 부각됐습니다.', teacherPoint: '금리 인하 지연 기대가 환율에 어떻게 작용하는지 설명해 보세요.' } },
    { day: 14, date: '2026-02-19', rate: 1448.75, topic: '무역정책', news: '대외 통상 이슈와 달러 강세가 겹치며 환율이 반등했습니다.', hint: '무역 불확실성은 안전자산 선호와 연결될 수 있습니다.', event: null },
    { day: 15, date: '2026-02-20', rate: 1445.4, topic: '반도체', news: '2월 1~20일 수출 호조 기대가 원화 회복 요인으로 작용했습니다.', hint: '수출 호조는 원화 강세 기대를 높일 수 있습니다.', event: null },
    { day: 16, date: '2026-02-23', rate: 1443.21, topic: '수출', news: '2월 20일 기준 수출 증가 소식이 시장에 반영됐습니다.', hint: '실물경제 지표가 좋으면 통화 가치에 도움을 줄 수 있습니다.', event: null },
    { day: 17, date: '2026-02-24', rate: 1441.0, topic: '중앙은행', news: '한국은행 회의를 앞두고 환율이 비교적 안정적으로 움직였습니다.', hint: '정책 발표 전에는 관망 전략도 의미가 있습니다.', event: null },
    { day: 18, date: '2026-02-25', rate: 1427.93, topic: '중앙은행', news: '한국은행 관련 기대와 시장 안정 심리가 반영되며 환율이 월중 저점까지 내려왔습니다.', hint: '정책 불확실성이 줄어들면 환율이 안정될 수 있습니다.', event: { title: '2월 저점 형성', description: '2월 25일 환율은 약 1,427.93원으로 월중 최저치를 기록했습니다.', teacherPoint: '강달러 추세가 꺾였는지, 일시 조정인지 토론하기 좋아요.' } },
    { day: 19, date: '2026-02-26', rate: 1433.42, topic: '중앙은행', news: '정책 경로가 조금 더 명확해지며 변동성이 줄었습니다.', hint: '정책 경로가 명확해지면 시장 불안이 줄 수 있습니다.', event: null },
    { day: 20, date: '2026-02-27', rate: 1440.0, topic: '원자재', news: '월말에는 유가와 지정학 변수에 대한 경계가 다시 커졌습니다.', hint: '에너지 가격과 지정학 위험은 환율 상승 압력으로 이어질 수 있습니다.', event: null },
    { day: 21, date: '2026-03-02', rate: 1453.28, topic: '원자재', news: '2월 말부터 커진 에너지·지정학 불안이 3월 초 환율 상승으로 이어졌습니다.', hint: '위기 상황에서는 달러 같은 안전자산 선호가 커질 수 있습니다.', event: { title: '3월 초 재상승', description: '2월의 안정 흐름 뒤에 3월 초 환율이 다시 올라갔습니다.', teacherPoint: '환율은 한 방향으로만 움직이지 않는다는 점을 보여주기 좋습니다.' } },
    { day: 22, date: '2026-03-03', rate: 1484.18, topic: '국제 정세', news: '지정학 긴장과 위험 회피 심리가 겹치며 환율이 급등했습니다.', hint: '국제 정세 악화는 달러 강세 요인이 되기 쉽습니다.', event: null },
    { day: 23, date: '2026-03-04', rate: 1461.85, topic: '자금 흐름', news: '급등 뒤에는 차익 실현과 정책 기대가 일부 반영됐습니다.', hint: '급등장 뒤에는 되돌림도 자주 나타납니다.', event: null },
    { day: 24, date: '2026-03-05', rate: 1480.61, topic: '원자재', news: '유가와 중동 관련 긴장이 시장을 다시 자극했습니다.', hint: '에너지 수입 부담이 커지면 원화 약세 압력이 생길 수 있습니다.', event: null },
    { day: 25, date: '2026-03-06', rate: 1485.29, topic: '국제 정세', news: '위험 회피 심리가 강해지며 달러 선호가 이어졌습니다.', hint: '불확실성이 높을수록 달러 가치가 강해질 수 있습니다.', event: null },
    { day: 26, date: '2026-03-09', rate: 1465.94, topic: '중앙은행', news: '시장 충격 뒤에는 정책 대응 기대와 되돌림이 나타났습니다.', hint: '정책 기대는 급등한 환율을 일부 진정시킬 수 있습니다.', event: null },
    { day: 27, date: '2026-03-10', rate: 1473.88, topic: '금리', news: '미국 정책 경로와 달러 강세 기대가 다시 환율을 끌어올렸습니다.', hint: '미국 금리 기대가 올라가면 달러가 강해질 수 있습니다.', event: null },
    { day: 28, date: '2026-03-11', rate: 1476.84, topic: '무역정책', news: '대외 정책 불확실성이 이어지며 환율이 높은 수준을 유지했습니다.', hint: '정책 불확실성은 환율 변동성을 키우는 요인입니다.', event: null },
    { day: 29, date: '2026-03-12', rate: 1482.52, topic: '자금 흐름', news: '글로벌 자금이 안전자산 쪽으로 이동하며 환율이 다시 상승했습니다.', hint: '자금 이동은 환율에 빠르게 반영될 수 있습니다.', event: null },
    { day: 30, date: '2026-03-13', rate: 1502.85, topic: '국제 정세', news: '3월 중순 들어 위험 회피 심리가 강화되며 환율이 1,500원대를 넘었습니다.', hint: '여러 악재가 겹치면 환율이 급하게 움직일 수 있습니다.', event: { title: '1,500원대 진입', description: '3월 13일 환율은 약 1,502.85원으로 뛰었습니다.', teacherPoint: '환율은 금리만이 아니라 수출, 유가, 지정학, 정책, 자금 흐름이 함께 작동한다는 점을 정리하기 좋습니다.' } },
  ];
}

function formatWon(value) {
  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency: 'KRW',
    maximumFractionDigits: 0,
  }).format(value);
}

function formatUsd(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function clampNumber(value) {
  const parsed = Number(String(value).replace(/,/g, ''));
  return Number.isFinite(parsed) ? parsed : 0;
}

function getPerformanceLabel(profit) {
  if (profit > 120000) return '환율 흐름을 매우 잘 읽었어요';
  if (profit > 40000) return '좋은 전략을 세웠어요';
  if (profit >= 0) return '안정적으로 운영했어요';
  if (profit > -70000) return '조금 더 신중한 판단이 필요해요';
  return '리스크 관리 전략을 다시 세워보면 좋아요';
}

export default function ExchangeRateGameSingleDevice() {
  const [rounds, setRounds] = useState(() => makeRounds());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cash, setCash] = useState(initialCash);
  const [usd, setUsd] = useState(0);
  const [tradeInput, setTradeInput] = useState('200000');
  const [logs, setLogs] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [className, setClassName] = useState('1학년 1반');
  const [saveMessage, setSaveMessage] = useState('');

  const currentRound = rounds[currentIndex];
  const currentRate = currentRound.rate;
  const totalValue = cash + usd * currentRate;
  const profit = totalValue - initialCash;
  const progress = ((currentIndex + (submitted ? 1 : 0)) / rounds.length) * 100;
  const gameOver = currentIndex >= rounds.length - 1 && submitted;
  const inputValue = clampNumber(tradeInput);
  const performanceLabel = useMemo(() => getPerformanceLabel(profit), [profit]);

  const chartData = useMemo(
    () => rounds.map((round, index) => ({
      day: `Day ${round.day}`,
      rate: round.rate,
      revealed: index <= currentIndex ? round.rate : null,
    })),
    [rounds, currentIndex]
  );

  const buyUsd = () => {
    const wonToUse = Math.min(inputValue, cash);
    if (wonToUse <= 0 || submitted) return;
    const fee = wonToUse * feeRate;
    const netWon = wonToUse - fee;
    const boughtUsd = netWon / currentRate;
    setCash((prev) => prev - wonToUse);
    setUsd((prev) => prev + boughtUsd);
    setLogs((prev) => [
      { day: currentRound.day, action: '매수', detail: `${formatWon(wonToUse)}로 ${formatUsd(boughtUsd)} 매수 (수수료 ${formatWon(fee)})`, rate: currentRate },
      ...prev,
    ]);
  };

  const sellUsd = () => {
    if (submitted) return;
    const usdToSell = Math.min(inputValue, usd);
    if (usdToSell <= 0) return;
    const grossWon = usdToSell * currentRate;
    const fee = grossWon * feeRate;
    const netWon = grossWon - fee;
    setUsd((prev) => prev - usdToSell);
    setCash((prev) => prev + netWon);
    setLogs((prev) => [
      { day: currentRound.day, action: '매도', detail: `${formatUsd(usdToSell)} 매도 → ${formatWon(netWon)} 확보 (수수료 ${formatWon(fee)})`, rate: currentRate },
      ...prev,
    ]);
  };

  const holdPosition = () => {
    if (submitted) return;
    setLogs((prev) => [
      { day: currentRound.day, action: '관망', detail: '이번 라운드에서는 거래하지 않았습니다.', rate: currentRate },
      ...prev,
    ]);
    setSubmitted(true);
  };

  const endTurn = () => {
    if (submitted) {
      if (currentIndex < rounds.length - 1) {
        setCurrentIndex((prev) => prev + 1);
        setSubmitted(false);
      }
      return;
    }
    setSubmitted(true);
  };

  const saveResult = () => {
    const result = {
      studentName: studentName.trim() || '이름 미입력',
      className: className.trim() || '반 정보 없음',
      totalValue,
      profit,
      playedAt: new Date().toLocaleString('ko-KR'),
      strategy: performanceLabel,
      logs,
    };

    if (typeof window !== 'undefined') {
      const blob = new Blob([JSON.stringify(result, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${result.className}_${result.studentName}_환율게임결과.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }

    setSaveMessage('결과 파일이 기기에 저장되었습니다. 필요하면 교사에게 제출하거나 다시 확인할 수 있습니다.');
  };

  const resetGame = () => {
    setRounds(makeRounds());
    setCurrentIndex(0);
    setCash(initialCash);
    setUsd(0);
    setTradeInput('200000');
    setLogs([]);
    setSubmitted(false);
    setSaveMessage('');
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">환율 게임: 개인 학습용 시뮬레이션</h1>
            <p className="mt-2 text-sm md:text-base text-slate-600">30일 동안 뉴스, 이벤트, 환율 흐름을 읽고 달러를 사고팔아 최종 자산을 최대화해 보세요.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge className="rounded-full px-4 py-2 text-sm">시작 자금 {formatWon(initialCash)}</Badge>
            <Badge variant="secondary" className="rounded-full px-4 py-2 text-sm">수수료 1%</Badge>
            <Button variant="outline" className="rounded-2xl" onClick={resetGame}>
              <RotateCcw className="mr-2 h-4 w-4" /> 새 게임
            </Button>
          </div>
        </div>

        <Card className="rounded-3xl shadow-sm">
          <CardContent className="p-6">
            <div className="mb-3 flex items-center justify-between text-sm text-slate-600">
              <span>진행도</span>
              <span>{Math.min(currentIndex + 1, rounds.length)} / {rounds.length}일차</span>
            </div>
            <Progress value={progress} className="h-3" />
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <Card className="rounded-3xl shadow-sm">
              <CardHeader>
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <CardTitle className="text-2xl">Day {currentRound.day}</CardTitle>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="rounded-full px-4 py-2 text-base">1 USD = {currentRate.toLocaleString('ko-KR')} KRW</Badge>
                    <Badge variant="outline" className="rounded-full px-4 py-2 text-sm">주제: {currentRound.topic}</Badge>
                    <Badge variant="outline" className="rounded-full px-4 py-2 text-sm">날짜: {currentRound.date}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-3xl border bg-white p-5">
                  <div className="mb-2 flex items-center gap-2 text-lg font-semibold"><Newspaper className="h-5 w-5" /> 오늘의 뉴스</div>
                  <p className="text-slate-700">{currentRound.news}</p>
                  <p className="mt-3 text-sm text-blue-700">힌트: {currentRound.hint}</p>
                </div>

                {currentRound.event && (
                  <div className="rounded-3xl border border-amber-300 bg-amber-50 p-5">
                    <div className="mb-2 flex items-center gap-2 text-lg font-semibold text-amber-900"><AlertTriangle className="h-5 w-5" /> 경제 이벤트</div>
                    <p className="font-semibold text-amber-900">{currentRound.event.title}</p>
                    <p className="mt-2 text-amber-800">{currentRound.event.description}</p>
                    <p className="mt-3 text-sm text-amber-700">교사용 포인트: {currentRound.event.teacherPoint}</p>
                  </div>
                )}

                <div className="grid gap-4 md:grid-cols-3">
                  <Card className="rounded-3xl border-0 bg-slate-100 shadow-none"><CardContent className="p-5"><div className="flex items-center gap-2 text-sm text-slate-600"><Coins className="h-4 w-4" /> 보유 원화</div><div className="mt-2 text-2xl font-bold">{formatWon(cash)}</div></CardContent></Card>
                  <Card className="rounded-3xl border-0 bg-slate-100 shadow-none"><CardContent className="p-5"><div className="flex items-center gap-2 text-sm text-slate-600"><DollarSign className="h-4 w-4" /> 보유 달러</div><div className="mt-2 text-2xl font-bold">{formatUsd(usd)}</div></CardContent></Card>
                  <Card className="rounded-3xl border-0 bg-slate-100 shadow-none"><CardContent className="p-5"><div className="flex items-center gap-2 text-sm text-slate-600"><Trophy className="h-4 w-4" /> 현재 총자산</div><div className="mt-2 text-2xl font-bold">{formatWon(totalValue)}</div></CardContent></Card>
                </div>

                <div className="rounded-3xl border p-5">
                  <div className="mb-4 text-lg font-semibold">거래하기</div>
                  <div className="grid gap-4 md:grid-cols-[1fr_auto_auto_auto] md:items-center">
                    <Input value={tradeInput} onChange={(e) => setTradeInput(e.target.value)} className="h-12 rounded-2xl text-base" placeholder="매수는 원화 금액, 매도는 달러 수량 입력" inputMode="decimal" />
                    <Button className="h-12 rounded-2xl" onClick={buyUsd} disabled={submitted}><ArrowUpRight className="mr-2 h-4 w-4" /> 달러 매수</Button>
                    <Button variant="secondary" className="h-12 rounded-2xl" onClick={sellUsd} disabled={submitted}><ArrowDownRight className="mr-2 h-4 w-4" /> 달러 매도</Button>
                    <Button variant="outline" className="h-12 rounded-2xl" onClick={holdPosition} disabled={submitted}>관망</Button>
                  </div>
                  <p className="mt-3 text-sm text-slate-500">매수 입력값은 원화, 매도 입력값은 달러 수량으로 처리됩니다. 거래 수수료는 1%입니다.</p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Button className="rounded-2xl px-6" onClick={endTurn}>{submitted ? (currentIndex < rounds.length - 1 ? '다음 날로 이동' : '결과 확인') : '오늘 거래 마감'}</Button>
                  {gameOver && <Badge className="rounded-full px-4 py-2 text-sm">최종 수익 {profit >= 0 ? '+' : ''}{formatWon(profit)}</Badge>}
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl shadow-sm">
              <CardHeader><div className="flex items-center gap-2"><BarChart3 className="h-5 w-5" /><CardTitle>환율 추이 그래프</CardTitle></div></CardHeader>
              <CardContent>
                <div className="h-72 md:h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" tick={{ fontSize: 12 }} interval={4} />
                      <YAxis domain={[1420, 1510]} tick={{ fontSize: 12 }} width={48} />
                      <Tooltip formatter={(value) => [`${value?.toLocaleString?.('ko-KR')}원`, '환율']} />
                      <Line type="monotone" dataKey="revealed" strokeWidth={3} dot={false} connectNulls={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <p className="mt-3 text-sm text-slate-500">현재 날짜까지의 환율만 그래프에 표시됩니다.</p>
              </CardContent>
            </Card>

            <Card className="rounded-3xl shadow-sm">
              <CardHeader><CardTitle>거래 기록</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-[28rem] overflow-auto">
                  {logs.length === 0 && <div className="rounded-2xl border border-dashed p-6 text-center text-slate-500">아직 거래 기록이 없습니다.</div>}
                  {logs.map((log, index) => (
                    <div key={`${log.day}-${index}`} className="rounded-2xl border p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="font-semibold">Day {log.day} · {log.action}</div>
                        <div className="text-sm text-slate-500">환율 {log.rate.toLocaleString('ko-KR')}원</div>
                      </div>
                      <p className="mt-2 text-slate-700">{log.detail}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="rounded-3xl shadow-sm">
              <CardHeader><CardTitle>학생 정보 및 결과 저장</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <Input value={className} onChange={(e) => setClassName(e.target.value)} className="h-11 rounded-2xl" placeholder="예: 1학년 3반" />
                <Input value={studentName} onChange={(e) => setStudentName(e.target.value)} className="h-11 rounded-2xl" placeholder="학생 이름 입력" />
                <div className="rounded-2xl bg-slate-100 p-4">
                  <div className="text-sm text-slate-600">현재 수익</div>
                  <div className={`mt-1 text-2xl font-bold ${profit >= 0 ? 'text-blue-700' : 'text-red-600'}`}>{profit >= 0 ? '+' : ''}{formatWon(profit)}</div>
                </div>
                <div className="rounded-2xl bg-slate-100 p-4">
                  <div className="text-sm text-slate-600">투자 평가</div>
                  <div className="mt-1 text-lg font-semibold">{performanceLabel}</div>
                </div>
                <Button className="w-full rounded-2xl" onClick={saveResult} disabled={!gameOver}><Save className="mr-2 h-4 w-4" /> 결과 파일 저장하기</Button>
                <p className="text-xs leading-5 text-slate-500">30일 게임 종료 후 개인 결과 파일을 기기에 저장할 수 있습니다.</p>
                {saveMessage && <div className="rounded-2xl border bg-white p-3 text-sm text-slate-700">{saveMessage}</div>}
              </CardContent>
            </Card>

            <Card className="rounded-3xl shadow-sm">
              <CardHeader><CardTitle>교사용 운영 팁</CardTitle></CardHeader>
              <CardContent className="space-y-3 text-sm leading-6 text-slate-700">
                <div className="rounded-2xl border p-4">1. 각자 또는 2인 1조로 플레이하고, 마지막에 판단 근거를 말하게 하면 좋아요.</div>
                <div className="rounded-2xl border p-4">2. 아이패드에서도 버튼 입력 중심으로 진행 가능하도록 큰 버튼과 단순 화면으로 구성했습니다.</div>
                <div className="rounded-2xl border p-4">3. 순위 기능이 없으므로 결과 파일을 제출받거나 화면 캡처 방식으로 운영하면 됩니다.</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
