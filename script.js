/* ── State ── */
let currentTab = 'url';
let selectedSocialBase = 'https://instagram.com/';
let currentQRValue = '';
let qrInstance = null;
let fileDataUrl = null;

/* ── DOM helper ── */
const $ = id => document.getElementById(id);

const els = {
    urlInput:        $('urlInput'),
    pasteBtn:        $('pasteBtn'),
    fileDropZone:    $('fileDropZone'),
    fileBrowseBtn:   $('fileBrowseBtn'),
    fileInput:       $('fileInput'),
    fileInfo:        $('fileInfo'),
    fileInfoName:    $('fileInfoName'),
    fileInfoSize:    $('fileInfoSize'),
    fileRemoveBtn:   $('fileRemoveBtn'),
    socialHandle:    $('socialHandle'),
    socialPreview:   $('socialPreview'),
    textInput:       $('textInput'),
    charCount:       $('charCount'),
    qrColor:         $('qrColor'),
    qrColorHex:      $('qrColorHex'),
    bgColor:         $('bgColor'),
    bgColorHex:      $('bgColorHex'),
    qrSize:          $('qrSize'),
    qrError:         $('qrError'),
    generateBtn:     $('generateBtn'),
    previewEmpty:    $('previewEmpty'),
    previewResult:   $('previewResult'),
    qrOutput:        $('qrOutput'),
    scanLine:        $('scanLine'),
    qrValueText:     $('qrValueText'),
    dlPng:           $('dlPng'),
    dlSvg:           $('dlSvg'),
    copyBtn:         $('copyBtn'),
    shareNative:     $('shareNative'),
    newQrBtn:        $('newQrBtn'),
    toast:           $('toast'),
    toastMsg:        $('toastMsg')
};

/* ══════════════════════════════
   INIT
══════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
    initTabs();
    initURL();
    initFile();
    initSocial();
    initText();
    initColors();
    initGenerate();
    initDownloads();

    // Enter to generate (except in textarea)
    document.addEventListener('keydown', e => {
        if (e.key === 'Enter' && !e.shiftKey && currentTab !== 'text'
            && document.activeElement !== els.textInput) {
            e.preventDefault();
            generateQR();
        }
    });
});

/* ══════════════════════════════
   TABS
══════════════════════════════ */
function initTabs() {
    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', () => switchTab(tab.dataset.tab));
    });
}

function switchTab(name) {
    currentTab = name;
    document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === name));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    const panel = $(`tab-${name}`);
    if (panel) panel.classList.add('active');
}

/* ══════════════════════════════
   URL TAB
══════════════════════════════ */
function initURL() {
    els.pasteBtn.addEventListener('click', async () => {
        try {
            const text = await navigator.clipboard.readText();
            els.urlInput.value = text;
            els.urlInput.focus();
            showToast('Pasted from clipboard');
        } catch {
            showToast('Allow clipboard permission in browser', 'error');
        }
    });

    document.querySelectorAll('.quick-chip').forEach(btn => {
        btn.addEventListener('click', () => {
            els.urlInput.value = btn.dataset.url;
            els.urlInput.focus();
        });
    });
}

/* ══════════════════════════════
   FILE TAB
══════════════════════════════ */
function initFile() {
    els.fileBrowseBtn.addEventListener('click', () => els.fileInput.click());

    els.fileDropZone.addEventListener('click', e => {
        if (!e.target.closest('#fileBrowseBtn')) els.fileInput.click();
    });

    els.fileInput.addEventListener('change', e => {
        if (e.target.files[0]) processFile(e.target.files[0]);
    });

    ['dragover', 'dragenter'].forEach(ev => {
        els.fileDropZone.addEventListener(ev, e => {
            e.preventDefault();
            els.fileDropZone.classList.add('dragover');
        });
    });
    ['dragleave', 'drop'].forEach(ev => {
        els.fileDropZone.addEventListener(ev, e => {
            e.preventDefault();
            els.fileDropZone.classList.remove('dragover');
            if (ev === 'drop' && e.dataTransfer.files[0]) processFile(e.dataTransfer.files[0]);
        });
    });

    els.fileRemoveBtn.addEventListener('click', clearFile);
}

function processFile(file) {
    if (file.size > 25 * 1024 * 1024) {
        showToast('File exceeds 25 MB limit', 'error');
        return;
    }
    const reader = new FileReader();
    reader.onload = e => {
        fileDataUrl = e.target.result;
        els.fileDropZone.style.display = 'none';
        els.fileInfo.style.display = 'flex';
        els.fileInfoName.textContent = file.name;
        els.fileInfoSize.textContent = fmtBytes(file.size);
        showToast('File loaded');
    };
    reader.readAsDataURL(file);
}

function clearFile() {
    fileDataUrl = null;
    els.fileInput.value = '';
    els.fileDropZone.style.display = 'block';
    els.fileInfo.style.display = 'none';
}

function fmtBytes(b) {
    if (b < 1024) return b + ' B';
    if (b < 1048576) return (b / 1024).toFixed(1) + ' KB';
    return (b / 1048576).toFixed(1) + ' MB';
}

/* ══════════════════════════════
   SOCIAL TAB
══════════════════════════════ */
function initSocial() {
    document.querySelectorAll('.platform-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.platform-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedSocialBase = btn.dataset.base;
            updateSocialPreview();
        });
    });

    els.socialHandle.addEventListener('input', updateSocialPreview);
}

function updateSocialPreview() {
    const handle = els.socialHandle.value.trim().replace(/^@/, '');
    els.socialPreview.textContent = handle
        ? selectedSocialBase + handle
        : 'URL preview will appear here';
}

/* ══════════════════════════════
   TEXT TAB
══════════════════════════════ */
function initText() {
    els.textInput.addEventListener('input', () => {
        const len = els.textInput.value.length;
        els.charCount.textContent = len;
        els.charCount.parentElement.classList.toggle('warn', len > 400);
    });
}

/* ══════════════════════════════
   COLOUR PICKERS
══════════════════════════════ */
function initColors() {
    els.qrColor.addEventListener('input', () => {
        els.qrColorHex.textContent = els.qrColor.value.toUpperCase();
    });
    els.bgColor.addEventListener('input', () => {
        els.bgColorHex.textContent = els.bgColor.value.toUpperCase();
    });
}

/* ══════════════════════════════
   GET VALUE
══════════════════════════════ */
function getQRValue() {
    switch (currentTab) {
        case 'url': {
            let v = els.urlInput.value.trim();
            if (!v) return { error: 'Please enter a URL' };
            if (!/^https?:\/\//i.test(v)) v = 'https://' + v;
            return { value: v };
        }
        case 'file': {
            if (!fileDataUrl) return { error: 'Please select a file' };
            if (fileDataUrl.length > 2953)
                return { error: 'File too large to encode. Upload to Drive/Dropbox and paste the link in URL tab.' };
            return { value: fileDataUrl };
        }
        case 'social': {
            const handle = els.socialHandle.value.trim().replace(/^@/, '');
            if (!handle) return { error: 'Please enter your username' };
            return { value: selectedSocialBase + handle };
        }
        case 'text': {
            const text = els.textInput.value.trim();
            if (!text) return { error: 'Please enter some text' };
            if (text.length > 500) return { error: 'Text exceeds 500 character limit' };
            return { value: text };
        }
    }
}

/* ══════════════════════════════
   GENERATE
══════════════════════════════ */
function initGenerate() {
    els.generateBtn.addEventListener('click', generateQR);
}

function generateQR() {
    const result = getQRValue();
    if (result.error) {
        showToast(result.error, 'error');
        els.generateBtn.style.animation = 'shake 0.4s ease';
        setTimeout(() => els.generateBtn.style.animation = '', 400);
        return;
    }

    currentQRValue = result.value;

    // Loading state
    els.generateBtn.classList.add('loading');
    els.generateBtn.querySelector('span') && (els.generateBtn.childNodes[els.generateBtn.childNodes.length - 1].textContent = ' Generating…');

    setTimeout(() => {
        // Render QR
        els.qrOutput.innerHTML = '';
        qrInstance = null;

        const size = parseInt(els.qrSize.value);

        try {
            qrInstance = new QRCode(els.qrOutput, {
                text: currentQRValue,
                width: size,
                height: size,
                colorDark: els.qrColor.value,
                colorLight: els.bgColor.value,
                correctLevel: QRCode.CorrectLevel[els.qrError.value]
            });
        } catch {
            els.generateBtn.classList.remove('loading');
            resetGenBtnText();
            showToast('Could not generate QR — content may be too long', 'error');
            return;
        }

        els.generateBtn.classList.remove('loading');
        resetGenBtnText();

        // Show encoded value (truncated)
        const display = currentQRValue.length > 70
            ? currentQRValue.slice(0, 67) + '…'
            : currentQRValue;
        els.qrValueText.textContent = display;

        // Switch preview states
        els.previewEmpty.style.display = 'none';
        els.previewResult.style.display = 'flex';
        els.scanLine.classList.add('active');

        // Scroll to result on mobile
        if (window.innerWidth < 900) {
            $('previewPanel').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        showToast('QR code generated');
    }, 280);
}

function resetGenBtnText() {
    // Restore button text node
    const lastNode = els.generateBtn.lastChild;
    if (lastNode && lastNode.nodeType === 3) lastNode.textContent = 'Generate QR Code';
}

/* ══════════════════════════════
   DOWNLOADS
══════════════════════════════ */
function initDownloads() {
    els.dlPng.addEventListener('click', downloadPNG);
    els.dlSvg.addEventListener('click', downloadSVG);

    els.copyBtn.addEventListener('click', () => {
        if (!currentQRValue) return;
        const copyFn = navigator.clipboard
            ? navigator.clipboard.writeText(currentQRValue)
            : Promise.reject();

        copyFn
            .then(() => showToast('Link copied to clipboard'))
            .catch(() => {
                const ta = Object.assign(document.createElement('textarea'), { value: currentQRValue });
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                ta.remove();
                showToast('Link copied to clipboard');
            });
    });

    els.shareNative.addEventListener('click', async () => {
        if (!currentQRValue) return;
        const canvas = els.qrOutput.querySelector('canvas');
        try {
            if (canvas && navigator.canShare) {
                canvas.toBlob(async blob => {
                    const file = new File([blob], 'qrcode.png', { type: 'image/png' });
                    if (navigator.canShare({ files: [file] })) {
                        await navigator.share({ title: 'QR Code', files: [file] });
                    } else {
                        await navigator.share({ title: 'QR Code', url: currentQRValue });
                    }
                });
            } else if (navigator.share) {
                await navigator.share({ title: 'QR Code', url: currentQRValue });
            } else {
                showToast('Sharing not supported on this browser', 'error');
            }
        } catch (e) {
            if (e.name !== 'AbortError') showToast('Share cancelled', 'error');
        }
    });

    els.newQrBtn.addEventListener('click', () => {
        els.previewResult.style.display = 'none';
        els.previewEmpty.style.display = 'flex';
        els.scanLine.classList.remove('active');
        els.qrOutput.innerHTML = '';
        qrInstance = null;
        currentQRValue = '';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

function downloadPNG() {
    if (!qrInstance) return;
    const canvas = els.qrOutput.querySelector('canvas');
    if (canvas) {
        triggerDownload(canvas.toDataURL('image/png'), 'qrcraft-code.png');
        showToast('PNG saved to Downloads');
        return;
    }
    const img = els.qrOutput.querySelector('img');
    if (img) {
        const size = parseInt(els.qrSize.value);
        const cv = Object.assign(document.createElement('canvas'), { width: size, height: size });
        cv.getContext('2d').drawImage(img, 0, 0, size, size);
        triggerDownload(cv.toDataURL('image/png'), 'qrcraft-code.png');
        showToast('PNG saved to Downloads');
    }
}

function downloadSVG() {
    if (!currentQRValue) return;
    const canvas = els.qrOutput.querySelector('canvas');
    if (!canvas) { showToast('Generate a QR code first', 'error'); return; }

    const size = parseInt(els.qrSize.value);
    const dark = els.qrColor.value;
    const light = els.bgColor.value;
    const ctx = canvas.getContext('2d');
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const cw = canvas.width;
    const scale = size / cw;

    let rects = `<rect width="${size}" height="${size}" fill="${light}"/>`;
    for (let y = 0; y < cw; y++) {
        for (let x = 0; x < cw; x++) {
            const i = (y * cw + x) * 4;
            if (data[i] < 128) {
                rects += `<rect x="${+(x * scale).toFixed(2)}" y="${+(y * scale).toFixed(2)}" width="${+scale.toFixed(2)}" height="${+scale.toFixed(2)}" fill="${dark}"/>`;
            }
        }
    }

    const svg = `<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">${rects}</svg>`;
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    triggerDownload(url, 'qrcraft-code.svg');
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('SVG saved to Downloads');
}

function triggerDownload(href, filename) {
    const a = Object.assign(document.createElement('a'), { href, download: filename });
    document.body.appendChild(a);
    a.click();
    a.remove();
}

/* ══════════════════════════════
   TOAST
══════════════════════════════ */
let toastTimer;
function showToast(msg, type = 'success') {
    clearTimeout(toastTimer);
    els.toastMsg.textContent = msg;
    els.toast.className = `toast${type === 'error' ? ' error' : ''} show`;

    // Update icon for error
    const icon = els.toast.querySelector('.toast-icon');
    if (type === 'error') {
        icon.innerHTML = '<path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="2"/>';
    } else {
        icon.innerHTML = '<path d="M2 8l4 4 8-8" stroke="currentColor" stroke-width="2"/>';
    }

    toastTimer = setTimeout(() => {
        els.toast.classList.remove('show');
    }, 3000);
}
