import React, { useState, useEffect, useRef } from 'react';
import { 
  FileSpreadsheet, 
  Share2, 
  Download, 
  Printer, 
  Bold, 
  Italic, 
  Underline, 
  AlignLeft, 
  AlignCenter, 
  AlignRight, 
  Plus, 
  Undo2, 
  Redo2, 
  Sigma, 
  Search, 
  Check, 
  Sparkles, 
  Maximize2,
  Minimize2,
  ChevronDown,
  Trash2,
  Percent,
  DollarSign
} from 'lucide-react';

interface CellData {
  value: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  align?: 'left' | 'center' | 'right';
  color?: string;
  bg?: string;
}

const INITIAL_ROWS = 24;
const COLUMNS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K'];

const DEFAULT_SHEET_DATA: Record<string, CellData> = {
  // Header row
  'A1': { value: 'Milestone ID', bold: true, align: 'center', bg: 'bg-emerald-100 dark:bg-emerald-950/60' },
  'B1': { value: 'Sprint Deliverable Description', bold: true, align: 'left', bg: 'bg-emerald-100 dark:bg-emerald-950/60' },
  'C1': { value: 'Lead Engineer', bold: true, align: 'left', bg: 'bg-emerald-100 dark:bg-emerald-950/60' },
  'D1': { value: 'Story Points', bold: true, align: 'right', bg: 'bg-emerald-100 dark:bg-emerald-950/60' },
  'E1': { value: 'Estimated Hours', bold: true, align: 'right', bg: 'bg-emerald-100 dark:bg-emerald-950/60' },
  'F1': { value: 'Hourly Rate (₹)', bold: true, align: 'right', bg: 'bg-emerald-100 dark:bg-emerald-950/60' },
  'G1': { value: 'Budget Total (₹)', bold: true, align: 'right', bg: 'bg-emerald-100 dark:bg-emerald-950/60' },
  'H1': { value: 'Sprint Status', bold: true, align: 'center', bg: 'bg-emerald-100 dark:bg-emerald-950/60' },

  // Row 2
  'A2': { value: 'MS-201', align: 'center' },
  'B2': { value: 'Telematics WebSocket Stream Ingestion Cluster', align: 'left' },
  'C2': { value: 'Rohan Sharma', align: 'left' },
  'D2': { value: '13', align: 'right' },
  'E2': { value: '65', align: 'right' },
  'F2': { value: '2500', align: 'right' },
  'G2': { value: '162500', align: 'right', bold: true },
  'H2': { value: 'Completed', align: 'center', color: 'text-emerald-600 dark:text-emerald-400' },

  // Row 3
  'A3': { value: 'MS-202', align: 'center' },
  'B3': { value: 'Driver PWA Offline Manifest & QR Scanner', align: 'left' },
  'C3': { value: 'Mohit Rawat', align: 'left' },
  'D3': { value: '21', align: 'right' },
  'E3': { value: '90', align: 'right' },
  'F3': { value: '2500', align: 'right' },
  'G3': { value: '225000', align: 'right', bold: true },
  'H3': { value: 'Completed', align: 'center', color: 'text-emerald-600 dark:text-emerald-400' },

  // Row 4
  'A4': { value: 'MS-203', align: 'center' },
  'B4': { value: 'Automated GST E-Way Bill Sandbox Connector', align: 'left' },
  'C4': { value: 'Priya Mehra', align: 'left' },
  'D4': { value: '8', align: 'right' },
  'E4': { value: '40', align: 'right' },
  'F4': { value: '2500', align: 'right' },
  'G4': { value: '100000', align: 'right', bold: true },
  'H4': { value: 'In Progress', align: 'center', color: 'text-blue-600 dark:text-blue-400' },

  // Row 5
  'A5': { value: 'MS-204', align: 'center' },
  'B5': { value: 'Multi-Depot Dispatcher Role-Based Access Control', align: 'left' },
  'C5': { value: 'Rohan Sharma', align: 'left' },
  'D5': { value: '13', align: 'right' },
  'E5': { value: '55', align: 'right' },
  'F5': { value: '2500', align: 'right' },
  'G5': { value: '137500', align: 'right', bold: true },
  'H5': { value: 'In Progress', align: 'center', color: 'text-blue-600 dark:text-blue-400' },

  // Row 6
  'A6': { value: 'MS-205', align: 'center' },
  'B6': { value: 'OWASP Security Penetration Testing & Fixes', align: 'left' },
  'C6': { value: 'SecOps Unit', align: 'left' },
  'D6': { value: '5', align: 'right' },
  'E6': { value: '30', align: 'right' },
  'F6': { value: '3000', align: 'right' },
  'G6': { value: '90000', align: 'right', bold: true },
  'H6': { value: 'Verified', align: 'center', color: 'text-emerald-600 dark:text-emerald-400' },

  // Row 7 (Summary)
  'B7': { value: 'TOTAL SPRINT ALLOCATION', bold: true, align: 'left' },
  'D7': { value: '=SUM(D2:D6)', bold: true, align: 'right' },
  'E7': { value: '=SUM(E2:E6)', bold: true, align: 'right' },
  'G7': { value: '=SUM(G2:G6)', bold: true, align: 'right', bg: 'bg-emerald-50 dark:bg-emerald-950/40' },
  'H7': { value: '92% On-Target', bold: true, align: 'center' }
};

export const TechSheetsApp: React.FC = () => {
  const [docTitle, setDocTitle] = useState('TechSakha Engineering Sprint Budget & Velocity (Q4)');
  const [cells, setCells] = useState<Record<string, CellData>>(DEFAULT_SHEET_DATA);
  const [selectedCell, setSelectedCell] = useState<string>('B2');
  const [formulaValue, setFormulaValue] = useState<string>('Telematics WebSocket Stream Ingestion Cluster');
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [activeSheetTab, setActiveSheetTab] = useState<string>('Sprint Velocity');
  const [copiedLink, setCopiedLink] = useState(false);
  const [history, setHistory] = useState<Record<string, CellData>[]>([DEFAULT_SHEET_DATA]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);

  // Sync formula bar with selected cell
  useEffect(() => {
    const current = cells[selectedCell]?.value || '';
    setFormulaValue(current);
  }, [selectedCell, cells]);

  const evaluateFormula = (val: string, currentCells: Record<string, CellData>): string => {
    if (!val.startsWith('=')) return val;
    const upper = val.toUpperCase().trim();

    // Support SUM(X1:X2)
    const sumMatch = upper.match(/=SUM\(([A-K])(\d+):([A-K])(\d+)\)/);
    if (sumMatch) {
      const colStart = sumMatch[1];
      const rowStart = parseInt(sumMatch[2], 10);
      const colEnd = sumMatch[3];
      const rowEnd = parseInt(sumMatch[4], 10);

      if (colStart === colEnd) {
        let sum = 0;
        for (let r = rowStart; r <= rowEnd; r++) {
          const cVal = parseFloat(currentCells[`${colStart}${r}`]?.value || '0');
          if (!isNaN(cVal)) sum += cVal;
        }
        return sum.toLocaleString('en-IN');
      }
    }

    // Support AVERAGE(X1:X2)
    const avgMatch = upper.match(/=AVERAGE\(([A-K])(\d+):([A-K])(\d+)\)/);
    if (avgMatch) {
      const colStart = avgMatch[1];
      const rowStart = parseInt(avgMatch[2], 10);
      const colEnd = avgMatch[3];
      const rowEnd = parseInt(avgMatch[4], 10);

      if (colStart === colEnd) {
        let sum = 0;
        let count = 0;
        for (let r = rowStart; r <= rowEnd; r++) {
          const cVal = parseFloat(currentCells[`${colStart}${r}`]?.value || '0');
          if (!isNaN(cVal)) {
            sum += cVal;
            count++;
          }
        }
        return count > 0 ? (sum / count).toFixed(1) : '0';
      }
    }

    return val;
  };

  const updateCellValue = (cellId: string, value: string) => {
    setCells(prev => {
      const updated = {
        ...prev,
        [cellId]: {
          ...prev[cellId],
          value
        }
      };
      // Save history
      const newHistory = history.slice(0, historyIndex + 1);
      newHistory.push(updated);
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
      return updated;
    });
  };

  const handleCellClick = (cellId: string) => {
    setSelectedCell(cellId);
    setIsEditing(false);
  };

  const handleCellDoubleClick = (cellId: string) => {
    setSelectedCell(cellId);
    setIsEditing(true);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const handleFormulaChange = (newVal: string) => {
    setFormulaValue(newVal);
    updateCellValue(selectedCell, newVal);
  };

  const handleToggleStyle = (style: 'bold' | 'italic' | 'underline') => {
    setCells(prev => {
      const current = prev[selectedCell] || { value: '' };
      return {
        ...prev,
        [selectedCell]: {
          ...current,
          [style]: !current[style]
        }
      };
    });
  };

  const handleSetAlign = (align: 'left' | 'center' | 'right') => {
    setCells(prev => {
      const current = prev[selectedCell] || { value: '' };
      return {
        ...prev,
        [selectedCell]: {
          ...current,
          align
        }
      };
    });
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setCells(history[historyIndex - 1]);
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setCells(history[historyIndex + 1]);
    }
  };

  const handleDownloadCsv = () => {
    let csv = '';
    for (let r = 1; r <= 8; r++) {
      const row = COLUMNS.map(c => {
        const raw = cells[`${c}${r}`]?.value || '';
        return `"${evaluateFormula(raw, cells).replace(/"/g, '""')}"`;
      }).join(',');
      csv += row + '\n';
    }

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${docTitle.toLowerCase().replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleInsertSum = () => {
    const col = selectedCell.charAt(0);
    const formula = `=SUM(${col}2:${col}6)`;
    setFormulaValue(formula);
    updateCellValue(selectedCell, formula);
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden text-slate-900 dark:text-slate-100 font-sans">
      {/* 1. Google Sheets App Header Bar */}
      <div className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/80 px-4 py-2 flex flex-col md:flex-row md:items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3">
          {/* Green Google Sheets style icon */}
          <div className="w-9 h-9 rounded-lg bg-emerald-600 flex items-center justify-center text-white shadow-xs shrink-0">
            <FileSpreadsheet className="w-5 h-5" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={docTitle}
                onChange={(e) => setDocTitle(e.target.value)}
                className="font-bold text-sm text-slate-900 dark:text-white bg-transparent hover:bg-white dark:hover:bg-slate-800 px-1.5 py-0.5 rounded border border-transparent hover:border-slate-300 dark:hover:border-slate-700 transition-colors truncate max-w-sm sm:max-w-md focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:border-emerald-500"
              />
              <span className="text-[10px] text-slate-400 font-mono hidden sm:inline">Saved to Cloud</span>
            </div>

            {/* Menu options: File, Edit, View, Insert, Format, Data, Tools */}
            <div className="hidden sm:flex items-center gap-4 text-xs text-slate-600 dark:text-slate-400 pt-0.5">
              <span className="hover:text-slate-900 dark:hover:text-white cursor-pointer">File</span>
              <span className="hover:text-slate-900 dark:hover:text-white cursor-pointer">Edit</span>
              <span className="hover:text-slate-900 dark:hover:text-white cursor-pointer">View</span>
              <span className="hover:text-slate-900 dark:hover:text-white cursor-pointer">Insert</span>
              <span className="hover:text-slate-900 dark:hover:text-white cursor-pointer">Format</span>
              <span className="hover:text-slate-900 dark:hover:text-white cursor-pointer">Data</span>
              <span className="hover:text-slate-900 dark:hover:text-white cursor-pointer">Tools</span>
              <span className="hover:text-slate-900 dark:hover:text-white cursor-pointer">Help</span>
            </div>
          </div>
        </div>

        {/* Share & Export controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleDownloadCsv}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg transition-colors border border-slate-200 dark:border-slate-700 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 rounded-lg transition-colors shadow-2xs cursor-pointer"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copiedLink ? 'Link Copied!' : 'Share Sheet'}</span>
          </button>
        </div>
      </div>

      {/* 2. Formatting Toolbar (Undo, Redo, Print, Bold, Italic, Align, Formulas) */}
      <div className="border-b border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-950/60 px-4 py-1.5 flex flex-wrap items-center gap-1 text-xs text-slate-700 dark:text-slate-300 shrink-0">
        <button
          onClick={handleUndo}
          disabled={historyIndex <= 0}
          title="Undo (Ctrl+Z)"
          className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
        >
          <Undo2 className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={handleRedo}
          disabled={historyIndex >= history.length - 1}
          title="Redo (Ctrl+Y)"
          className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
        >
          <Redo2 className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => window.print()}
          title="Print Spreadsheet"
          className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" />
        </button>

        <div className="h-4 w-px bg-slate-300 dark:bg-slate-700 mx-1" />

        {/* Currency & Percent formats */}
        <button
          onClick={() => {
            const current = cells[selectedCell]?.value || '';
            if (current && !isNaN(Number(current))) {
              updateCellValue(selectedCell, `₹ ${Number(current).toLocaleString('en-IN')}`);
            }
          }}
          title="Format as Currency (₹)"
          className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer font-bold text-xs"
        >
          ₹
        </button>
        <button
          onClick={() => {
            const current = cells[selectedCell]?.value || '';
            if (current && !isNaN(Number(current))) {
              updateCellValue(selectedCell, `${current}%`);
            }
          }}
          title="Format as Percent"
          className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
        >
          <Percent className="w-3.5 h-3.5" />
        </button>

        <div className="h-4 w-px bg-slate-300 dark:bg-slate-700 mx-1" />

        {/* Font styling */}
        <button
          onClick={() => handleToggleStyle('bold')}
          className={`p-1.5 rounded cursor-pointer ${cells[selectedCell]?.bold ? 'bg-slate-300 dark:bg-slate-700 text-emerald-600' : 'hover:bg-slate-200 dark:hover:bg-slate-800'}`}
          title="Bold (Ctrl+B)"
        >
          <Bold className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => handleToggleStyle('italic')}
          className={`p-1.5 rounded cursor-pointer ${cells[selectedCell]?.italic ? 'bg-slate-300 dark:bg-slate-700 text-emerald-600' : 'hover:bg-slate-200 dark:hover:bg-slate-800'}`}
          title="Italic (Ctrl+I)"
        >
          <Italic className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => handleToggleStyle('underline')}
          className={`p-1.5 rounded cursor-pointer ${cells[selectedCell]?.underline ? 'bg-slate-300 dark:bg-slate-700 text-emerald-600' : 'hover:bg-slate-200 dark:hover:bg-slate-800'}`}
          title="Underline (Ctrl+U)"
        >
          <Underline className="w-3.5 h-3.5" />
        </button>

        <div className="h-4 w-px bg-slate-300 dark:bg-slate-700 mx-1" />

        {/* Text Alignment */}
        <button
          onClick={() => handleSetAlign('left')}
          className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
          title="Align Left"
        >
          <AlignLeft className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => handleSetAlign('center')}
          className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
          title="Align Center"
        >
          <AlignCenter className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => handleSetAlign('right')}
          className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
          title="Align Right"
        >
          <AlignRight className="w-3.5 h-3.5" />
        </button>

        <div className="h-4 w-px bg-slate-300 dark:bg-slate-700 mx-1" />

        {/* Quick Functions */}
        <button
          onClick={handleInsertSum}
          className="inline-flex items-center gap-1 px-2 py-1 rounded bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 transition-colors border border-emerald-200 dark:border-emerald-800 text-[11px] font-semibold cursor-pointer"
          title="Insert SUM formula"
        >
          <Sigma className="w-3 h-3" />
          <span>SUM Formula</span>
        </button>
      </div>

      {/* 3. Google Sheets Formula Bar (fx) */}
      <div className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-1.5 flex items-center gap-3 shrink-0 text-xs">
        {/* Active cell label */}
        <div className="w-14 px-2 py-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-center font-mono font-bold text-slate-800 dark:text-slate-200">
          {selectedCell}
        </div>

        <div className="text-slate-400 font-serif italic font-bold">fx</div>

        {/* Formula Input */}
        <input
          ref={inputRef}
          type="text"
          value={formulaValue}
          onChange={(e) => handleFormulaChange(e.target.value)}
          placeholder="Enter text or formula (e.g. =SUM(D2:D6))"
          className="flex-1 bg-transparent px-2 py-1 focus:outline-none font-mono text-slate-900 dark:text-slate-100 text-xs border border-transparent focus:border-emerald-500 rounded"
        />
      </div>

      {/* 4. Interactive Spreadsheet Table Grid */}
      <div className="flex-1 overflow-auto bg-slate-50 dark:bg-slate-950/50">
        <table className="w-full border-collapse text-xs select-none">
          <thead>
            <tr className="bg-slate-100 dark:bg-slate-800 text-slate-500 font-bold sticky top-0 z-10 border-b border-slate-300 dark:border-slate-700">
              {/* Row number top-left intersection */}
              <th className="w-10 border-r border-slate-300 dark:border-slate-700 bg-slate-200/80 dark:bg-slate-800 text-center py-1"></th>
              {COLUMNS.map((col) => (
                <th
                  key={col}
                  className="py-1 px-3 border-r border-slate-300 dark:border-slate-700 text-center font-mono text-[11px] min-w-[120px] font-semibold text-slate-600 dark:text-slate-300"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: INITIAL_ROWS }).map((_, rIdx) => {
              const rowNum = rIdx + 1;
              return (
                <tr key={rowNum} className="border-b border-slate-200 dark:border-slate-800/80">
                  {/* Row index header */}
                  <td className="bg-slate-100 dark:bg-slate-800/90 text-slate-500 text-center font-mono text-[11px] font-semibold border-r border-slate-300 dark:border-slate-700 py-1.5 select-none sticky left-0 z-0">
                    {rowNum}
                  </td>

                  {/* Columns */}
                  {COLUMNS.map((col) => {
                    const cellId = `${col}${rowNum}`;
                    const cellData = cells[cellId];
                    const isSelected = selectedCell === cellId;
                    const displayValue = cellData?.value ? evaluateFormula(cellData.value, cells) : '';

                    return (
                      <td
                        key={cellId}
                        onClick={() => handleCellClick(cellId)}
                        onDoubleClick={() => handleCellDoubleClick(cellId)}
                        className={`py-1 px-2 border-r border-slate-200 dark:border-slate-800 text-xs transition-colors cursor-cell relative ${cellData?.bg || 'bg-white dark:bg-slate-900'} ${
                          isSelected
                            ? 'ring-2 ring-emerald-500 ring-inset bg-emerald-50/40 dark:bg-emerald-950/30 z-1'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                        } ${cellData?.bold ? 'font-bold' : ''} ${cellData?.italic ? 'italic' : ''} ${
                          cellData?.underline ? 'underline' : ''
                        } ${cellData?.color || 'text-slate-900 dark:text-slate-100'} ${
                          cellData?.align === 'center'
                            ? 'text-center'
                            : cellData?.align === 'right'
                            ? 'text-right'
                            : 'text-left'
                        }`}
                      >
                        {isEditing && isSelected ? (
                          <input
                            type="text"
                            autoFocus
                            value={formulaValue}
                            onChange={(e) => handleFormulaChange(e.target.value)}
                            onBlur={() => setIsEditing(false)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') setIsEditing(false);
                            }}
                            className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-1 py-0.5 outline-none font-mono text-xs shadow-sm"
                          />
                        ) : (
                          <div className="truncate min-h-[1.25rem]">{displayValue}</div>
                        )}

                        {/* Bottom-right corner drag handle simulation for selected cell */}
                        {isSelected && (
                          <div className="w-1.5 h-1.5 bg-emerald-600 absolute bottom-0 right-0 cursor-crosshair" />
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* 5. Google Sheets Bottom Tab Bar */}
      <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-100/90 dark:bg-slate-950/90 px-4 py-2 flex items-center justify-between gap-4 shrink-0 text-xs">
        <div className="flex items-center gap-1">
          <button
            onClick={() => setActiveSheetTab('Sprint Velocity')}
            className={`px-3 py-1 font-semibold rounded-t-md border-t-2 border-l border-r border-slate-200 dark:border-slate-700 transition-colors cursor-pointer ${
              activeSheetTab === 'Sprint Velocity'
                ? 'bg-white dark:bg-slate-900 border-t-emerald-600 text-emerald-700 dark:text-emerald-400'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Sprint Velocity
          </button>
          <button
            onClick={() => setActiveSheetTab('Resource Allocations')}
            className={`px-3 py-1 font-semibold rounded-t-md border-t-2 border-l border-r border-slate-200 dark:border-slate-700 transition-colors cursor-pointer ${
              activeSheetTab === 'Resource Allocations'
                ? 'bg-white dark:bg-slate-900 border-t-emerald-600 text-emerald-700 dark:text-emerald-400'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Resource Allocations
          </button>
          <button
            onClick={() => alert('New Sheet Tab added to workbook')}
            className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white rounded hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            title="Add New Sheet"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <div className="text-[11px] text-slate-500 font-mono hidden sm:flex items-center gap-3">
          <span>Active Cell: <strong className="text-emerald-600">{selectedCell}</strong></span>
          <span>Formulas Active (SUM, AVERAGE)</span>
        </div>
      </div>
    </div>
  );
};
