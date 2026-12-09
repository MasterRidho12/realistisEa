import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, TrendingUp, ShieldAlert, Award, FileText, MessageCircle, ExternalLink, Eye, Activity } from 'lucide-react';
import { useData } from '../../context/DataContext';

export const BacktestModal = ({ product, initialReportIndex = 0, reportGroup = null, isOpen, onClose }) => {
  const { getWhatsAppLink, trackWaClick } = useData();
  const [selectedReportIdx, setSelectedReportIdx] = useState(initialReportIndex);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  useEffect(() => {
    setSelectedReportIdx(initialReportIndex || 0);
    setSelectedImageIdx(0);
  }, [product?.id, initialReportIndex, reportGroup?.id, isOpen]);

  useEffect(() => {
    setSelectedImageIdx(0);
  }, [selectedReportIdx]);

  if (!isOpen || !product) return null;

  const baseDetails = product.backtestDetails || {
    period: '02.01.2015 - 08.01.2025 (10 Tahun - M30)',
    initialDeposit: '$1,000.00',
    netProfit: '$3,020,878.36',
    profitFactor: '4.50',
    maxDrawdown: '5.69% ($51,360)',
    winRate: '96.64%',
    totalTrades: '2,444 trades',
    modelingQuality: '99.90% Everytick (Tickstory)',
    notes: 'Laporan resmi pengujian Every-Tick 99.90% Tickstory dengan Quant Analyzer periode 2015-2025.'
  };

  const allReports = Array.isArray(baseDetails.reports) ? baseDetails.reports : [];
  const reports = reportGroup?.broker
    ? allReports.filter((rep) => (rep.broker || 'TPFx').toLowerCase() === reportGroup.broker.toLowerCase())
    : allReports;
  const activeReport = reports[selectedReportIdx] || reports[0] || null;
  const sharedMeta = {
    period: baseDetails.period,
    modelingQuality: baseDetails.modelingQuality,
    modelingSubtitle: baseDetails.modelingSubtitle,
    reportTitle: baseDetails.reportTitle,
    modalTitle: reportGroup?.modalTitle || baseDetails.modalTitle,
    buttonLabel: reportGroup?.buttonLabel || baseDetails.buttonLabel,
    mql5Url: baseDetails.mql5Url,
  };
  const details = activeReport ? { ...sharedMeta, ...activeReport } : baseDetails;
  const rawGallery =
    Array.isArray(details.backtestImages) && details.backtestImages.length > 0
      ? details.backtestImages
          .map((item, i) =>
            typeof item === 'string'
              ? { src: item, label: `Tampilan ${i + 1}` }
              : { src: item?.src || '', label: item?.label || `Tampilan ${i + 1}` }
          )
          .filter((item) => Boolean(item.src))
      : [];
  const fallbackImage = details.backtestImage || (!activeReport ? product.backtestImage : '') || '';
  const galleryImages =
    rawGallery.length > 0
      ? rawGallery
      : fallbackImage
        ? [{ src: fallbackImage, label: 'Laporan' }]
        : [];
  const hasReportContent =
    !activeReport ||
    galleryImages.length > 0 ||
    Boolean(details.netProfit || details.initialDeposit || details.profitFactor);
  const activeImage = galleryImages[selectedImageIdx] || galleryImages[0] || null;
  const previewImage = activeImage?.src || fallbackImage || '/images/backtest-rgrowth.png';
  const pageCount = details.pageCount || 114;

  const handleSewaClick = () => {
    trackWaClick(product.name);
    window.open(getWhatsAppLink(product), '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
        {/* Modal Dialog Card */}
        <div 
          className="relative w-full max-w-4xl max-h-[94vh] sm:max-h-[92vh] flex flex-col bg-[#0D1B16] border border-[#1E382E] rounded-xl sm:rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.8)] overflow-hidden transition-all"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Bar */}
          <div className="shrink-0 flex items-start sm:items-center justify-between gap-2 px-4 py-3 sm:px-6 sm:py-4 border-b border-[#1E382E] bg-[#081410]/90">
            <div className="flex items-start sm:items-center gap-2.5 sm:gap-3 min-w-0">
              <div className="hidden sm:flex p-2 rounded-lg bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30 shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <h3 className="text-sm sm:text-xl font-bold text-white leading-snug">
                    {details.modalTitle || 'Laporan Hasil Backtest Resmi'}
                  </h3>
                  {product.badgeText && (
                    <span className={`text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase shrink-0 ${
                      product.badgeColor === 'blue' 
                        ? 'text-blue-400 bg-blue-500/10 border-blue-500/30' 
                        : 'text-amber-400 bg-amber-500/10 border-amber-500/30'
                    }`}>
                      {product.badgeText}
                    </span>
                  )}
                </div>
                <p className="text-[11px] sm:text-xs text-gray-400 mt-0.5 truncate">
                  {product.name} &bull; Periode: {details.period}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="shrink-0 p-1.5 sm:p-2 text-gray-400 hover:text-white bg-[#0D1B16] hover:bg-[#1E382E] rounded-xl border border-[#1E382E] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="flex-1 p-3.5 sm:p-6 space-y-4 sm:space-y-6 overflow-y-auto">
            
            {/* Multi-Report Risk & Modal Tabs */}
            {reports.length > 1 && (
              <div className="p-2.5 sm:p-3 rounded-xl bg-[#081410] border border-[#1E382E] space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-gray-400">
                    Pilih Profil Risk &amp; Modal ({reports.length} Tab)
                  </span>
                  {activeReport?.label && (
                    <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-semibold text-emerald-400">
                      <span>{activeReport.label}</span>
                      {(activeReport.recommended || activeReport.badgeText) && (
                        <span className="px-1.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider bg-amber-400/15 text-amber-400 border border-amber-400/40">
                          {activeReport.badgeText || 'REKOMENDASI'}
                        </span>
                      )}
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5 sm:gap-2">
                  {reports.map((rep, idx) => {
                    const isActive = idx === selectedReportIdx;
                    const isLastOdd = reports.length % 2 === 1 && idx === reports.length - 1;
                    const repHasData = Boolean(
                      rep.netProfit ||
                        rep.backtestImage ||
                        (Array.isArray(rep.backtestImages) && rep.backtestImages.some((x) => Boolean(x?.src || (typeof x === 'string' && x))))
                    );
                    return (
                      <button
                        key={rep.id || idx}
                        type="button"
                        onClick={() => setSelectedReportIdx(idx)}
                        className={`px-2.5 py-2 sm:px-3 sm:py-2 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2 ${
                          isLastOdd ? 'col-span-2 sm:col-span-1' : ''
                        } ${
                          isActive
                            ? 'bg-[#0B241A] border-[#10B981] text-white shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                            : 'bg-[#0D1B16] border-[#1E382E] text-gray-300 hover:text-white hover:border-[#10B981]/40'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 ${
                            repHasData ? 'bg-[#10B981]' : 'bg-gray-500/60'
                          }`}
                        />
                        <div className="min-w-0 leading-tight">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className={`text-[11px] sm:text-xs font-extrabold ${isActive ? 'text-[#10B981]' : 'text-white'}`}>
                              {rep.shortLabel || rep.label}
                            </span>
                            {(rep.recommended || rep.badgeText) && (
                              <span className="inline-block px-1.5 py-0.5 rounded-full text-[8px] sm:text-[9px] font-extrabold uppercase tracking-wider bg-amber-400/15 text-amber-400 border border-amber-400/40 shrink-0">
                                {rep.badgeText || 'REKOMENDASI'}
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] text-gray-400 truncate mt-0.5">
                            {repHasData
                              ? `${rep.netProfit || ''}${rep.maxDrawdown ? ` • DD ${rep.maxDrawdown.split(' ')[0]}` : ''}`
                              : 'Belum diisi'}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {!hasReportContent ? (
              <div className="p-8 rounded-2xl bg-[#081410] border border-dashed border-[#1E382E] text-center space-y-2.5">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#10B981]/10 border border-[#10B981]/30 text-[#10B981] mx-auto">
                  <FileText className="w-5 h-5" />
                </div>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Data Backtest {activeReport?.label} Belum Diunggah
                </h4>
                <p className="text-xs text-gray-400 max-w-lg mx-auto leading-relaxed">
                  Tab ini sudah disiapkan untuk menampilkan bukti Strategy Tester Report, Grafik Balance &amp; Equity, Statistik, serta rincian profit dan drawdown. Anda dapat mengisi data &amp; gambar melalui <strong className="text-emerald-400">Admin Dashboard</strong>.
                </p>
              </div>
            ) : (
              <>
            {/* Backtest Chart Image Preview */}
            {galleryImages.length > 0 && (
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs text-gray-400">
                <span className="font-semibold text-gray-300">
                  {details.reportTitle || 'Laporan Resmi Quant Analyzer & Kurva Ekuitas'}
                </span>
                <span className="text-emerald-400 font-medium">
                  {details.modelingSubtitle || details.modelingQuality || 'Tickstory 99.9% Everytick Modeling'}
                </span>
              </div>

              {galleryImages.length > 1 && (
                <div className={`grid ${galleryImages.length === 2 ? 'grid-cols-2' : 'grid-cols-3'} sm:flex sm:flex-wrap gap-1.5 sm:gap-2`}>
                  {galleryImages.map((img, idx) => {
                    const isSelected = idx === selectedImageIdx;
                    return (
                      <button
                        key={img.src || idx}
                        type="button"
                        onClick={() => setSelectedImageIdx(idx)}
                        className={`px-2 py-1.5 sm:px-3 rounded-lg text-[10px] sm:text-xs font-bold border transition-all cursor-pointer text-center leading-tight ${
                          isSelected
                            ? 'bg-[#10B981]/20 border-[#10B981] text-[#10B981] shadow-[0_0_12px_rgba(16,185,129,0.2)]'
                            : 'bg-[#081410] border-[#1E382E] text-gray-400 hover:text-white hover:border-[#10B981]/40'
                        }`}
                      >
                        {idx + 1}. {img.label}
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="w-full bg-[#081410] border border-[#1E382E] rounded-xl overflow-hidden p-1.5 sm:p-2 shadow-inner">
                <img
                  src={previewImage}
                  alt={`Laporan Backtest ${product.name} - ${activeImage?.label || ''}`}
                  className="w-full h-auto object-contain rounded-lg max-h-[260px] sm:max-h-[440px] mx-auto cursor-zoom-in"
                  onClick={() => window.open(previewImage, '_blank')}
                  onError={(e) => {
                    e.target.src = '/images/backtest-rgrowth.png';
                  }}
                />
              </div>

              {galleryImages.length > 1 && (
                <div className={`grid ${galleryImages.length === 2 ? 'grid-cols-2' : 'grid-cols-3'} gap-1.5 sm:gap-2.5`}>
                  {galleryImages.map((img, idx) => {
                    const isSelected = idx === selectedImageIdx;
                    return (
                      <button
                        key={`thumb-${img.src || idx}`}
                        type="button"
                        onClick={() => setSelectedImageIdx(idx)}
                        className={`group text-left rounded-lg sm:rounded-xl overflow-hidden border p-1 sm:p-1.5 bg-[#081410] transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#10B981] ring-1 ring-[#10B981]/50'
                            : 'border-[#1E382E] opacity-75 hover:opacity-100 hover:border-[#10B981]/40'
                        }`}
                      >
                        <img
                          src={img.src}
                          alt={img.label}
                          className="w-full h-14 sm:h-24 object-cover rounded mb-1 sm:mb-1.5"
                        />
                        <div className={`text-[9px] sm:text-[11px] font-semibold truncate px-0.5 ${isSelected ? 'text-[#10B981]' : 'text-gray-300'}`}>
                          {img.label}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              <p className="text-[11px] text-gray-500 text-center italic">Tap / klik gambar utama untuk memperbesar resolusi penuh</p>
            </div>
            )}

            {/* MQL5 Live Signal Banner (if available) */}
            {(product.mql5Url || details.mql5Url) && (
              <div className="bg-gradient-to-r from-[#0B241A] to-[#0D1B16] border border-[#10B981]/40 p-4 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-[0_0_20px_rgba(16,185,129,0.15)]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#10B981]/20 border border-[#10B981]/30 flex items-center justify-center text-[#10B981] shrink-0">
                    <Activity className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h5 className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
                      <span>Portofolio Trading Terverifikasi di MQL5</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    </h5>
                    <p className="text-[11px] text-gray-400">
                      Pantau performa live eksekusi real-time dan riwayat trading akun aktif kami di portal resmi MQL5.
                    </p>
                  </div>
                </div>
                <a
                  href={product.mql5Url || details.mql5Url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-[#10B981] hover:bg-[#059669] text-[#06100C] font-extrabold text-xs px-4 py-2 rounded-full transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)] cursor-pointer"
                >
                  <span>Buka Portofolio MQL5</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            {/* Key Metrics Grid */}
            <div>
              <div className="mb-3">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Ringkasan Metrik Utama
                </h4>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                <div className="bg-[#081410] border border-[#1E382E] p-2.5 sm:p-3 rounded-xl">
                  <span className="text-[10px] sm:text-[11px] text-gray-400 block mb-0.5">Deposit Awal</span>
                  <span className="text-xs sm:text-base font-extrabold text-white break-words">{details.initialDeposit}</span>
                </div>
                <div className="bg-[#081410] border border-[#1E382E] p-2.5 sm:p-3 rounded-xl">
                  <span className="text-[10px] sm:text-[11px] text-gray-400 block mb-0.5">Total Net Profit</span>
                  <span className="text-xs sm:text-base font-extrabold text-[#10B981] break-words">{details.netProfit}</span>
                </div>
                <div className="bg-[#081410] border border-[#1E382E] p-2.5 sm:p-3 rounded-xl">
                  <span className="text-[10px] sm:text-[11px] text-gray-400 block mb-0.5">
                    {details.equityDrawdown || details.balanceRelativeDrawdown ? 'Balance DD Maximal' : 'Maximal Drawdown'}
                  </span>
                  <span className="text-xs sm:text-base font-extrabold text-amber-400 break-words leading-tight block">{details.maxDrawdown}</span>
                </div>
                {details.balanceRelativeDrawdown && (
                  <div className="bg-[#081410] border border-[#1E382E] p-2.5 sm:p-3 rounded-xl">
                    <span className="text-[10px] sm:text-[11px] text-gray-400 block mb-0.5">Balance DD Relative</span>
                    <span className="text-xs sm:text-base font-extrabold text-amber-400 break-words leading-tight block">{details.balanceRelativeDrawdown}</span>
                  </div>
                )}
                {details.equityDrawdown && (
                  <div className="bg-[#081410] border border-[#1E382E] p-2.5 sm:p-3 rounded-xl">
                    <span className="text-[10px] sm:text-[11px] text-gray-400 block mb-0.5">Equity DD Maximal</span>
                    <span className="text-xs sm:text-base font-extrabold text-amber-400 break-words leading-tight block">{details.equityDrawdown}</span>
                  </div>
                )}
                {details.equityRelativeDrawdown && (
                  <div className="bg-[#081410] border border-[#1E382E] p-2.5 sm:p-3 rounded-xl">
                    <span className="text-[10px] sm:text-[11px] text-gray-400 block mb-0.5">Equity DD Relative</span>
                    <span className="text-xs sm:text-base font-extrabold text-amber-400 break-words leading-tight block">{details.equityRelativeDrawdown}</span>
                  </div>
                )}
                {details.balanceAbsoluteDrawdown && (
                  <div className="bg-[#081410] border border-[#1E382E] p-2.5 sm:p-3 rounded-xl">
                    <span className="text-[10px] sm:text-[11px] text-gray-400 block mb-0.5">Balance DD Absolute</span>
                    <span className="text-xs sm:text-base font-extrabold text-white break-words">{details.balanceAbsoluteDrawdown}</span>
                  </div>
                )}
                {details.equityAbsoluteDrawdown && (
                  <div className="bg-[#081410] border border-[#1E382E] p-2.5 sm:p-3 rounded-xl">
                    <span className="text-[10px] sm:text-[11px] text-gray-400 block mb-0.5">Equity DD Absolute</span>
                    <span className="text-xs sm:text-base font-extrabold text-white break-words">{details.equityAbsoluteDrawdown}</span>
                  </div>
                )}
                <div className="bg-[#081410] border border-[#1E382E] p-2.5 sm:p-3 rounded-xl">
                  <span className="text-[10px] sm:text-[11px] text-gray-400 block mb-0.5">Profit Factor</span>
                  <span className="text-xs sm:text-base font-extrabold text-white break-words">{details.profitFactor}</span>
                </div>
                <div className="bg-[#081410] border border-[#1E382E] p-2.5 sm:p-3 rounded-xl">
                  <span className="text-[10px] sm:text-[11px] text-gray-400 block mb-0.5">Win Rate</span>
                  <span className="text-xs sm:text-base font-extrabold text-[#10B981] break-words">{details.winRate}</span>
                </div>
                <div className="bg-[#081410] border border-[#1E382E] p-2.5 sm:p-3 rounded-xl">
                  <span className="text-[10px] sm:text-[11px] text-gray-400 block mb-0.5">Total Transaksi</span>
                  <span className="text-xs sm:text-base font-extrabold text-white break-words">{details.totalTrades}</span>
                </div>
                <div className="bg-[#081410] border border-[#1E382E] p-2.5 sm:p-3 rounded-xl col-span-2">
                  <span className="text-[10px] sm:text-[11px] text-gray-400 block mb-0.5">Kualitas Pemodelan Data</span>
                  <span className="text-xs sm:text-base font-extrabold text-emerald-400 break-words">{details.modelingQuality}</span>
                </div>
                {details.cagr && (
                  <div className="bg-[#081410] border border-[#1E382E] p-2.5 sm:p-3 rounded-xl">
                    <span className="text-[10px] sm:text-[11px] text-gray-400 block mb-0.5">CAGR</span>
                    <span className="text-xs sm:text-base font-extrabold text-[#10B981] break-words">{details.cagr}</span>
                  </div>
                )}
                {details.returnDdRatio && (
                  <div className="bg-[#081410] border border-[#1E382E] p-2.5 sm:p-3 rounded-xl">
                    <span className="text-[10px] sm:text-[11px] text-gray-400 block mb-0.5">Return / DD Ratio</span>
                    <span className="text-xs sm:text-base font-extrabold text-white break-words">{details.returnDdRatio}</span>
                  </div>
                )}
                {details.monthlyAvgProfit && (
                  <div className="bg-[#081410] border border-[#1E382E] p-2.5 sm:p-3 rounded-xl">
                    <span className="text-[10px] sm:text-[11px] text-gray-400 block mb-0.5">Rata-rata Profit / Bln</span>
                    <span className="text-xs sm:text-base font-extrabold text-[#10B981] break-words">{details.monthlyAvgProfit}</span>
                  </div>
                )}
                {details.dailyAvgProfit && (
                  <div className="bg-[#081410] border border-[#1E382E] p-2.5 sm:p-3 rounded-xl">
                    <span className="text-[10px] sm:text-[11px] text-gray-400 block mb-0.5">Rata-rata Profit / Hari</span>
                    <span className="text-xs sm:text-base font-extrabold text-[#10B981] break-words">{details.dailyAvgProfit}</span>
                  </div>
                )}
                {details.profitInPips && (
                  <div className="bg-[#081410] border border-[#1E382E] p-2.5 sm:p-3 rounded-xl">
                    <span className="text-[10px] sm:text-[11px] text-gray-400 block mb-0.5">Profit in Pips</span>
                    <span className="text-xs sm:text-base font-extrabold text-amber-400 break-words">{details.profitInPips}</span>
                  </div>
                )}
                {details.averageTrade && (
                  <div className="bg-[#081410] border border-[#1E382E] p-2.5 sm:p-3 rounded-xl">
                    <span className="text-[10px] sm:text-[11px] text-gray-400 block mb-0.5">Rata-rata per Trade</span>
                    <span className="text-xs sm:text-base font-extrabold text-white break-words">{details.averageTrade}</span>
                  </div>
                )}
                {details.grossProfit && (
                  <div className="bg-[#081410] border border-[#1E382E] p-2.5 sm:p-3 rounded-xl">
                    <span className="text-[10px] sm:text-[11px] text-gray-400 block mb-0.5">Gross Profit</span>
                    <span className="text-xs sm:text-base font-extrabold text-[#10B981] break-words">{details.grossProfit}</span>
                  </div>
                )}
                {details.grossLoss && (
                  <div className="bg-[#081410] border border-[#1E382E] p-2.5 sm:p-3 rounded-xl">
                    <span className="text-[10px] sm:text-[11px] text-gray-400 block mb-0.5">Gross Loss</span>
                    <span className="text-xs sm:text-base font-extrabold text-red-400 break-words">{details.grossLoss}</span>
                  </div>
                )}
                {details.winCount && (
                  <div className="bg-[#081410] border border-[#1E382E] p-2.5 sm:p-3 rounded-xl">
                    <span className="text-[10px] sm:text-[11px] text-gray-400 block mb-0.5">Rasio Menang / Kalah</span>
                    <span className="text-xs sm:text-base font-extrabold text-white break-words leading-tight block">{details.winCount} / {details.lossCount}</span>
                  </div>
                )}
                {details.recoveryFactor && (
                  <div className="bg-[#081410] border border-[#1E382E] p-2.5 sm:p-3 rounded-xl">
                    <span className="text-[10px] sm:text-[11px] text-gray-400 block mb-0.5">Recovery Factor</span>
                    <span className="text-xs sm:text-base font-extrabold text-[#10B981] break-words">{details.recoveryFactor}</span>
                  </div>
                )}
                {details.sharpeRatio && (
                  <div className="bg-[#081410] border border-[#1E382E] p-2.5 sm:p-3 rounded-xl">
                    <span className="text-[10px] sm:text-[11px] text-gray-400 block mb-0.5">Sharpe Ratio</span>
                    <span className="text-xs sm:text-base font-extrabold text-white break-words">{details.sharpeRatio}</span>
                  </div>
                )}
                {details.expectedPayoff && (
                  <div className="bg-[#081410] border border-[#1E382E] p-2.5 sm:p-3 rounded-xl">
                    <span className="text-[10px] sm:text-[11px] text-gray-400 block mb-0.5">Expected Payoff</span>
                    <span className="text-xs sm:text-base font-extrabold text-[#10B981] break-words">{details.expectedPayoff}</span>
                  </div>
                )}
                {details.lotSetting && (
                  <div className="bg-[#081410] border border-[#1E382E] p-2.5 sm:p-3 rounded-xl col-span-2">
                    <span className="text-[10px] sm:text-[11px] text-gray-400 block mb-0.5">Setting Risk & Lot</span>
                    <span className="text-xs sm:text-base font-extrabold text-white break-words">{details.lotSetting}</span>
                  </div>
                )}
                {details.sqn && (
                  <div className="bg-[#081410] border border-[#1E382E] p-2.5 sm:p-3 rounded-xl">
                    <span className="text-[10px] sm:text-[11px] text-gray-400 block mb-0.5">System Quality (SQN)</span>
                    <span className="text-xs sm:text-base font-extrabold text-emerald-400 break-words">{details.sqn}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Monthly Performance Table ($) */}
            {Array.isArray(details.monthlyPerformance) && details.monthlyPerformance.length > 0 && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Monthly Performance ($)
                  </h4>
                  <span className="sm:hidden text-[10px] text-gray-500 italic">
                    Geser tabel &rarr;
                  </span>
                </div>
                <div className="w-full overflow-x-auto rounded-xl border border-[#1E382E] bg-[#081410]">
                  <table className="w-full min-w-[760px] text-right border-collapse">
                    <thead>
                      <tr className="border-b border-[#1E382E] bg-[#0B1F17] text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-gray-400">
                        <th className="sticky left-0 z-10 bg-[#0B1F17] px-3 py-2.5 text-left border-r border-[#1E382E]/70">
                          Year
                        </th>
                        {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m) => (
                          <th key={m} className="px-2.5 py-2.5">
                            {m}
                          </th>
                        ))}
                        <th className="px-3 py-2.5 text-emerald-400 border-l border-[#1E382E]/70 bg-[#0B241A]/60">
                          YTD
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1E382E]/60 text-[11px] sm:text-xs font-mono">
                      {details.monthlyPerformance.map((row) => (
                        <tr key={row.year} className="hover:bg-[#0D1B16]/80 transition-colors">
                          <td className="sticky left-0 z-10 bg-[#081410] px-3 py-2.5 text-left font-sans font-extrabold text-white border-r border-[#1E382E]/70">
                            {row.year}
                          </td>
                          {(row.months || []).map((val, idx) => {
                            const num = Number(val);
                            const isZero = val === null || val === undefined || num === 0;
                            const formatted = isZero
                              ? '-'
                              : num < 0
                                ? `-${Math.abs(num).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                                : num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
                            return (
                              <td
                                key={idx}
                                className={`px-2.5 py-2.5 whitespace-nowrap ${
                                  isZero
                                    ? 'text-gray-500'
                                    : num < 0
                                      ? 'text-red-400 font-semibold'
                                      : 'text-[#10B981] font-semibold'
                                }`}
                              >
                                {formatted}
                              </td>
                            );
                          })}
                          <td className="px-3 py-2.5 whitespace-nowrap font-extrabold text-[#10B981] border-l border-[#1E382E]/70 bg-[#0B241A]/40">
                            ${Number(row.ytd || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Notes & Risk Transparency */}
            <div className="bg-[#0B241A]/50 border border-[#1E382E] p-3.5 sm:p-4 rounded-xl flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div className="text-xs text-gray-300 leading-relaxed">
                <strong className="text-white block mb-0.5">Transparansi Logika Trading:</strong>
                {details.notes || 'Pengujian dilakukan dengan spread mengambang nyata dan fixed stop loss 2% per open posisi. Tidak menggunakan strategi berisiko seperti Martingale, Grid, atau Averaging tanpa batas.'}
              </div>
            </div>

            {/* Bottom PDF Document Box */}
            {details.reportPdf && (
              <div className="bg-[#081410] border border-[#1E382E] p-3.5 sm:p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start sm:items-center gap-3 min-w-0">
                  <div className="p-2 rounded-lg bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30 shrink-0">
                    <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold text-white leading-snug">
                      {activeReport?.label
                        ? `Dokumen Laporan PDF — ${activeReport.label}`
                        : 'Dokumen Laporan Backtest Lengkap (PDF)'}
                    </div>
                    <div className="text-[11px] text-gray-400 mt-0.5">
                      Laporan Resmi ({pageCount} Halaman &bull; Watermark RealistisEA)
                    </div>
                  </div>
                </div>
                <a
                  href={`${details.reportPdf}${details.reportPdf.includes('?') ? '&' : '?'}v=4#toolbar=0&navpanes=0`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#10B981]/15 hover:bg-[#10B981]/25 border border-[#10B981]/40 hover:border-[#10B981] text-[#10B981] text-xs font-bold transition-all shadow-[0_0_10px_rgba(16,185,129,0.2)] cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Lihat Dokumen Lengkap ({pageCount} Hal)</span>
                </a>
              </div>
            )}
              </>
            )}

          </div>

          {/* Footer Actions */}
          <div className="shrink-0 px-4 py-3 sm:px-6 sm:py-4 border-t border-[#1E382E] bg-[#081410]/90 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-3">
            <div className="hidden sm:block text-xs text-gray-400 text-left">
              {details.reportPdf
                ? `Laporan resmi ${pageCount} halaman berwatermark RealistisEA dapat dilihat di bagian bawah laporan.`
                : 'Ringkasan hasil pengujian historis EA RealistisEA.'}
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-gray-300 hover:text-white bg-[#0D1B16] border border-[#1E382E] rounded-full transition-colors cursor-pointer"
              >
                Tutup
              </button>
              {(product.mql5Url || details.mql5Url) && (
                <a
                  href={product.mql5Url || details.mql5Url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 bg-[#081410] hover:bg-[#13271F] text-emerald-400 hover:text-emerald-300 border border-[#10B981]/40 hover:border-[#10B981] font-bold text-xs px-3.5 py-2 rounded-full transition-all shadow-[0_0_10px_rgba(16,185,129,0.2)] cursor-pointer"
                >
                  <Activity className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Portofolio MQL5</span>
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
              )}
              <button
                onClick={handleSewaClick}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-[#10B981] hover:bg-[#059669] text-[#06100C] font-bold text-xs px-4 sm:px-5 py-2 rounded-full transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)] cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Sewa EA Ini via WhatsApp</span>
              </button>
            </div>
          </div>

        </div>
      </div>
  );
};
