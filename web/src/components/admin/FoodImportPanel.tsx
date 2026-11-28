import { useRef, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/Button';
import { DashboardPanel } from '@/components/ui/DashboardPanel';
import { DataTable, type DataTableColumn } from '@/components/ui/DataTable';
import { StatusPill } from '@/components/ui/StatusPill';
import { useToast } from '@/context/ToastContext';
import { getApiErrorMessage } from '@/lib/apiErrors';
import { formatKigaliDateTime } from '@/lib/format';
import {
  confirmFoodImport,
  fetchFoodImportLog,
  previewFoodImport,
  uploadFoodPhotos,
  type ImportLogEntry,
  type ImportPreview,
  type ImportPreviewRow,
  type PhotoUploadResult,
} from '@/api/foodImportApi';

// TODO-rw: Kinyarwanda strings (English for now).
const T = {
  title: 'Import food database',
  hint: 'Upload MiraFood_Import_Ready.xlsx. You will see what is new, what will change and any errors. Nothing is saved until you press Confirm.',
  choose: 'Choose workbook (.xlsx)',
  confirm: 'Confirm import',
  cancel: 'Cancel',
  photos: 'Upload photos',
  photosHint: 'Many images, or a zip of the Serving_reference_cards folder. Files are matched to image_file and resized to max 1200 px WebP.',
  log: 'Import log',
};

const STATUS_LABEL: Record<ImportPreviewRow['status'], string> = {
  new: 'New',
  update: 'Will update',
  unchanged: 'Unchanged',
  error: 'Error',
};
const STATUS_TONE: Record<ImportPreviewRow['status'], 'good' | 'warn' | 'muted' | 'bad'> = {
  new: 'good',
  update: 'warn',
  unchanged: 'muted',
  error: 'bad',
};

export function FoodImportPanel() {
  const toast = useToast();
  const qc = useQueryClient();
  const fileRef = useRef<HTMLInputElement>(null);
  const photoRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState<ImportPreview | null>(null);
  const [filter, setFilter] = useState<ImportPreviewRow['status'] | 'all'>('all');
  const [photoResult, setPhotoResult] = useState<PhotoUploadResult | null>(null);

  const log = useQuery({ queryKey: ['admin', 'food-import-log'], queryFn: fetchFoodImportLog });

  async function onFile(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    try {
      setPreview(await previewFoodImport(file));
      setFilter('all');
    } catch (err) {
      toast.error(getApiErrorMessage(err, 'Could not read that file'));
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  }

  async function onConfirm() {
    if (!preview) return;
    setBusy(true);
    try {
      const r = await confirmFoodImport({ token: preview.token, file_name: preview.file_name });
      toast.success(`Imported: ${r.new} new, ${r.updated} updated, ${r.skipped_with_errors} skipped.`);
      setPreview(null);
      void qc.invalidateQueries({ queryKey: ['admin', 'food-import-log'] });
    } catch (err) {
      toast.error(getApiErrorMessage(err, 'Import failed'));
    } finally {
      setBusy(false);
    }
  }

  async function onPhotos(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    try {
      setPhotoResult(await uploadFoodPhotos([...files]));
      void qc.invalidateQueries({ queryKey: ['admin', 'food-import-log'] });
    } catch (err) {
      toast.error(getApiErrorMessage(err, 'Photo upload failed'));
    } finally {
      setBusy(false);
      if (photoRef.current) photoRef.current.value = '';
    }
  }

  const rows = (preview?.rows ?? []).filter((r) => filter === 'all' || r.status === filter);
  const columns: DataTableColumn<ImportPreviewRow>[] = [
    { key: 'id', header: 'Food ID', cell: (r) => <span className="font-mono text-xs">{r.food_id}</span> },
    { key: 'name', header: 'Name', cell: (r) => r.name_en || '—' },
    { key: 'status', header: 'Result', cell: (r) => <StatusPill tone={STATUS_TONE[r.status]}>{STATUS_LABEL[r.status]}</StatusPill> },
    {
      key: 'detail',
      header: 'Details',
      cell: (r) => (r.errors.length ? r.errors.join(' ') : r.changed.length ? r.changed.join(', ') : '—'),
    },
  ];
  const logColumns: DataTableColumn<ImportLogEntry>[] = [
    { key: 'when', header: 'When', cell: (e) => formatKigaliDateTime(e.created_at) },
    { key: 'who', header: 'Who', cell: (e) => e.user_name ?? '—' },
    { key: 'file', header: 'File', cell: (e) => e.file_name ?? '—' },
    {
      key: 'counts',
      header: 'Counts',
      cell: (e) =>
        e.kind === 'photos'
          ? `${e.photos_attached} photos attached, ${e.photos_unmatched} unmatched`
          : `${e.foods_new} new, ${e.foods_updated} updated, ${e.foods_unchanged} unchanged, ${e.foods_skipped} skipped`,
    },
  ];

  return (
    <DashboardPanel title={T.title} bodyClassName="space-y-4 px-4 py-4 sm:px-5">
      <p className="text-sm text-ash-grey-600">{T.hint}</p>
      <div className="flex flex-wrap gap-2">
        <input ref={fileRef} type="file" accept=".xlsx" className="hidden" onChange={(e) => void onFile(e.target.files?.[0])} />
        <Button variant="primary" size="sm" disabled={busy} onClick={() => fileRef.current?.click()}>
          {T.choose}
        </Button>
        <input ref={photoRef} type="file" accept="image/*,.zip" multiple className="hidden" onChange={(e) => void onPhotos(e.target.files)} />
        <Button variant="outline" size="sm" disabled={busy} onClick={() => photoRef.current?.click()}>
          {T.photos}
        </Button>
      </div>
      <p className="text-xs text-ash-grey-500">{T.photosHint}</p>

      {preview ? (
        <div className="space-y-3 rounded-xl border border-ash-grey-200 p-3">
          <p className="text-sm font-semibold text-ash-grey-900">
            {preview.file_name}: {preview.summary.total} foods ({preview.summary.visible} visible), {preview.summary.serving_units} serving units
          </p>
          <div className="flex flex-wrap gap-2 text-sm">
            {(['all', 'new', 'update', 'unchanged', 'error'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setFilter(s)}
                className={`rounded-full border px-3 py-1 ${filter === s ? 'border-[#0B2C4D] bg-[#0B2C4D] text-white' : 'border-ash-grey-300 text-ash-grey-700'}`}>
                {s === 'all' ? `All ${preview.summary.total}` : `${STATUS_LABEL[s]} ${preview.summary[s === 'error' ? 'errors' : s]}`}
              </button>
            ))}
          </div>
          {preview.general_errors.map((e) => (
            <p key={e} className="text-sm text-red-700">{e}</p>
          ))}
          <DataTable columns={columns} rows={rows.slice(0, 300)} rowKey={(r) => r.food_id} emptyTitle="No rows" />
          {rows.length > 300 ? <p className="text-xs text-ash-grey-500">Showing the first 300 of {rows.length}.</p> : null}
          <div className="flex gap-2">
            <button
              type="button"
              disabled={busy || preview.summary.new + preview.summary.update === 0}
              onClick={() => void onConfirm()}
              className="rounded-lg bg-[#F47C20] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">
              {T.confirm}
            </button>
            <Button variant="outline" size="sm" disabled={busy} onClick={() => setPreview(null)}>
              {T.cancel}
            </Button>
          </div>
          {preview.summary.errors > 0 ? (
            <p className="text-xs text-ash-grey-500">Rows with errors are skipped; everything else is imported.</p>
          ) : null}
        </div>
      ) : null}

      {photoResult ? (
        <div className="rounded-xl border border-ash-grey-200 p-3 text-sm">
          <p className="font-semibold">
            {photoResult.received} images received: {photoResult.attached.length} matched, {photoResult.unmatched.length} unmatched.
          </p>
          {photoResult.unmatched.length ? (
            <ul className="mt-2 max-h-40 list-disc overflow-y-auto pl-5 text-ash-grey-700">
              {photoResult.unmatched.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      <div>
        <h3 className="mb-2 text-sm font-semibold text-ash-grey-900">{T.log}</h3>
        <DataTable columns={logColumns} rows={log.data ?? []} rowKey={(e) => String(e.id)} emptyTitle="No imports yet" />
      </div>
    </DashboardPanel>
  );
}
