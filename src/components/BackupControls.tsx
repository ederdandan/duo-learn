import { useRef, useState } from 'react';
import { useStore } from '../store/AppStore';
import { downloadBackup, mergeStatesWithReport, parseState } from '../store/storage';

export function ExportButton({ className }: { className?: string }) {
  const { state } = useStore();
  return (
    <button onClick={() => downloadBackup(state)} className={className}>
      Exportar backup
    </button>
  );
}

/** Importa um backup JSON, junta sem descartar progresso novo e mostra o que entrou. */
export function ImportButton({ className }: { className?: string }) {
  const { state, setState } = useStore();
  const input = useRef<HTMLInputElement>(null);
  const [report, setReport] = useState<string[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const incoming = parseState(JSON.parse(await file.text()));
      const { state: merged, lines } = mergeStatesWithReport(state, incoming);
      setState(() => merged);
      setReport(lines);
      setError(null);
    } catch (err) {
      setError((err as Error).message || 'Não foi possível ler o arquivo.');
      setReport(null);
    }
  }

  return (
    <>
      <button onClick={() => input.current?.click()} className={className}>
        Importar backup
      </button>
      <input ref={input} type="file" accept="application/json,.json" onChange={onFile} hidden aria-label="Arquivo de backup" />
      {report && (
        <div className="mt-3 w-full rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-4 text-left text-emerald-800" role="status">
          <p className="mb-1 font-extrabold">Backup importado ✔</p>
          <ul className="list-inside list-disc text-sm">
            {report.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
          <button onClick={() => setReport(null)} className="mt-2 min-h-11 font-bold underline">
            Fechar
          </button>
        </div>
      )}
      {error && (
        <p className="mt-3 w-full rounded-2xl border-2 border-rose-300 bg-rose-50 p-4 text-left font-bold text-rose-700" role="alert">
          {error}
        </p>
      )}
    </>
  );
}
