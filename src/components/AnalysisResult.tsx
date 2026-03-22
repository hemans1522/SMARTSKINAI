import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, AlertCircle, Calendar, Pill, Utensils, ArrowRight, Download, ArrowLeft, FileText, Check, Sparkles, ShieldCheck, Loader2, ChevronDown, ChevronUp, Bell, Save, History, ExternalLink, Clock, Trash2 } from 'lucide-react';
import jsPDF from 'jspdf';
import { toPng } from 'html-to-image';

interface AnalysisResultProps {
  isOpen: boolean;
  onClose: () => void;
  result: {
    id?: string;
    date?: string;
    condition: string;
    confidence: number;
    severity: 'Mild' | 'Moderate' | 'Severe';
    analysisDetails?: string;
    externalLink?: string;
    prescriptions: {
      name: string;
      type: string;
      dosage: string;
      duration: string;
      storage?: string;
      sideEffects?: string;
    }[];
    dietRecommendations: {
      include: { category: string; items: string }[];
      avoid: string[];
      whyAvoid?: string;
      tips: string[];
    };
  } | null;
}

export default function AnalysisResult({ isOpen, onClose, result: currentResult }: AnalysisResultProps) {
  const reportRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = React.useState(false);
  const [expandedPrescription, setExpandedPrescription] = React.useState<number | null>(0);
  const [isSaved, setIsSaved] = React.useState(false);
  const [reminderSet, setReminderSet] = React.useState<string | null>(null);
  const [isExporting, setIsExporting] = React.useState(false);
  const [view, setView] = React.useState<'current' | 'history'>('current');
  const [history, setHistory] = React.useState<any[]>([]);
  const [selectedHistoryItem, setSelectedHistoryItem] = React.useState<any>(null);
  const [reminderTime, setReminderTime] = React.useState('09:00');
  const [showTimePicker, setShowTimePicker] = React.useState<string | null>(null);

  const result = selectedHistoryItem || currentResult;

  React.useEffect(() => {
    const savedHistory = JSON.parse(localStorage.getItem('skin_analysis_history') || '[]');
    setHistory(savedHistory);
  }, [isOpen]);

  if (!result && view === 'current') return null;

  const handleDownloadPDF = async () => {
    if (!reportRef.current) {
      console.error('Report reference is null');
      return;
    }
    setIsDownloading(true);
    setIsExporting(true);

    try {
      console.log('Starting PDF generation...');
      // Wait for state update and re-render with all accordions open
      await new Promise(resolve => setTimeout(resolve, 1000));

      const element = reportRef.current;
      
      console.log('Capturing element to image...');
      // Use toPng from html-to-image
      const imgData = await toPng(element, {
        quality: 0.95,
        pixelRatio: 2,
        backgroundColor: '#f8fafc',
        width: 1200,
        style: {
          height: 'auto',
          overflow: 'visible',
          width: '1200px',
          maxWidth: 'none',
          margin: '0',
          padding: '40px',
        },
        cacheBust: true,
      });
      
      console.log('Image captured, creating PDF...');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      
      const img = new Image();
      img.src = imgData;
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
      });
      
      const imgWidth = 1200;
      const imgHeight = img.height;
      const ratio = pdfWidth / imgWidth;
      const totalPdfHeight = imgHeight * ratio;
      
      let heightLeft = totalPdfHeight;
      let position = 0;

      // Add first page
      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, totalPdfHeight, undefined, 'FAST');
      heightLeft -= pageHeight;

      // Add subsequent pages if content overflows
      while (heightLeft > 0) {
        pdf.addPage();
        position = heightLeft - totalPdfHeight;
        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, totalPdfHeight, undefined, 'FAST');
        heightLeft -= pageHeight;
      }
      
      console.log('Saving PDF...');
      pdf.save(`SmartSkinAI-Analysis-${result.condition.replace(/\s+/g, '-')}.pdf`);
      console.log('PDF saved successfully');
    } catch (error) {
      console.error('Detailed error generating PDF:', error);
      alert('Failed to generate PDF. This can happen due to browser security restrictions or complex layouts. Please try: \n1. Opening the app in a new tab\n2. Using a different browser\n3. Ensuring the page is fully loaded');
    } finally {
      setIsDownloading(false);
      setIsExporting(false);
    }
  };

  const handleSaveToHistory = () => {
    const savedHistory = JSON.parse(localStorage.getItem('skin_analysis_history') || '[]');
    const newEntry = {
      ...result,
      id: Date.now().toString(),
      date: new Date().toISOString()
    };
    const updatedHistory = [newEntry, ...savedHistory];
    localStorage.setItem('skin_analysis_history', JSON.stringify(updatedHistory));
    setHistory(updatedHistory);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const deleteHistoryItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updatedHistory = history.filter(item => item.id !== id);
    localStorage.setItem('skin_analysis_history', JSON.stringify(updatedHistory));
    setHistory(updatedHistory);
    if (selectedHistoryItem?.id === id) {
      setSelectedHistoryItem(null);
      setView('history');
    }
  };

  const handleSetReminder = (type: string) => {
    setReminderSet(`${type} at ${reminderTime}`);
    setShowTimePicker(null);
    setTimeout(() => setReminderSet(null), 3000);
  };

  const severityColors = {
    Mild: 'text-emerald-600 bg-emerald-50',
    Moderate: 'text-amber-600 bg-amber-50',
    Severe: 'text-rose-600 bg-rose-50'
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative h-full w-full max-w-5xl overflow-hidden bg-slate-50 sm:h-[90vh] sm:rounded-[2.5rem] shadow-2xl"
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between bg-white px-6 py-4 border-b border-slate-100">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => {
                    if (selectedHistoryItem) {
                      setSelectedHistoryItem(null);
                      setView('history');
                    } else {
                      onClose();
                    }
                  }}
                  className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-teal-600 transition-colors"
                >
                  <ArrowLeft size={18} />
                  {selectedHistoryItem ? 'Back to History' : 'New Analysis'}
                </button>
                
                <div className="h-6 w-[1px] bg-slate-200 mx-2" />

                <button
                  onClick={() => setView(view === 'current' ? 'history' : 'current')}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-all ${
                    view === 'history' ? 'bg-teal-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <History size={18} />
                  History
                </button>

                {view === 'current' && !selectedHistoryItem && (
                  <button
                    onClick={handleSaveToHistory}
                    className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-all active:scale-95 ${
                      isSaved ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {isSaved ? <Check size={18} /> : <Save size={18} />}
                    {isSaved ? 'Saved' : 'Save'}
                  </button>
                )}
              </div>
              
              <div className="flex items-center gap-3">
                {reminderSet && (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="hidden sm:flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200"
                  >
                    <Bell size={14} />
                    {reminderSet}
                  </motion.div>
                )}
                <button
                  onClick={handleDownloadPDF}
                  disabled={isDownloading || view === 'history' && !selectedHistoryItem}
                  className="flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-teal-500/20 transition-all hover:bg-teal-600 active:scale-95 disabled:opacity-70"
                >
                  {isDownloading ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <Download size={18} />
                  )}
                  {isDownloading ? 'Generating...' : 'Download PDF'}
                </button>
              </div>
            </div>

            <div className="h-full overflow-y-auto bg-slate-50 pb-20">
              {view === 'history' && !selectedHistoryItem ? (
                <div className="mx-auto max-w-4xl p-6 sm:p-10">
                  <div className="mb-10 text-center">
                    <h2 className="text-3xl font-bold text-slate-800">Analysis History</h2>
                    <p className="mt-2 text-slate-500">View your previous skin analysis results</p>
                  </div>

                  {history.length > 0 ? (
                    <div className="grid grid-cols-1 gap-4">
                      {history.map((item) => (
                        <div 
                          key={item.id}
                          onClick={() => setSelectedHistoryItem(item)}
                          className="group flex items-center justify-between rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition-all hover:shadow-md hover:ring-teal-500/30 cursor-pointer"
                        >
                          <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                              <FileText size={24} />
                            </div>
                            <div>
                              <h3 className="font-bold text-slate-800">{item.condition}</h3>
                              <p className="text-xs text-slate-500">
                                {new Date(item.date).toLocaleDateString()} at {new Date(item.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right hidden sm:block">
                              <span className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${severityColors[item.severity as keyof typeof severityColors]}`}>
                                {item.severity}
                              </span>
                              <p className="mt-1 text-xs font-medium text-slate-400">{item.confidence}% Match</p>
                            </div>
                            <button 
                              onClick={(e) => deleteHistoryItem(item.id, e)}
                              className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-500 transition-colors"
                            >
                              <Trash2 size={18} />
                            </button>
                            <ArrowRight size={20} className="text-slate-300 group-hover:text-teal-500 transition-colors" />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 text-slate-300">
                        <History size={40} />
                      </div>
                      <h3 className="text-xl font-bold text-slate-800">No history found</h3>
                      <p className="mt-2 text-slate-500">Your saved analysis results will appear here.</p>
                      <button 
                        onClick={() => setView('current')}
                        className="mt-6 rounded-xl bg-teal-500 px-6 py-3 text-sm font-bold text-white transition-all hover:bg-teal-600"
                      >
                        Back to Result
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div ref={reportRef} id="pdf-report-content" className="mx-auto max-w-4xl bg-slate-50 p-6 sm:p-10">
                  <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-slate-800">Analysis Results</h1>
                    <p className="mt-2 text-slate-500">Based on AI analysis of your uploaded image</p>
                    {selectedHistoryItem && (
                      <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-1 text-xs font-bold text-slate-500">
                        <Calendar size={14} />
                        Analyzed on {new Date(selectedHistoryItem.date).toLocaleDateString()}
                      </div>
                    )}
                  </div>

                  {/* Condition Header */}
                  <div className="mb-8 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200">
                    <div className="bg-teal-500 px-8 py-6 text-white">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-widest opacity-80">Detected Condition</p>
                          <h2 className="mt-1 text-4xl font-black">{result.condition}</h2>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1.5 rounded-full bg-white/20 px-4 py-1.5 text-sm font-bold backdrop-blur-md">
                            <AlertCircle size={16} />
                            {result.severity}
                          </div>
                          <div className="flex items-center gap-1.5 rounded-full bg-white/20 px-4 py-1.5 text-sm font-bold backdrop-blur-md">
                            {result.confidence}% Match
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="p-8">
                      <p className="text-lg leading-relaxed text-slate-600 mb-6">
                        {result.analysisDetails}
                      </p>
                      <div className="flex flex-wrap gap-4">
                        <button 
                          onClick={() => window.open(result.externalLink || `https://www.google.com/search?q=${encodeURIComponent(result.condition + ' dermatology resource')}`, '_blank')}
                          className="flex items-center gap-2 rounded-xl bg-slate-100 px-5 py-2.5 text-sm font-bold text-slate-700 transition-all hover:bg-slate-200 active:scale-95"
                        >
                          <ExternalLink size={18} />
                          Learn More
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Prescriptions */}
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-500 text-white">
                            <Pill size={20} />
                          </div>
                          <h3 className="text-xl font-bold text-slate-800">Prescriptions</h3>
                        </div>
                        <div className="relative">
                          <button 
                            onClick={() => setShowTimePicker(showTimePicker === 'prescription' ? null : 'prescription')}
                            className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                              reminderSet?.includes('Prescription') ? 'bg-emerald-100 text-emerald-700' : 'bg-teal-50 text-teal-700 hover:bg-teal-100'
                            }`}
                          >
                            <Bell size={14} />
                            {reminderSet?.includes('Prescription') ? 'Reminder Set!' : 'Set Reminder'}
                          </button>
                          
                          {showTimePicker === 'prescription' && (
                            <div className="absolute right-0 top-full mt-2 z-30 w-48 rounded-2xl bg-white p-4 shadow-2xl ring-1 ring-slate-200">
                              <p className="text-xs font-bold text-slate-500 mb-3">Set Daily Reminder</p>
                              <div className="flex items-center gap-2 mb-4">
                                <Clock size={16} className="text-teal-500" />
                                <input 
                                  type="time" 
                                  value={reminderTime}
                                  onChange={(e) => setReminderTime(e.target.value)}
                                  className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2 text-sm outline-none focus:border-teal-500"
                                />
                              </div>
                              <button 
                                onClick={() => handleSetReminder('Prescription')}
                                className="w-full rounded-xl bg-teal-500 py-2 text-xs font-bold text-white transition-all hover:bg-teal-600"
                              >
                                Confirm
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        {result.prescriptions.map((p, i) => (
                          <div key={i} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
                            <button
                              onClick={() => setExpandedPrescription(expandedPrescription === i ? null : i)}
                              className="flex w-full items-center justify-between p-5 text-left transition-colors hover:bg-slate-50"
                            >
                              <div className="flex items-center gap-3">
                                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-600 font-bold text-sm">
                                  {i + 1}
                                </span>
                                <h4 className="font-bold text-slate-800">{p.name}</h4>
                              </div>
                              {expandedPrescription === i ? <ChevronUp size={20} className="text-slate-400" /> : <ChevronDown size={20} className="text-slate-400" />}
                            </button>
                            
                            <AnimatePresence>
                              {(expandedPrescription === i || isExporting) && (
                                <motion.div
                                  initial={isExporting ? false : { height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="overflow-hidden"
                                >
                                  <div className="px-5 pb-5 pt-0 border-t border-slate-50">
                                    <div className="mt-4 space-y-4">
                                      <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                                        <span>Details</span>
                                        <span className="rounded-full bg-slate-100 px-2 py-0.5">{p.type}</span>
                                      </div>
                                      
                                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="space-y-3">
                                          <div className="flex items-start gap-3">
                                            <FileText size={16} className="mt-0.5 text-slate-400" />
                                            <p className="text-sm text-slate-600">
                                              <span className="font-bold text-slate-700">Dosage:</span> {p.dosage}
                                            </p>
                                          </div>
                                          <div className="flex items-start gap-3">
                                            <CheckCircle2 size={16} className="mt-0.5 text-slate-400" />
                                            <p className="text-sm text-slate-600">
                                              <span className="font-bold text-slate-700">Duration:</span> {p.duration}
                                            </p>
                                          </div>
                                        </div>
                                        
                                        <div className="space-y-3">
                                          <div className="flex items-start gap-3">
                                            <ShieldCheck size={16} className="mt-0.5 text-slate-400" />
                                            <p className="text-sm text-slate-600">
                                              <span className="font-bold text-slate-700">Storage:</span> {p.storage || 'Store in a cool, dry place away from direct sunlight.'}
                                            </p>
                                          </div>
                                        </div>
                                      </div>

                                      <div className="rounded-xl bg-rose-50 p-3 ring-1 ring-rose-100">
                                        <div className="flex items-center gap-2 text-xs font-bold text-rose-600 mb-1">
                                          <AlertCircle size={14} />
                                          Possible Side Effects
                                        </div>
                                        <p className="text-xs text-rose-700 leading-relaxed">
                                          {p.sideEffects || 'May cause mild skin irritation, redness, or dryness. Consult your doctor if symptoms persist.'}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Diet Recommendations */}
                    <div className="space-y-6">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500 text-white">
                          <Utensils size={20} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800">Diet Recommendations</h3>
                      </div>

                      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                        <div className="mb-6">
                          <div className="flex items-center gap-2 text-sm font-bold text-emerald-600 mb-4">
                            <Sparkles size={18} />
                            Foods to Include
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {result.dietRecommendations.include.map((item, i) => (
                              <div key={i} className="rounded-full bg-emerald-50 px-4 py-1.5 text-xs font-medium text-emerald-700 ring-1 ring-emerald-200">
                                <span className="font-bold">{item.category}</span> ({item.items})
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="mb-8">
                          <div className="flex items-center gap-2 text-sm font-bold text-rose-600 mb-4">
                            <AlertCircle size={18} />
                            Foods to Avoid
                          </div>
                          <div className="flex flex-wrap gap-2 mb-4">
                            {result.dietRecommendations.avoid.map((item, i) => (
                              <div key={i} className="rounded-full bg-rose-50 px-4 py-1.5 text-xs font-medium text-rose-700 ring-1 ring-rose-200">
                                {item}
                              </div>
                            ))}
                          </div>
                          
                          {result.dietRecommendations.whyAvoid && (
                            <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-100">
                              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Why Avoid?</h4>
                              <p className="text-sm text-slate-600 leading-relaxed italic">
                                "{result.dietRecommendations.whyAvoid}"
                              </p>
                            </div>
                          )}
                        </div>

                        <div className="pt-6 border-t border-slate-100">
                          <h4 className="text-sm font-bold text-slate-800 mb-4">Dietary Tips</h4>
                          <ul className="space-y-3">
                            {result.dietRecommendations.tips.map((tip, i) => (
                              <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                                <Check size={16} className="mt-0.5 text-teal-500" />
                                {tip}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-16 rounded-3xl bg-slate-800 p-8 text-white">
                    <div className="flex flex-col sm:flex-row items-center gap-6">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-500">
                        <ShieldCheck size={32} />
                      </div>
                      <div className="text-center sm:text-left flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xl font-bold">Consult a Specialist</h4>
                          <div className="relative">
                            <button 
                              onClick={() => setShowTimePicker(showTimePicker === 'appointment' ? null : 'appointment')}
                              className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                                reminderSet?.includes('Appointment') ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                              }`}
                            >
                              <Bell size={14} />
                              {reminderSet?.includes('Appointment') ? 'Reminder Set!' : 'Set Reminder'}
                            </button>

                            {showTimePicker === 'appointment' && (
                              <div className="absolute right-0 bottom-full mb-2 z-30 w-48 rounded-2xl bg-white p-4 shadow-2xl ring-1 ring-slate-200">
                                <p className="text-xs font-bold text-slate-500 mb-3 text-left">Set Appointment Time</p>
                                <div className="flex items-center gap-2 mb-4">
                                  <Clock size={16} className="text-teal-500" />
                                  <input 
                                    type="time" 
                                    value={reminderTime}
                                    onChange={(e) => setReminderTime(e.target.value)}
                                    className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2 text-sm text-slate-800 outline-none focus:border-teal-500"
                                  />
                                </div>
                                <button 
                                  onClick={() => handleSetReminder('Appointment')}
                                  className="w-full rounded-xl bg-teal-500 py-2 text-xs font-bold text-white transition-all hover:bg-teal-600"
                                >
                                  Confirm
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                        <p className="mt-1 text-slate-400">This AI analysis is a preliminary guide. Always confirm with a professional dermatologist.</p>
                      </div>
                      <button 
                        onClick={() => {
                          onClose();
                          document.getElementById('find-doctor')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="mt-4 sm:mt-0 rounded-xl bg-white px-6 py-3 text-sm font-bold text-slate-900 transition-all hover:bg-slate-100 active:scale-95"
                      >
                        Find Doctors
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
