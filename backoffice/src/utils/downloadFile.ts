interface DownloadFileOptions {
  ext: string,
  filename: string
}

export function downloadFile(data: File, { ext, filename }: DownloadFileOptions) {
  const href = URL.createObjectURL(data);
  const link = document.createElement('a');

  link.href = href;
  link.setAttribute('download', `${filename}.${ext}`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(href);
}
