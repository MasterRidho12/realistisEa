import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { supabase, supabaseConfigured } from '../lib/supabase';

const DataContext = createContext();

const AUTH_KEY = 'realistisea_admin_auth_v2';
const STORAGE_KEY = 'realistisea_data_v24';

const RGROWTH_MONTHLY_PERFORMANCE = [
  { year: 2025, months: [16940, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], ytd: 16940 },
  { year: 2024, months: [197290, 92950, 28310, 112530, 18210, 72290, 67120, 87150, 21590, 71900, 37440, 58080], ytd: 864860 },
  { year: 2023, months: [107980, 62030, 95470, 46400, 77770, 30650, 7360, 76710, 14110, 101420, 168530, 48440], ytd: 836870 },
  { year: 2022, months: [26698.23, 48427.04, 28062.56, 61518.85, 34459.14, 68607.57, 19310.31, 81991.33, 65111.99, 98681.31, 86756.85, 175150.75], ytd: 794775.93 },
  { year: 2021, months: [38724.84, 15112.88, 15091.27, 18327.44, 24968.55, 9741.62, 30434.21, 20471.7, 32597.2, 27798.16, 23529.05, 35542.95], ytd: 292339.87 },
  { year: 2020, months: [3936.83, 3217.97, 8372.47, 424.43, 12362.1, 6620.68, 15907.15, 11834.37, 18722.61, 10243.12, 18332.04, 15738.47], ytd: 125712.24 },
  { year: 2019, months: [2297.81, 1390.31, 3390.51, 205.52, 3420.14, 4200.8, 2628.97, 5353.09, 7554.43, -4094.12, 1240.92, 1510.39], ytd: 29098.77 },
  { year: 2018, months: [967.83, 1307.29, 1220.7, 2277.37, 7127.91, 5210.75, 3198.28, 2077.9, 1907.2, 2826.04, 1903.33, 1968.23], ytd: 31992.83 },
  { year: 2017, months: [665.73, 1548.29, 1528.57, 1361.77, 1026.63, 977.89, 1612.34, 2250.76, 1639.02, 1761.05, 2812.48, 1301.98], ytd: 18486.51 },
  { year: 2016, months: [201.37, 266.68, 474.42, 455.9, 682.16, 491.97, 884.91, 1127.57, 692.12, 1140.23, 387.6, 612.15], ytd: 7417.08 },
  { year: 2015, months: [220.48, 158.49, 47.17, 165.13, 205.18, 197.48, 125.82, 293.4, 236.62, 355.96, 101.21, 278.19], ytd: 2385.13 },
];

const RD5_REPORTS = [
  {
    id: 'risk-3-10000',
    broker: 'TPFx',
    label: 'Risk 3% • Modal $10,000',
    shortLabel: 'Risk 3% • $10,000',
    recommended: true,
    period: '01.01.2025 - 30.11.2026 (H1)',
    initialDeposit: '$10,000.00',
    netProfit: '$43,180.36',
    grossProfit: '$78,785.10',
    grossLoss: '-$35,604.74',
    profitFactor: '2.21',
    recoveryFactor: '12.82',
    sharpeRatio: '8.07',
    expectedPayoff: '$93.46',
    balanceAbsoluteDrawdown: '$116.50',
    maxDrawdown: '3.95% ($2,090.92)',
    balanceRelativeDrawdown: '9.60% ($1,511.55)',
    equityAbsoluteDrawdown: '$132.56',
    equityDrawdown: '6.28% ($3,367.78)',
    equityRelativeDrawdown: '10.88% ($1,736.95)',
    winRate: '79.44%',
    winCount: '367 Wins',
    lossCount: '95 Losses (20.56%)',
    totalTrades: '462 trades',
    modelingQuality: '100% Real Ticks (MT5)',
    pageCount: 10,
    reportPdf: '/reports/RD5_GOLD_QA_Risk_3_Modal_10000.pdf',
    backtestImage: '/images/backtest-rd5-gold-report.jpg',
    backtestImages: [
      { src: '/images/backtest-rd5-gold-report.jpg', label: 'Strategy Tester Report' },
      { src: '/images/backtest-rd5-gold-graph.jpg', label: 'Grafik Balance & Equity' },
      { src: '/images/backtest-rd5-gold-stats.jpg', label: 'Statistik & Distribusi Entry' },
    ],
    monthlyPerformance: [
      { year: 2026, months: [2814.4, 1589.32, 2240.51, 108.46, 2683.78, 3969.91, 2163.17, 6435.37, 4449.76, 5678.38, 755.32, 0], ytd: 32888.38 },
      { year: 2025, months: [381.18, 973.47, 869.1, 1046, 79.95, 1961.21, -782.06, 943.04, 2000.02, 1167.8, 125.55, 1526.72], ytd: 10291.98 },
    ],
    notes: 'Pengujian MT5 Strategy Tester menggunakan Every tick based on real ticks 100% Real Ticks (167.628.735 ticks) akun PT. Trijaya Pratama Futures dengan profil Risk 3% dan modal $10,000.00. Total Net Profit $43,180.36 (+431.8%), Balance DD Max 3.95% ($2,090.92), Balance DD Relative 9.60% ($1,511.55), Equity DD Max 6.28% ($3,367.78), Equity DD Relative 10.88% ($1,736.95), PF 2.21, Recovery Factor 12.82, Sharpe Ratio 8.07.',
  },
  {
    id: 'risk-5-6-300',
    broker: 'TPFx',
    label: 'Risk 5-6% • Modal $300',
    shortLabel: 'Risk 5-6% • $300',
    period: '01.01.2025 - 30.11.2026 (H1)',
    initialDeposit: '$300.00',
    netProfit: '$82,752.14',
    grossProfit: '$144,447.30',
    grossLoss: '-$61,695.16',
    profitFactor: '2.34',
    recoveryFactor: '4.66',
    sharpeRatio: '7.34',
    expectedPayoff: '$179.12',
    balanceAbsoluteDrawdown: '$23.30',
    maxDrawdown: '13.38% ($11,017.54)',
    balanceRelativeDrawdown: '37.16% ($566.84)',
    equityAbsoluteDrawdown: '$26.51',
    equityDrawdown: '20.73% ($17,745.61)',
    equityRelativeDrawdown: '40.53% ($651.36)',
    winRate: '79.44%',
    winCount: '367 Wins',
    lossCount: '95 Losses (20.56%)',
    totalTrades: '462 trades',
    modelingQuality: '100% Real Ticks (MT5)',
    pageCount: 10,
    reportPdf: '/reports/RD5_GOLD_QA_Risk_5-6_Modal_300.pdf',
    backtestImage: '/images/backtest-rd5-5-6-300-report.jpg',
    backtestImages: [
      { src: '/images/backtest-rd5-5-6-300-report.jpg', label: 'Strategy Tester Report' },
      { src: '/images/backtest-rd5-5-6-300-graph.jpg', label: 'Grafik Balance & Equity' },
      { src: '/images/backtest-rd5-5-6-300-stats.jpg', label: 'Statistik & Distribusi Entry' },
    ],
    monthlyPerformance: [
      { year: 2026, months: [1885.88, 1309.63, 2197.06, -38.98, 3480.97, 6239.35, 4172.57, 16482.88, 15257.58, 25054.09, 3512.5, 0], ytd: 79553.53 },
      { year: 2025, months: [76.25, 183.42, 144.86, 168.61, -11.78, 554.72, -348, 353.63, 710.48, 521.39, 62.78, 782.25], ytd: 3198.61 },
    ],
    notes: 'Pengujian MT5 Strategy Tester menggunakan Every tick based on real ticks 100% Real Ticks (167.628.735 ticks) akun PT. Trijaya Pratama Futures dengan profil Risk 5-6% dan modal $300.00. Total Net Profit $82,752.14, Balance DD Max 13.38% ($11,017.54), Balance DD Relative 37.16% ($566.84), Equity DD Max 20.73% ($17,745.61), Equity DD Relative 40.53% ($651.36), PF 2.34, Recovery Factor 4.66, Sharpe Ratio 7.34.',
  },
  {
    id: 'risk-5-6-1000',
    broker: 'TPFx',
    label: 'Risk 5-6% • Modal $1,000',
    shortLabel: 'Risk 5-6% • $1,000',
    period: '01.01.2025 - 30.11.2026 (H1)',
    initialDeposit: '$1,000.00',
    netProfit: '$246,365.67',
    grossProfit: '$429,838.08',
    grossLoss: '-$183,472.41',
    profitFactor: '2.34',
    recoveryFactor: '4.65',
    sharpeRatio: '7.41',
    expectedPayoff: '$533.26',
    balanceAbsoluteDrawdown: '$46.60',
    maxDrawdown: '13.42% ($32,891.78)',
    balanceRelativeDrawdown: '33.53% ($1,511.55)',
    equityAbsoluteDrawdown: '$53.02',
    equityDrawdown: '20.78% ($52,977.77)',
    equityRelativeDrawdown: '36.76% ($1,736.95)',
    winRate: '79.44%',
    winCount: '367 Wins',
    lossCount: '95 Losses (20.56%)',
    totalTrades: '462 trades',
    modelingQuality: '100% Real Ticks (MT5)',
    pageCount: 10,
    reportPdf: '/reports/RD5_GOLD_QA_Risk_5-6_Modal_1000.pdf',
    backtestImage: '/images/backtest-rd5-5-6-1000-report.jpg',
    backtestImages: [
      { src: '/images/backtest-rd5-5-6-1000-report.jpg', label: 'Strategy Tester Report' },
      { src: '/images/backtest-rd5-5-6-1000-graph.jpg', label: 'Grafik Balance & Equity' },
      { src: '/images/backtest-rd5-5-6-1000-stats.jpg', label: 'Statistik & Distribusi Entry' },
    ],
    monthlyPerformance: [
      { year: 2026, months: [5592.38, 3882.03, 6630.38, -238.38, 10322.3, 18710.9, 12309.7, 49153.38, 45485.38, 74651.82, 10464.06, 0], ytd: 236963.95 },
      { year: 2025, months: [152.51, 360.57, 434.54, 622.98, -129.98, 1683.86, -836.78, 943.04, 2096.21, 1510.1, 188.32, 2376.35], ytd: 9401.72 },
    ],
    notes: 'Pengujian MT5 Strategy Tester menggunakan Every tick based on real ticks 100% Real Ticks (167.628.735 ticks) akun PT. Trijaya Pratama Futures dengan profil Risk 5-6% dan modal $1,000.00. Total Net Profit $246,365.67, Balance DD Max 13.42% ($32,891.78), Balance DD Relative 33.53% ($1,511.55), Equity DD Max 20.78% ($52,977.77), Equity DD Relative 36.76% ($1,736.95), PF 2.34, Recovery Factor 4.65, Sharpe Ratio 7.41.',
  },
  {
    id: 'risk-13-14-300',
    broker: 'TPFx',
    label: 'Risk 13-14% • Modal $300',
    shortLabel: 'Risk 13-14% • $300',
    period: '01.01.2025 - 30.11.2026 (H1)',
    initialDeposit: '$300.00',
    netProfit: '$2,602,226.72',
    grossProfit: '$4,271,016.82',
    grossLoss: '-$1,668,790.10',
    profitFactor: '2.56',
    recoveryFactor: '10.04',
    sharpeRatio: '5.94',
    expectedPayoff: '$5,632.53',
    balanceAbsoluteDrawdown: '$23.30',
    maxDrawdown: '6.22% ($160,840.00)',
    balanceRelativeDrawdown: '62.28% ($3,589.98)',
    equityAbsoluteDrawdown: '$26.51',
    equityDrawdown: '9.83% ($259,060.00)',
    equityRelativeDrawdown: '65.69% ($4,125.26)',
    winRate: '79.44%',
    winCount: '367 Wins',
    lossCount: '95 Losses (20.56%)',
    totalTrades: '462 trades',
    modelingQuality: '100% Real Ticks (MT5)',
    pageCount: 10,
    reportPdf: '/reports/RD5_GOLD_QA_Risk_13-14_Modal_300.pdf',
    backtestImage: '/images/backtest-rd5-13-14-300-report.jpg',
    backtestImages: [
      { src: '/images/backtest-rd5-13-14-300-report.jpg', label: 'Strategy Tester Report' },
      { src: '/images/backtest-rd5-13-14-300-graph.jpg', label: 'Grafik Balance & Equity' },
      { src: '/images/backtest-rd5-13-14-300-stats.jpg', label: 'Statistik & Distribusi Entry' },
    ],
    monthlyPerformance: [
      { year: 2026, months: [38879.89, 36452.1, 79767.76, -13179.67, 178398.13, 416620.34, 251965.42, 662146.3, 400957.06, 463484.95, 57752.36, 0], ytd: 2573244.64 },
      { year: 2025, months: [76.25, 295.62, 451.11, 809.06, -363.2, 3282.19, -1984.25, 2239.68, 6009.54, 5276.41, 916.48, 11973.19], ytd: 28982.08 },
    ],
    notes: 'Pengujian MT5 Strategy Tester menggunakan Every tick based on real ticks 100% Real Ticks (167.628.735 ticks) akun PT. Trijaya Pratama Futures dengan profil Risk 13-14% dan modal $300.00. Total Net Profit $2,602,226.72, Balance DD Max 6.22% ($160,840.00), Balance DD Relative 62.28% ($3,589.98), Equity DD Max 9.83% ($259,060.00), Equity DD Relative 65.69% ($4,125.26), PF 2.56, Recovery Factor 10.04, Sharpe Ratio 5.94.',
  },
  {
    id: 'risk-13-14-1000',
    broker: 'TPFx',
    label: 'Risk 13-14% • Modal $1,000',
    shortLabel: 'Risk 13-14% • $1,000',
    period: '01.01.2025 - 30.11.2026 (H1)',
    initialDeposit: '$1,000.00',
    netProfit: '$3,358,708.03',
    grossProfit: '$5,703,811.42',
    grossLoss: '-$2,345,103.39',
    profitFactor: '2.43',
    recoveryFactor: '9.88',
    sharpeRatio: '5.75',
    expectedPayoff: '$7,269.93',
    balanceAbsoluteDrawdown: '$69.90',
    maxDrawdown: '31.15% ($269,705.20)',
    balanceRelativeDrawdown: '63.01% ($12,281.54)',
    equityAbsoluteDrawdown: '$79.53',
    equityDrawdown: '38.92% ($340,088.29)',
    equityRelativeDrawdown: '66.40% ($14,112.78)',
    winRate: '79.44%',
    winCount: '367 Wins',
    lossCount: '95 Losses (20.56%)',
    totalTrades: '462 trades',
    modelingQuality: '100% Real Ticks (MT5)',
    pageCount: 10,
    reportPdf: '/reports/RD5_GOLD_QA_Risk_13-14_Modal_1000.pdf',
    backtestImage: '/images/backtest-rd5-13-14-1000-report.jpg',
    backtestImages: [
      { src: '/images/backtest-rd5-13-14-1000-report.jpg', label: 'Strategy Tester Report' },
      { src: '/images/backtest-rd5-13-14-1000-graph.jpg', label: 'Grafik Balance & Equity' },
      { src: '/images/backtest-rd5-13-14-1000-stats.jpg', label: 'Statistik & Distribusi Entry' },
    ],
    monthlyPerformance: [
      { year: 2026, months: [131765.43, 123536.04, 270316.24, 18020.69, 376467.43, 503984.17, 251965.42, 662146.3, 400957.06, 463484.95, 57752.36, 0], ytd: 3260396.09 },
      { year: 2025, months: [244.59, 1101.17, 1443.09, 2692.85, -1124.4, 11011.16, -6789.58, 7662.11, 20450.05, 17967.89, 3113.52, 40539.49], ytd: 98311.94 },
    ],
    notes: 'Pengujian MT5 Strategy Tester menggunakan Every tick based on real ticks 100% Real Ticks (167.628.735 ticks) akun PT. Trijaya Pratama Futures dengan profil Risk 13-14% dan modal $1,000.00. Total Net Profit $3,358,708.03, Balance DD Max 31.15% ($269,705.20), Balance DD Relative 63.01% ($12,281.54), Equity DD Max 38.92% ($340,088.29), Equity DD Relative 66.40% ($14,112.78), PF 2.43, Recovery Factor 9.88, Sharpe Ratio 5.75.',
  },
  {
    id: 'tpfx-risk-4-1000-2020-2026',
    broker: 'TPFx',
    label: 'Risk 4% • Modal $1,000 (2020-2026)',
    shortLabel: 'Risk 4% • $1,000 (2020-26)',
    modalTitle: 'Laporan Backtest PT Trijaya Pratama Futures (TPFx)',
    period: '02.01.2020 - 27.11.2026 (H1)',
    modelingSubtitle: '89% History Quality • 302.226.303 Ticks • XAUUSD.sv (2020-2026)',
    initialDeposit: '$1,000.00',
    netProfit: '$3,747,306.92',
    grossProfit: '$6,327,185.59',
    grossLoss: '-$2,579,878.67',
    profitFactor: '2.45',
    recoveryFactor: '14.25',
    sharpeRatio: '6.24',
    expectedPayoff: '$3,089.29',
    balanceAbsoluteDrawdown: '$119.36',
    maxDrawdown: '13.29% ($166,634.79)',
    balanceRelativeDrawdown: '18.85% ($69,115.82)',
    equityAbsoluteDrawdown: '$155.44',
    equityDrawdown: '6.99% ($263,060.00)',
    equityRelativeDrawdown: '21.25% ($80,167.28)',
    winRate: '76.01%',
    winCount: '922 Wins',
    lossCount: '291 Losses (23.99%)',
    totalTrades: '1,213 trades',
    modelingQuality: '89% History Quality (MT5 TPFx)',
    cagr: '224%',
    returnDdRatio: '22.49',
    monthlyAvgProfit: '$49,306.67',
    dailyAvgProfit: '$2,729.28',
    sqn: '7.03 (Holy Grail)',
    pageCount: 23,
    reportPdf: '/reports/RD5_GOLD_QA_TPFX_Risk_4_Modal_1000_2020-2026.pdf',
    backtestImage: '/images/backtest-rd5-tpfx-4-1000-2020-report.jpg',
    backtestImages: [
      { src: '/images/backtest-rd5-tpfx-4-1000-2020-report.jpg', label: 'Strategy Tester Report' },
      { src: '/images/backtest-rd5-tpfx-4-1000-2020-graph.jpg', label: 'Grafik Balance & Equity' },
    ],
    monthlyPerformance: [
      { year: 2026, months: [189901.57, 120094.97, 181877.28, 15122.61, 268016.79, 419163.44, 272529.26, 690646.3, 424777.06, 476184.95, 80232.36, 0], ytd: 3138546.59 },
      { year: 2025, months: [10698.88, 31690.64, 29127.18, 41844.05, 3036.29, 88316.51, -36352.27, 43584.47, 95053.95, 64097.01, 7391.75, 88552.48], ytd: 467040.94 },
      { year: 2024, months: [3767.85, 2111.52, 3166.01, 9735.01, 4132.2, 1951.48, 11560.25, 12450.54, 8713.24, 11970.92, 34011.1, 15815.66], ytd: 119385.78 },
      { year: 2023, months: [0, -682.04, 1551.3, 1078.67, -632.77, 2064.35, 1095.8, 2048.89, 1961.95, 1530.18, 661.83, 1698.02], ytd: 12376.18 },
      { year: 2022, months: [-13.11, 1003.84, 1958.41, 442.92, 1564.2, 76.88, 0, 0, 0, 0, 0, 0], ytd: 5033.14 },
      { year: 2021, months: [6.38, 512.66, 121.44, 331.84, 151.59, -196.18, -78.49, 429.68, 181.28, 171.17, 806.05, 442.84], ytd: 2880.26 },
      { year: 2020, months: [-65.73, 24.36, -9.97, 232.07, 97.22, 32.07, 382.47, 356.58, 174.41, 145.08, 500.07, 175.4], ytd: 2044.03 },
    ],
    notes: 'Pengujian MT5 Strategy Tester periode 02.01.2020 - 27.11.2026 (302.226.303 ticks, 36.209 bars) pada akun PT. Trijaya Pratama Futures (XAUUSD.sv, H1) dengan profil Risk 4% dan modal $1,000.00. Total Net Profit $3,747,306.92, Balance DD Max 13.29% ($166,634.79), Balance DD Relative 18.85% ($69,115.82), Equity DD Max 6.99% ($263,060.00), Equity DD Relative 21.25% ($80,167.28), PF 2.45, Recovery Factor 14.25, Sharpe Ratio 6.24.',
  },
  {
    id: 'fbs-risk-4-1000-2020-2026',
    broker: 'FBS',
    label: 'Risk 4% • Modal $1,000 (2020-2026)',
    shortLabel: 'Risk 4% • $1,000 (2020-26)',
    modalTitle: 'Laporan Backtest FBS Markets Inc.',
    period: '02.01.2020 - 27.11.2026 (H1)',
    modelingSubtitle: '99% Real Ticks • 408.288.615 Ticks • Leverage 1:500 (2020-2026)',
    initialDeposit: '$1,000.00',
    netProfit: '$17,350,481.15',
    grossProfit: '$30,883,225.29',
    grossLoss: '-$13,532,744.14',
    profitFactor: '2.28',
    recoveryFactor: '13.90',
    sharpeRatio: '6.14',
    expectedPayoff: '$11,932.93',
    balanceAbsoluteDrawdown: '$37.87',
    maxDrawdown: '8.76% ($779,378.56)',
    balanceRelativeDrawdown: '13.85% ($3,923.92)',
    equityAbsoluteDrawdown: '$38.59',
    equityDrawdown: '7.45% ($1,248,277.68)',
    equityRelativeDrawdown: '16.36% ($285.60)',
    winRate: '77.44%',
    winCount: '1,126 Wins',
    lossCount: '328 Losses (22.56%)',
    totalTrades: '1,454 trades',
    modelingQuality: '99% Real Ticks (MT5 FBS)',
    cagr: '303.29%',
    returnDdRatio: '22.26',
    monthlyAvgProfit: '$209,041.94',
    dailyAvgProfit: '$10,967.43',
    sqn: '5.77',
    pageCount: 29,
    reportPdf: '/reports/RD5_GOLD_QA_FBS_Risk_4_Modal_1000_2020-2026.pdf',
    backtestImage: '/images/backtest-rd5-fbs-4-1000-2020-report.jpg',
    backtestImages: [
      { src: '/images/backtest-rd5-fbs-4-1000-2020-report.jpg', label: 'Strategy Tester Report' },
      { src: '/images/backtest-rd5-fbs-4-1000-2020-graph.jpg', label: 'Grafik Balance & Equity' },
      { src: '/images/backtest-rd5-fbs-4-1000-2020-stats.jpg', label: 'Ringkasan Results & Kurva Balance' },
    ],
    monthlyPerformance: [
      { year: 2026, months: [845864.35, 760978.2, 648971.72, 479079.06, 1470536.97, 1301827.13, 469504.8, 3145072.36, 1636018.19, 2384118.32, 1028966.21, 0], ytd: 14170937.31 },
      { year: 2025, months: [74139.38, 39067.59, 198059.8, 56696.8, 149243.59, 371355.45, 62580.87, 377974.7, 529340.84, 564469.9, 115426.49, 268195.61], ytd: 2806551.02 },
      { year: 2024, months: [12578.82, 6597, 13909.55, 32414.82, -1943.38, 3274.52, 18280.06, 33126.06, 25674.62, 27492.95, 98761.9, 41121.01], ytd: 311287.93 },
      { year: 2023, months: [1766.12, 2353.87, 1342.71, 1600.2, -140.06, 4831.49, 1404.13, 4474.59, 6108.24, 5545.05, 8430.07, 3741.32], ytd: 41457.73 },
      { year: 2022, months: [717.29, 752.18, 3128.81, 745.02, 2076.52, 168.75, 1658.57, 89.59, 1071.16, 1641.37, 632.63, 1236.19], ytd: 13918.08 },
      { year: 2021, months: [174.99, 555.31, 28.32, 271.52, 413.22, -246.45, 454.55, 604.6, 472.46, -387.66, 1200.12, 737.45], ytd: 4278.43 },
      { year: 2020, months: [24.47, 44.32, 236.36, 92.92, 57.9, 235.4, 183.02, 276.9, 206.04, 128.68, 459.19, 105.45], ytd: 2050.65 },
    ],
    notes: 'Pengujian MT5 Strategy Tester 99% Real Ticks periode 02.01.2020 - 27.11.2026 (408.288.615 ticks, 40.859 bars) pada akun FBS Markets Inc. (XAUUSD, H1, Leverage 1:500) dengan profil Risk 4% dan modal $1,000.00. Total Net Profit $17,350,481.15, Balance DD Max 8.76% ($779,378.56), Balance DD Relative 13.85% ($3,923.92), Equity DD Max 7.45% ($1,248,277.68), Equity DD Relative 16.36% ($285.60), PF 2.28, Recovery Factor 13.90, Sharpe Ratio 6.14.',
  },
];

// ─── Default / Seed Data ────────────────────────────────────────────────────
export const DEFAULT_PRODUCTS = [
  {
    id: 'ea-rgrowth',
    name: 'EA RGrowth (XAUUSD Breakout)',
    category: 'Breakout',
    badge_text: 'RECOMMENDED',
    badge_color: 'gold',
    badgeText: 'RECOMMENDED',
    badgeColor: 'gold',
    rental_price: 'Rp 255.000 / bln (Min. 12 Bulan)',
    rentalPrice: 'Rp 255.000 / bln (Min. 12 Bulan)',
    min_duration: '12 Bulan',
    minDuration: '12 Bulan',
    vps_price: 'VPS Rp 1,2 jt / tahun',
    vpsPrice: 'VPS Rp 1,2 jt / tahun',
    target_profit: '2-10%/bln',
    targetProfit: '2-10%/bln',
    max_risk: '2% per trade',
    maxRisk: '2% per trade',
    min_deposit: '$100',
    minDeposit: '$100',
    platform: 'MT4 (M30)',
    features: [
      'XAUUSD Breakout Strategy (M30)',
      'Stop Loss / TP Terukur (Max Risk 2%)',
      'Trailing Stop & Volatility Filter',
      'Data Backtest 2015-2025 Tickstory (10 Tahun)',
    ],
    image: '/images/ea-rgrowth.png',
    backtest_image: '/images/backtest-rgrowth.png',
    backtestImage: '/images/backtest-rgrowth.png',
    mql5_url: 'https://www.mql5.com/en/signals/2388343?source=Site+Signals+My',
    mql5Url: 'https://www.mql5.com/en/signals/2388343?source=Site+Signals+My',
    backtest_details: {
      period: '02.01.2015 - 08.01.2025 (10 Tahun - M30)',
      initialDeposit: '$1,000.00',
      netProfit: '$3,020,878.36',
      profitFactor: '4.50',
      maxDrawdown: '5.69% ($51,360)',
      winRate: '96.64%',
      totalTrades: '2,444 trades',
      modelingQuality: '99.90% Everytick (Tickstory)',
      cagr: '107.2%',
      sharpeRatio: '0.25',
      returnDdRatio: '58.82',
      monthlyAvgProfit: '$24,965.94',
      dailyAvgProfit: '$1,164.56',
      averageTrade: '$1,236.04',
      profitInPips: '10,418,320 Pips',
      grossProfit: '$3,884,148.90',
      grossLoss: '-$863,270.54',
      winCount: '2,362 Wins',
      lossCount: '82 Losses',
      sqn: '10.78 (Holy Grail)',
      reportPdf: '/reports/RGrowth_Tickstory_2015-2025.pdf',
      mql5Url: 'https://www.mql5.com/en/signals/2388343?source=Site+Signals+My',
      monthlyPerformance: RGROWTH_MONTHLY_PERFORMANCE,
      notes: 'Laporan resmi pengujian Every-Tick 99.90% Tickstory dengan Quant Analyzer periode 2015-2025. Menghasilkan profit bersih $3.020.878,36 dari deposit $1.000 dengan drawdown terkontrol 5.69% dan win rate 96.64% (2.362 Win dari 2.444 Transaksi). Tanpa Martingale, Grid, atau Averaging.',
    },
    backtestDetails: {
      period: '02.01.2015 - 08.01.2025 (10 Tahun - M30)',
      initialDeposit: '$1,000.00',
      netProfit: '$3,020,878.36',
      profitFactor: '4.50',
      maxDrawdown: '5.69% ($51,360)',
      winRate: '96.64%',
      totalTrades: '2,444 trades',
      modelingQuality: '99.90% Everytick (Tickstory)',
      cagr: '107.2%',
      sharpeRatio: '0.25',
      returnDdRatio: '58.82',
      monthlyAvgProfit: '$24,965.94',
      dailyAvgProfit: '$1,164.56',
      averageTrade: '$1,236.04',
      profitInPips: '10,418,320 Pips',
      grossProfit: '$3,884,148.90',
      grossLoss: '-$863,270.54',
      winCount: '2,362 Wins',
      lossCount: '82 Losses',
      sqn: '10.78 (Holy Grail)',
      reportPdf: '/reports/RGrowth_Tickstory_2015-2025.pdf',
      mql5Url: 'https://www.mql5.com/en/signals/2388343?source=Site+Signals+My',
      monthlyPerformance: RGROWTH_MONTHLY_PERFORMANCE,
      notes: 'Laporan resmi pengujian Every-Tick 99.90% Tickstory dengan Quant Analyzer periode 2015-2025. Menghasilkan profit bersih $3.020.878,36 dari deposit $1.000 dengan drawdown terkontrol 5.69% dan win rate 96.64% (2.362 Win dari 2.444 Transaksi). Tanpa Martingale, Grid, atau Averaging.',
    },
    active: true,
  },
  {
    id: 'ea-rd5-gold',
    name: 'RD5 GOLD',
    category: 'Gold AI',
    badge_text: 'NEW',
    badge_color: 'gold',
    badgeText: 'NEW',
    badgeColor: 'gold',
    rental_price: 'Rp 275.000 / bln (Min. 12 Bulan)',
    rentalPrice: 'Rp 275.000 / bln (Min. 12 Bulan)',
    min_duration: '12 Bulan',
    minDuration: '12 Bulan',
    vps_price: 'VPS Rp 1,2 jt / tahun',
    vpsPrice: 'VPS Rp 1,2 jt / tahun',
    target_profit: 'PF 2.21 (+431%)',
    targetProfit: 'PF 2.21 (+431%)',
    max_risk: 'DD 3.95% - 6.28%',
    maxRisk: 'DD 3.95% - 6.28%',
    min_deposit: 'Mulai $300',
    minDeposit: 'Mulai $300',
    platform: 'MT5 (H1)',
    features: [
      'RD5 Gold Strategy (XAUUSD)',
      'Mendukung Modal Mulai $300',
      'SL, Take Profit & Trailing Stop',
      'Auto-Compounding Lot Management',
      'Backtest 100% Real Ticks',
    ],
    image: '/images/ea-rd5-gold.png',
    backtest_image: '/images/backtest-rd5-gold-report.jpg',
    backtestImage: '/images/backtest-rd5-gold-report.jpg',
    backtest_details: {
      buttonLabel: 'Laporan Backtest',
      buttonSubLabel: 'PT Trijaya Pratama Futures (TPFx)',
      modalTitle: 'Laporan Backtest PT Trijaya Pratama Futures (TPFx)',
      backtestGroups: [
        {
          id: 'tpfx',
          broker: 'TPFx',
          buttonLabel: 'Laporan Backtest TPFx',
          buttonSubLabel: 'PT Trijaya Pratama Futures (6 Profil)',
          modalTitle: 'Laporan Backtest PT Trijaya Pratama Futures (TPFx)',
        },
        {
          id: 'fbs',
          broker: 'FBS',
          buttonLabel: 'Laporan Backtest FBS',
          buttonSubLabel: 'FBS Markets Inc. (2020–2026)',
          modalTitle: 'Laporan Backtest FBS Markets Inc.',
        },
      ],
      showReportsOnCard: false,
      period: '01.01.2025 - 30.11.2026 (H1)',
      initialDeposit: '$10,000.00',
      netProfit: '$43,180.36',
      grossProfit: '$78,785.10',
      grossLoss: '-$35,604.74',
      profitFactor: '2.21',
      recoveryFactor: '12.82',
      sharpeRatio: '8.07',
      expectedPayoff: '$93.46',
      maxDrawdown: '3.95% ($2,090.92)',
      equityDrawdown: '6.28% ($3,367.78)',
      winRate: '79.44%',
      winCount: '367 Wins',
      lossCount: '95 Losses (20.56%)',
      totalTrades: '462 trades',
      modelingQuality: '100% Real Ticks (MT5)',
      reportTitle: 'Strategy Tester Report Resmi — RD5 GOLD',
      modelingSubtitle: '100% Real Ticks • 167.628.735 Ticks • Leverage 1:100',
      backtestImages: [
        { src: '/images/backtest-rd5-gold-report.jpg', label: 'Strategy Tester Report' },
        { src: '/images/backtest-rd5-gold-graph.jpg', label: 'Grafik Balance & Equity' },
        { src: '/images/backtest-rd5-gold-stats.jpg', label: 'Statistik & Distribusi Entry' },
      ],
      notes: 'EA RD5 GOLD diuji pada MT5 Strategy Tester dengan kualitas data 100% Real Ticks (167.628.735 ticks, 11.296 bars) pada akun PT. Trijaya Pratama Futures (Leverage 1:100). Dari modal awal $10,000.00 menghasilkan Total Net Profit $43,180.36 (+431.8%) dengan Balance Drawdown Maximal hanya 3.95% ($2,090.92), Equity Drawdown Maximal 6.28% ($3,367.78), Profit Factor 2.21, Recovery Factor 12.82, Sharpe Ratio 8.07, dan Win Rate 79.44% (367 Win dari 462 Transaksi).',
      reports: RD5_REPORTS,
    },
    backtestDetails: {
      buttonLabel: 'Laporan Backtest',
      buttonSubLabel: 'PT Trijaya Pratama Futures (TPFx)',
      modalTitle: 'Laporan Backtest PT Trijaya Pratama Futures (TPFx)',
      backtestGroups: [
        {
          id: 'tpfx',
          broker: 'TPFx',
          buttonLabel: 'Laporan Backtest TPFx',
          buttonSubLabel: 'PT Trijaya Pratama Futures (6 Profil)',
          modalTitle: 'Laporan Backtest PT Trijaya Pratama Futures (TPFx)',
        },
        {
          id: 'fbs',
          broker: 'FBS',
          buttonLabel: 'Laporan Backtest FBS',
          buttonSubLabel: 'FBS Markets Inc. (2020–2026)',
          modalTitle: 'Laporan Backtest FBS Markets Inc.',
        },
      ],
      showReportsOnCard: false,
      period: '01.01.2025 - 30.11.2026 (H1)',
      initialDeposit: '$10,000.00',
      netProfit: '$43,180.36',
      grossProfit: '$78,785.10',
      grossLoss: '-$35,604.74',
      profitFactor: '2.21',
      recoveryFactor: '12.82',
      sharpeRatio: '8.07',
      expectedPayoff: '$93.46',
      maxDrawdown: '3.95% ($2,090.92)',
      equityDrawdown: '6.28% ($3,367.78)',
      winRate: '79.44%',
      winCount: '367 Wins',
      lossCount: '95 Losses (20.56%)',
      totalTrades: '462 trades',
      modelingQuality: '100% Real Ticks (MT5)',
      reportTitle: 'Strategy Tester Report Resmi — RD5 GOLD',
      modelingSubtitle: '100% Real Ticks • 167.628.735 Ticks • Leverage 1:100',
      backtestImages: [
        { src: '/images/backtest-rd5-gold-report.jpg', label: 'Strategy Tester Report' },
        { src: '/images/backtest-rd5-gold-graph.jpg', label: 'Grafik Balance & Equity' },
        { src: '/images/backtest-rd5-gold-stats.jpg', label: 'Statistik & Distribusi Entry' },
      ],
      notes: 'EA RD5 GOLD diuji pada MT5 Strategy Tester dengan kualitas data 100% Real Ticks (167.628.735 ticks, 11.296 bars) pada akun PT. Trijaya Pratama Futures (Leverage 1:100). Dari modal awal $10,000.00 menghasilkan Total Net Profit $43,180.36 (+431.8%) dengan Balance Drawdown Maximal hanya 3.95% ($2,090.92), Equity Drawdown Maximal 6.28% ($3,367.78), Profit Factor 2.21, Recovery Factor 12.82, Sharpe Ratio 8.07, dan Win Rate 79.44% (367 Win dari 462 Transaksi).',
      reports: RD5_REPORTS,
    },
    active: true,
  },
  {
    id: 'ea-trendflow',
    name: 'EA RNews',
    category: 'News Trading',
    badge_text: 'COMING SOON',
    badge_color: 'purple',
    badgeText: 'COMING SOON',
    badgeColor: 'purple',
    comingSoon: true,
    rental_price: 'Segera Hadir (Dalam Pengembangan)',
    rentalPrice: 'Segera Hadir (Dalam Pengembangan)',
    min_duration: '6 Bulan',
    minDuration: '6 Bulan',
    vps_price: 'VPS Rp 1,2 jt / tahun',
    vpsPrice: 'VPS Rp 1,2 jt / tahun',
    target_profit: 'TBA',
    targetProfit: 'TBA',
    max_risk: '2% per trade',
    maxRisk: '2% per trade',
    min_deposit: '$100',
    minDeposit: '$100',
    platform: 'MT4',
    features: [
      'High-Impact News Strategy',
      'Proteksi Stop Loss & Filter Spread',
      'Sedang Dalam Tahap Pengembangan & Pengujian',
    ],
    image: '/images/ea-trendflow.png',
    backtest_image: '/images/backtest-trendflow.png',
    backtestImage: '/images/backtest-trendflow.png',
    backtest_details: {
      period: '2015 - 2025 (10 Tahun)',
      initialDeposit: '$100',
      netProfit: '$18,200.00 (+18,100%)',
      profitFactor: '2.15',
      maxDrawdown: '9.4%',
      winRate: '74.2%',
      totalTrades: '3,120 trades',
      modelingQuality: '99.90% Everytick (Tickstory)',
      notes: 'Algoritma trend following multi-pair dengan trailing stop dinamis. Menghindari sideway market dengan volatility filter.',
    },
    backtestDetails: {
      period: '2015 - 2025 (10 Tahun)',
      initialDeposit: '$100',
      netProfit: '$18,200.00 (+18,100%)',
      profitFactor: '2.15',
      maxDrawdown: '9.4%',
      winRate: '74.2%',
      totalTrades: '3,120 trades',
      modelingQuality: '99.90% Everytick (Tickstory)',
      notes: 'Algoritma trend following multi-pair dengan trailing stop dinamis. Menghindari sideway market dengan volatility filter.',
    },
    active: true,
  },
];

export const DEFAULT_SETTINGS = {
  hero: {
    headline1: 'OTOMATISASI TRADING',
    headlineHighlight: 'XAUUSD REALISTIS',
    subheadline: 'Jalankan algoritma trading otomatis dengan manajemen risiko teruji 2% per trade untuk pertumbuhan akun jangka panjang.',
    systemStatus: 'System Status: Online',
    platformSupport: 'MT4/MT5 Supported',
    winrate: '96.64%',
    drawdown: '5.69%',
    verifiedYears: '10 Tahun',
    heroImage: '/images/hero-robot-clean.png',
  },
  contact: {
    whatsappNumber: '6287774229255',
    waMessageTemplate: 'Halo Admin RealistisEA, saya tertarik untuk sewa {ea_name} dengan paket {price}. Mohon info aktivasi dan bantuan setup {platform}.',
  },
  vps: {
    title: 'Layanan VPS Trading 24/7',
    price: 'Rp 1.200.000 / tahun',
    specs: [
      'Server Khusus Trading Uptime 99.99%',
      'Ultra Low Latency (<1ms ke Broker SG/London)',
      'Auto-Restart MT4 jika Server Mengalami Reboot',
      'Full Setup & Monitoring oleh Tim Teknisi RealistisEA',
    ],
  },
  stats: { waClicks: 148, pageViews: 2180 },
};

// ─── Helper: DB row (snake_case) → app object (both cases) ──────────────────
const dbToProduct = (row) => ({
  ...row,
  badgeText: row.badge_text,
  badgeColor: row.badge_color,
  rentalPrice: row.rental_price,
  minDuration: row.min_duration,
  vpsPrice: row.vps_price,
  targetProfit: row.target_profit,
  maxRisk: row.max_risk,
  minDeposit: row.min_deposit,
  backtestImage: row.backtest_image,
  backtestDetails: row.backtest_details,
  mql5Url: row.mql5_url || row.backtest_details?.mql5Url || '',
});

const productToDb = (p) => ({
  id: p.id,
  name: p.name,
  category: p.category || '',
  badge_text: p.badgeText || p.badge_text || '',
  badge_color: p.badgeColor || p.badge_color || '',
  rental_price: p.rentalPrice || p.rental_price || '',
  min_duration: p.minDuration || p.min_duration || '',
  vps_price: p.vpsPrice || p.vps_price || '',
  target_profit: p.targetProfit || p.target_profit || '',
  max_risk: p.maxRisk || p.max_risk || '',
  min_deposit: p.minDeposit || p.min_deposit || '',
  platform: p.platform || '',
  image: p.image || '',
  backtest_image: p.backtestImage || p.backtest_image || '',
  features: Array.isArray(p.features) ? p.features : [],
  backtest_details: {
    ...(p.backtestDetails || p.backtest_details || {}),
    mql5Url: p.mql5Url || p.mql5_url || p.backtestDetails?.mql5Url || p.backtest_details?.mql5Url || '',
  },
  active: p.active !== undefined ? p.active : true,
});

// ─── localStorage helpers (fallback when Supabase not configured) ────────────
const lsGetProducts = () => {
  try {
    const s = localStorage.getItem(STORAGE_KEY + '_products');
    return s ? JSON.parse(s) : DEFAULT_PRODUCTS;
  } catch { return DEFAULT_PRODUCTS; }
};
const lsSaveProducts = (arr) => {
  try { localStorage.setItem(STORAGE_KEY + '_products', JSON.stringify(arr)); } catch {}
};
const lsGetSettings = () => {
  try {
    const s = localStorage.getItem(STORAGE_KEY + '_settings');
    return s ? JSON.parse(s) : DEFAULT_SETTINGS;
  } catch { return DEFAULT_SETTINGS; }
};
const lsSaveSettings = (obj) => {
  try { localStorage.setItem(STORAGE_KEY + '_settings', JSON.stringify(obj)); } catch {}
};

// ─── Provider ────────────────────────────────────────────────────────────────
export const DataProvider = ({ children }) => {
  const [products, setProducts] = useState(DEFAULT_PRODUCTS);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [dbReady, setDbReady] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(
    () => sessionStorage.getItem(AUTH_KEY) === 'true'
  );
  const channelRef = useRef(null);

  // ── Seed default data to Supabase ─────────────────────────────────────────
  const seedDefaults = async () => {
    if (!supabase) return;
    try {
      const rows = DEFAULT_PRODUCTS.map(productToDb);
      const { error } = await supabase.from('products').insert(rows);
      if (!error) {
        setProducts(DEFAULT_PRODUCTS);
        const settingEntries = Object.entries(DEFAULT_SETTINGS).map(([key, value]) => ({
          key, value, updated_at: new Date().toISOString(),
        }));
        await supabase.from('settings').upsert(settingEntries, { onConflict: 'key' });
        setDbReady(true);
      }
    } catch (err) { console.error('Seed error:', err); }
  };

  // ── Load data ─────────────────────────────────────────────────────────────
  const loadData = useCallback(async () => {
    if (!supabaseConfigured || !supabase) {
      // No Supabase config → use localStorage
      console.warn('Supabase not configured. Using localStorage.');
      setProducts(lsGetProducts());
      setSettings(lsGetSettings());
      setLoading(false);
      return;
    }

    try {
      const { data: prodRows, error: prodErr } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: true });

      if (prodErr) {
        console.warn('Supabase products error (table/permission may not be ready):', prodErr.message);
        setProducts(lsGetProducts());
        setDbReady(false);
      } else {
        setDbReady(true);
        if (prodRows.length === 0) {
          await seedDefaults();
        } else {
          setProducts(prodRows.map(dbToProduct));
        }
      }

      const { data: settRows, error: settErr } = await supabase.from('settings').select('*');
      if (!settErr && settRows && settRows.length > 0) {
        const merged = { ...DEFAULT_SETTINGS };
        settRows.forEach((row) => {
          merged[row.key] = { ...DEFAULT_SETTINGS[row.key], ...row.value };
        });
        setSettings(merged);
        setDbReady(true);
      } else {
        setSettings(lsGetSettings());
      }
    } catch (err) {
      console.error('Supabase load error:', err);
      setProducts(lsGetProducts());
      setSettings(lsGetSettings());
    } finally {
      setLoading(false);
    }
  }, []);

  // ── Realtime subscription ─────────────────────────────────────────────────
  const subscribeRealtime = useCallback(() => {
    if (!supabase) return;
    if (channelRef.current) supabase.removeChannel(channelRef.current);

    channelRef.current = supabase
      .channel('realtime-realistisea')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, async () => {
        const { data, error } = await supabase
          .from('products').select('*').order('created_at', { ascending: true });
        if (!error && data) setProducts(data.map(dbToProduct));
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'settings' }, async () => {
        const { data, error } = await supabase.from('settings').select('*');
        if (!error && data && data.length > 0) {
          const merged = { ...DEFAULT_SETTINGS };
          data.forEach((row) => { merged[row.key] = { ...DEFAULT_SETTINGS[row.key], ...row.value }; });
          setSettings(merged);
        }
      })
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') console.log('✅ Realtime connected');
      });
  }, []);

  useEffect(() => {
    loadData();
    subscribeRealtime();

    const handleFocus = () => {
      if (document.visibilityState === 'visible') {
        loadData();
      }
    };
    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleFocus);

    return () => {
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleFocus);
      if (channelRef.current && supabase) supabase.removeChannel(channelRef.current);
    };
  }, [loadData, subscribeRealtime]);

  // ── Auth ──────────────────────────────────────────────────────────────────
  const loginAdmin = (username, password) => {
    if (password === 'admin123') {
      setIsAdminLoggedIn(true);
      sessionStorage.setItem(AUTH_KEY, 'true');
      sessionStorage.setItem(AUTH_KEY + '_user', username || 'admin');
      return { success: true };
    }
    return { success: false, message: 'Password salah! Gunakan password: admin123' };
  };
  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
    sessionStorage.removeItem(AUTH_KEY);
    sessionStorage.removeItem(AUTH_KEY + '_user');
  };

  // ── Product CRUD ──────────────────────────────────────────────────────────
  const addProduct = async (newProduct) => {
    const id = newProduct.id || 'ea-' + Date.now();
    const full = { ...newProduct, id };
    const row = productToDb(full);
    const display = dbToProduct(row);

    if (supabaseConfigured && supabase && dbReady) {
      const { error } = await supabase.from('products').insert([row]);
      if (error) {
        console.error('addProduct error:', error);
        setProducts((prev) => [display, ...prev]);
        lsSaveProducts([display, ...products]);
      }
      // Realtime handles state update
    } else {
      const updated = [display, ...products];
      setProducts(updated);
      lsSaveProducts(updated);
    }
    return display;
  };

  const updateProduct = async (id, updatedFields) => {
    const existing = products.find((p) => p.id === id) || {};
    const merged = { ...existing, ...updatedFields };
    const row = productToDb(merged);
    const display = dbToProduct(row);

    if (supabaseConfigured && supabase && dbReady) {
      const { error } = await supabase.from('products').update(row).eq('id', id);
      if (error) {
        console.error('updateProduct error:', error);
        const updated = products.map((p) => (p.id === id ? display : p));
        setProducts(updated);
        lsSaveProducts(updated);
      }
    } else {
      const updated = products.map((p) => (p.id === id ? display : p));
      setProducts(updated);
      lsSaveProducts(updated);
    }
  };

  const deleteProduct = async (id) => {
    if (supabaseConfigured && supabase && dbReady) {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) {
        console.error('deleteProduct error:', error);
        const updated = products.filter((p) => p.id !== id);
        setProducts(updated);
        lsSaveProducts(updated);
      }
    } else {
      const updated = products.filter((p) => p.id !== id);
      setProducts(updated);
      lsSaveProducts(updated);
    }
  };

  // ── Settings ──────────────────────────────────────────────────────────────
  const updateSettings = async (updatedSettings) => {
    const merged = {
      ...settings,
      ...updatedSettings,
      hero: { ...settings.hero, ...(updatedSettings.hero || {}) },
      contact: { ...settings.contact, ...(updatedSettings.contact || {}) },
      vps: { ...settings.vps, ...(updatedSettings.vps || {}) },
      stats: { ...settings.stats, ...(updatedSettings.stats || {}) },
    };
    setSettings(merged);
    lsSaveSettings(merged);

    if (supabaseConfigured && supabase && dbReady) {
      const entries = Object.entries(merged)
        .filter(([k]) => ['hero', 'contact', 'vps', 'stats'].includes(k))
        .map(([key, value]) => ({ key, value, updated_at: new Date().toISOString() }));
      const { error } = await supabase.from('settings').upsert(entries, { onConflict: 'key' });
      if (error) console.error('updateSettings error:', error);
    }
  };

  const trackWaClick = async () => {
    const newCount = (settings.stats?.waClicks || 0) + 1;
    await updateSettings({ stats: { ...settings.stats, waClicks: newCount } });
  };

  const getWhatsAppLink = (product = null) => {
    const phone = settings.contact?.whatsappNumber || '6287774229255';
    let text = settings.contact?.waMessageTemplate || 'Halo Admin RealistisEA, saya tertarik menyewa EA.';
    if (product) {
      const platform = (product.platform || '').toUpperCase().includes('MT5') ? 'MT5' : 'MT4';
      text = text
        .replace('{ea_name}', product.name)
        .replace('{price}', product.rentalPrice || product.rental_price || '')
        .replace('{platform}', platform)
        .replace(/\bsetup\s+MT4\b/i, `setup ${platform}`);
    } else {
      text = text
        .replace('{ea_name}', 'EA RealistisEA')
        .replace('{price}', 'Paket Pilihan')
        .replace('{platform}', 'MT4');
    }
    return `https://wa.me/${phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(text)}`;
  };

  const resetToDefault = async () => {
    if (supabaseConfigured && supabase && dbReady) {
      await supabase.from('products').delete().neq('id', '___none___');
      await seedDefaults();
      const settingEntries = Object.entries(DEFAULT_SETTINGS).map(([key, value]) => ({
        key, value, updated_at: new Date().toISOString(),
      }));
      await supabase.from('settings').upsert(settingEntries, { onConflict: 'key' });
    }
    setProducts(DEFAULT_PRODUCTS);
    setSettings(DEFAULT_SETTINGS);
    lsSaveProducts(DEFAULT_PRODUCTS);
    lsSaveSettings(DEFAULT_SETTINGS);
  };

  return (
    <DataContext.Provider
      value={{
        products,
        settings,
        loading,
        dbReady,
        supabaseConfigured,
        isAdminLoggedIn,
        loginAdmin,
        logoutAdmin,
        addProduct,
        updateProduct,
        deleteProduct,
        updateSettings,
        trackWaClick,
        getWhatsAppLink,
        resetToDefault,
        DEFAULT_PRODUCTS,
        DEFAULT_SETTINGS,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within a DataProvider');
  return context;
};
