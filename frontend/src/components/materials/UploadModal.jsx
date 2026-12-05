import { useState } from 'react';
import { X, UploadCloud, FileText, Loader2 } from 'lucide-react';
import { uploadMaterialApi } from '../../api/materialApi';

export default function UploadModal({ isOpen, onClose, onUploaded }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a PDF, TXT, or MD file first.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const material = await uploadMaterialApi(file);
      onUploaded(material);
      setFile(null);
      onClose();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to upload and parse file.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-slate-200 w-full max-w-md p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900">
            Upload Study Material
          </h2>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 hover:border-indigo-500 rounded-xl p-6 text-center cursor-pointer transition-colors bg-slate-50">
            <UploadCloud className="w-8 h-8 text-indigo-600 mb-2" />
            <span className="text-sm font-medium text-slate-700">
              {file ? file.name : 'Choose a PDF, TXT, or MD file'}
            </span>
            <span className="text-xs text-slate-400 mt-1">
              Up to 10 MB • Text will be extracted for AI tutoring
            </span>
            <input
              type="file"
              accept=".pdf,.txt,.md,application/pdf,text/plain,text/markdown"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="hidden"
            />
          </label>

          {file && (
            <div className="flex items-center gap-2 text-xs text-slate-600 bg-indigo-50/60 px-3 py-2 rounded-lg">
              <FileText className="w-4 h-4 text-indigo-600 shrink-0" />
              <span className="truncate">{file.name}</span>
              <span className="ml-auto text-slate-400">
                {(file.size / 1024).toFixed(1)} KB
              </span>
            </div>
          )}

          {error && (
            <p className="text-xs text-rose-600 bg-rose-50 px-3 py-2 rounded-lg break-all max-h-40 overflow-y-auto">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 text-xs font-medium bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white rounded-lg cursor-pointer"
            >
              {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {loading ? 'Extracting...' : 'Upload & Study'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}