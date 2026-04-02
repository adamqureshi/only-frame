const form = document.getElementById('lead-form');
const framePhotosInput = document.getElementById('frame_photos');
const proofInput = document.getElementById('proof_of_purchase');
const frameMeta = document.getElementById('frame-photos-meta');
const proofMeta = document.getElementById('proof-meta');
const errorBox = document.getElementById('form-error');
const nextUrlInput = document.getElementById('next-url');
const emailInput = document.getElementById('email');
const replyToHidden = document.getElementById('replyto-hidden');

function setNextUrl() {
  if (!nextUrlInput) return;

  const { origin, pathname } = window.location;
  const cleanPath = pathname.endsWith('index.html')
    ? pathname.replace(/index\.html$/, '')
    : pathname.endsWith('/') ? pathname : `${pathname}/`;

  nextUrlInput.value = `${origin}${cleanPath}thank-you.html`;
}

function formatBytes(bytes) {
  if (!bytes) return '0 MB';
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

function totalUploadSize() {
  const frameFiles = Array.from(framePhotosInput?.files || []);
  const proofFiles = Array.from(proofInput?.files || []);
  return [...frameFiles, ...proofFiles].reduce((sum, file) => sum + file.size, 0);
}

function updateUploadMeta() {
  const frameCount = framePhotosInput?.files?.length || 0;
  const proofCount = proofInput?.files?.length || 0;
  const size = totalUploadSize();

  frameMeta.textContent = frameCount
    ? `${frameCount} file${frameCount > 1 ? 's' : ''} selected`
    : 'JPG / PNG / HEIC — add multiple files';

  proofMeta.textContent = proofCount
    ? `${proofCount} file selected`
    : 'Image or PDF';

  if (size > 0) {
    errorBox.textContent = size > 10 * 1024 * 1024
      ? 'Uploads are too large for this version. Keep the total under 10MB.'
      : `Current upload size: ${formatBytes(size)} / 10.0 MB`;
  } else {
    errorBox.textContent = '';
  }
}

setNextUrl();
updateUploadMeta();

framePhotosInput?.addEventListener('change', updateUploadMeta);
proofInput?.addEventListener('change', updateUploadMeta);

form?.addEventListener('submit', (event) => {
  const size = totalUploadSize();
  const maxBytes = 10 * 1024 * 1024;

  if (size > maxBytes) {
    event.preventDefault();
    errorBox.textContent = 'Uploads are too large for this version. Keep the total under 10MB.';
    errorBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
});


function syncReplyTo() {
  if (replyToHidden && emailInput) {
    replyToHidden.value = emailInput.value.trim();
  }
}

emailInput?.addEventListener('input', syncReplyTo);
syncReplyTo();
