/**
 * src/lib/file-utils.ts
 * Small helpers to operate on file metadata and names.
 */

export const getFileExtension = (filename: string) => {
  const idx = filename.lastIndexOf('.');
  return idx === -1 ? '' : filename.slice(idx + 1).toLowerCase();
};

export const getMimeType = (filename: string) => {
  const ext = getFileExtension(filename);
  const map: Record<string, string> = {
    pdf: 'application/pdf',
    doc: 'application/msword',
    docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    png: 'image/png',
    txt: 'text/plain',
  };
  return map[ext] ?? 'application/octet-stream';
};

export const humanFileSize = (bytes: number) => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const isAllowedFileType = (filename: string) => {
  const ext = getFileExtension(filename);
  const allowed = ['pdf', 'png', 'jpg', 'jpeg', 'doc', 'docx', 'txt'];
  return allowed.includes(ext);
};

export const safeFileName = (original: string) => {
  // Replace spaces and unsafe chars with underscore, but keep extension
  return original.replace(/[^a-zA-Z0-9.\-_]/g, '_');
};
