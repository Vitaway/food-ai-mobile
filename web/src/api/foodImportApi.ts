import { apiRequest } from '@/lib/apiClient';

export type ImportPreviewStatus = 'new' | 'update' | 'unchanged' | 'error';

export type ImportPreviewRow = {
  food_id: string;
  name_en: string;
  status: ImportPreviewStatus;
  changed: string[];
  errors: string[];
};

export type ImportPreview = {
  token: string;
  file_name: string;
  trace_rows: number;
  summary: {
    total: number;
    new: number;
    update: number;
    unchanged: number;
    errors: number;
    visible: number;
    serving_units: number;
  };
  general_errors: string[];
  warnings: string[];
  rows: ImportPreviewRow[];
};

export type ImportResult = {
  version: string;
  created: number;
  updated: number;
  units: number;
  trace: number;
  new: number;
  unchanged: number;
  skipped_with_errors: number;
};

export type ImportLogEntry = {
  id: number;
  kind: 'workbook' | 'photos';
  user_name: string | null;
  file_name: string | null;
  version: string | null;
  foods_new: number;
  foods_updated: number;
  foods_unchanged: number;
  foods_skipped: number;
  units: number;
  trace: number;
  photos_attached: number;
  photos_unmatched: number;
  created_at: string;
};

export type PhotoUploadResult = {
  received: number;
  attached: Array<{ file: string; food_ids: string[] }>;
  unmatched: string[];
  failed_to_read: string[];
};

export function previewFoodImport(file: File) {
  const form = new FormData();
  form.append('file', file);
  return apiRequest<ImportPreview>('/admin/food-db/import/preview', { method: 'POST', body: form });
}

export function confirmFoodImport(input: { token: string; version?: string; file_name?: string }) {
  return apiRequest<ImportResult>('/admin/food-db/import/confirm', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function fetchFoodImportLog() {
  const data = await apiRequest<{ results: ImportLogEntry[] }>('/admin/food-db/imports');
  return data.results;
}

export function uploadFoodPhotos(files: File[]) {
  const form = new FormData();
  for (const f of files) form.append('files', f);
  return apiRequest<PhotoUploadResult>('/admin/food-db/photos', { method: 'POST', body: form });
}
