export function setBrochureLink(link, path) {
  if (link.dataset.objectUrl) URL.revokeObjectURL(link.dataset.objectUrl);
  delete link.dataset.objectUrl;

  if (!path) {
    link.removeAttribute("href");
    return;
  }

  if (path.startsWith("data:application/pdf;base64,")) {
    const bytes = Uint8Array.from(atob(path.slice(path.indexOf(",") + 1)), (char) => char.charCodeAt(0));
    const objectUrl = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
    link.dataset.objectUrl = objectUrl;
    link.href = objectUrl;
    return;
  }

  link.href = path;
}
