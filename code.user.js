// ==UserScript==
// @name         Uploadeurs Externes pour Nanachan + embed Catbox
// @version      1
// @description  Uploadeurs Externes pour Nanachan + embed Catbox
// @match        https://nanachannel.moe/*
// @run-at       document-body
// @author       Stay
// @grant        GM_xmlhttpRequest
// ==/UserScript==

(function () {
'use strict';

const DEFAULT_HOST = 'catbox';
const CLIENT_ID = 'eb3fa83064638bb';

let currentHost = DEFAULT_HOST;

// ==========================
// EMBEDS CATBOX / LITTER
// ==========================
function isCatboxLink(url) {
    const catboxDomains = ['files.catbox.moe', 'litter.catbox.moe'];
        try {
            const urlObj = new URL(url);
            return catboxDomains.includes(urlObj.hostname);
        } catch (error) {
            console.error('Invalid URL:', url);
            return false;
        }
}

function transformCatboxLinks(selector) {
    const linkElements = document.querySelectorAll(selector);

    linkElements.forEach(linkElement => {
        if (linkElement.dataset.catboxDone === "1") return;
        linkElement.dataset.catboxDone = "1";

        const href = linkElement.getAttribute('href');
        const title = linkElement.getAttribute('title');

        if (!href) return;

        // image
        if (isCatboxLink(href) && /\.(jpg|jpeg|png|gif|webp)$/i.test(href)) {
            const imgElement = document.createElement('img');
            imgElement.src = href;
            imgElement.classList.add("sticker");
            imgElement.alt = title || href;


            linkElement.innerHTML = "";
            linkElement.appendChild(imgElement);
        }

        // audio
        else if (isCatboxLink(href) && /\.(mp3|wav|ogg|flac)$/i.test(href)) {
            const media = document.createElement("audio");
            media.controls = true;
            media.src = href;

            linkElement.replaceWith(media);
        }

        // video
        else if (isCatboxLink(href)) {
            const media = document.createElement("video");
            media.controls = true;
            media.width = 380;
            media.src = href;

            linkElement.replaceWith(media);
        }
    });
}


// ==========================
// HELPERS POUR UPLOAD
// ==========================

function upload(fileOrUrl, textarea) {
    switch (currentHost) {
        case 'catbox':
            return uploadCatbox(fileOrUrl, textarea, false);
        case 'litter':
            return uploadCatbox(fileOrUrl, textarea, true);
        case 'imgur':
            return uploadImgur(fileOrUrl, textarea);
        case 'noelshack':
            return uploadNoelshack(fileOrUrl, textarea);
    }
}

// CATBOX / LITTER

async function uploadCatbox(fileOrUrl, textarea, litter) {
    const expiryTime = '72h';
    const url = litter
        ? 'https://litterbox.catbox.moe/resources/internals/api.php'
        : 'https://catbox.moe/user/api.php';

    const fd = new FormData();

    if (typeof fileOrUrl === 'string') {
        fd.append('reqtype', 'urlupload');
        fd.append('url', fileOrUrl);
    } else {
        fd.append('reqtype', 'fileupload');
        fd.append('fileToUpload', fileOrUrl);
        if (litter) {
            fd.append('time', expiryTime);
        }
    }

    GM_xmlhttpRequest({
        method: 'POST',
        url,
        data: fd,

        onload: (res) => {
            const link = res.responseText.trim();
            insertIntoTextarea(textarea, link);
        }
    });
}

// IMGUR

function uploadImgur(fileOrUrl, textarea) {
    const fd = new FormData();

    if (typeof fileOrUrl === 'string') {
        fd.append('type', 'URL');
        fd.append('image', fileOrUrl);
    } else {
        fd.append('image', fileOrUrl);
    }

    GM_xmlhttpRequest({
        method: 'POST',
        url: 'https://api.imgur.com/3/image',
        headers: {
            Authorization: `Client-ID ${CLIENT_ID}`
        },
        data: fd,

        onload: (res) => {
            const json = JSON.parse(res.responseText);

            if (json.success) {
                insertIntoTextarea(textarea, json.data.link);
            }
        }
    });
}

// NOELSHACK

function uploadNoelshack(file, textarea) {
    const fd = new FormData();
    fd.append('fichier', file);

    GM_xmlhttpRequest({
        method: 'POST',
        url: 'https://www.noelshack.com/api.php',
        data: fd,

        onload: (res) => {
            const url = parseNoelshack(res.responseText.trim());
            insertIntoTextarea(textarea, url);
        }
    });
}

function parseNoelshack(url) {
    const m = url.match(/noelshack\.com\/(\d+)-(\d+)-(.+)/);
    if (!m) return url;

    const [_, y, mo, rest] = m;
    const parts = rest.split('-');

    return `https://image.noelshack.com/fichiers/${y}/${mo}/${parts[0]}/${parts.slice(1).join('-')}`;
}

// ==========================
// HELPER POUR INSERTION
// ==========================
function insertIntoTextarea(el, text) {
    if (!el) return;

    if (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT') {
        el.focus();

        const start = el.selectionStart ?? el.value.length;
        const end = el.selectionEnd ?? el.value.length;

        el.value =
            el.value.slice(0, start) +
            text +
            el.value.slice(end);

        el.selectionStart = el.selectionEnd = start + text.length;

        el.dispatchEvent(new Event('input', { bubbles: true }));
        return;
    }

    if (el.isContentEditable) {
        el.focus();
        document.execCommand('insertText', false, text);
        el.dispatchEvent(new Event('input', { bubbles: true }));
    }
}

// ==========================
// CREATION BOUTON + DROPZONE
// ==========================
function createUI(container) {
    if (container.querySelector('.unified-root')) return;

    const textarea =
        container.querySelector('textarea') ||
        container.closest('form')?.querySelector('textarea');

    const toolbar = container.querySelector('.toolbar') || container;

    const root = document.createElement('div');
    root.className = 'unified-root';

    const row = document.createElement('div');
    row.style.display = 'flex';
    row.style.alignItems = 'center';
    row.style.gap = '6px';

    const select = document.createElement('select');
    select.innerHTML = `
        <option value="catbox">Catbox</option>
        <option value="litter">Litterbox</option>
        <option value="imgur">Imgur</option>
        <option value="noelshack">Noelshack</option>
    `;
    select.value = currentHost;
    select.style.display = 'none';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.style.background = 'var(--line-color)';
    btn.style.border = 'none';
    btn.style.borderRadius = '4px';
    btn.style.padding = '4px 8px';
    btn.style.height = '30px';
    btn.style.cursor = 'pointer';
    btn.style.color = 'var(--text-color)';

    btn.innerHTML = `
<svg xmlns="http://www.w3.org/2000/svg"
     width="16" height="16"
     fill="currentColor"
     viewBox="0 0 16 16">
    <path d="M15 12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h1.172a3 3 0 0 0 2.12-.879l.83-.828A1 1 0 0 1 6.827 3h2.344a1 1 0 0 1.707.293l.828.828A3 3 0 0 0 12.828 5H14a1 1 0 0 1 1 1zM2 4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-1.172a2 2 0 0 1-1.414-.586l-.828-.828A2 2 0 0 0 9.172 2H6.828a2 2 0 0 0-1.414.586l-.828.828A2 2 0 0 1 3.172 4z"/>
    <path d="M8 11a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5m0 1a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7"/>
</svg>
`;

    row.appendChild(btn);
    row.appendChild(select);
    root.appendChild(row);
    toolbar.appendChild(root);

    const panel = document.createElement('div');
    panel.style.minHeight = '90px';
    panel.style.display = 'none';
    panel.style.justifyContent = 'center';
    panel.style.gap = '5px';
    panel.style.border = '2px dashed #666';
    panel.style.padding = '20px';
    panel.style.marginTop = '20px';
    panel.style.textAlign = 'center';


    function updateDropzoneTheme() {
        if (!panel) return;

        switch (currentHost) {
            case 'catbox':
                panel.style.border = '2px dashed #805A40';
                panel.style.backgroundColor = '#2a1a12';
                break;

            case 'litter':
                panel.style.border = '2px dashed #7A94BD';
                panel.style.backgroundColor = '#1A2E4C';
                break;

            case 'imgur':
                panel.style.border = '2px dashed #1bb76e';
                panel.style.backgroundColor = '#0f2a1f';
                break;

            case 'noelshack':
                panel.style.border = '2px dashed red';
                panel.style.backgroundColor = '#2a0f0f';
                break;
        }
    }
    const hint = document.createElement('div');
    hint.textContent = 'Déposez une image dans cette zone ou cliquez';
    hint.style.opacity = '0.6';
    hint.style.fontSize = '12px';

    const input = document.createElement('input');
    input.type = 'file';
    input.hidden = true;

    input.addEventListener('change', (e) => {
        if (e.target.files[0]) {
            upload(e.target.files[0], textarea);
        }
        input.value = "";
    });

    panel.addEventListener('click', (e) => {
        if (e.target.closest('input') || e.target.closest('button')) return;
        input.click();
    });

    panel.ondragover = e => e.preventDefault();

    panel.ondrop = e => {
        e.preventDefault();
        if (e.dataTransfer.files[0]) {
            upload(e.dataTransfer.files[0], textarea);
        }
    };

    panel.appendChild(hint);
    panel.appendChild(input);

    const urlSection = document.createElement('div');
    urlSection.style.display = 'block';

    const urlInput = document.createElement('input');
    urlInput.placeholder = 'Image URL...';
    urlInput.style.border = '1px solid var(--button-color)';
    urlInput.style.borderRadius = '0px';
    urlInput.style.padding = '4px 8px';
    urlInput.style.outline = 'none';
    urlInput.style.backgroundColor = 'transparent';
    urlInput.style.color = 'var(--text-color)';

    const urlBtn = document.createElement('button');
    urlBtn.textContent = 'Upload';
    urlBtn.style.border = '1px solid var(--button-color)';
    urlBtn.style.borderRadius = '0px';
    urlBtn.style.padding = '4px 8px';
    urlBtn.style.cursor = 'pointer';

    urlBtn.style.background = 'var(--button-color)';
    urlBtn.style.color = 'var(--text-color)';

    urlBtn.onmouseover = () => {
        urlBtn.style.background = 'var(--dark-button-color)';
        urlBtn.style.border = '1px solid var(--dark-button-color)';
    };

    urlBtn.onmouseout = () => {
        urlBtn.style.background = 'var(--button-color)';
        urlBtn.style.border = '1px solid var(--button-color)';
    };

    urlBtn.onclick = e => {
        e.stopPropagation();
        if (!urlInput.value.trim()) return;
        upload(urlInput.value.trim(), textarea);
        urlInput.value = '';
    };

    urlSection.appendChild(urlInput);
    urlSection.appendChild(urlBtn);
    panel.appendChild(urlSection);

    btn.onclick = () => {
        const open = panel.style.display === 'block';

        panel.style.display = open ? 'none' : 'block';
        select.style.display = open ? 'none' : 'block';

        urlSection.style.display =
            (!open && (currentHost === 'imgur' || currentHost === 'catbox')) ? 'block' : 'none';
        updateDropzoneTheme();
    };

    select.onchange = () => {
        currentHost = select.value;

        urlSection.style.display =
            (currentHost === 'imgur' || currentHost === 'catbox') && panel.style.display === 'block'
                ? 'block'
                : 'none';
        updateDropzoneTheme();
    };

    const editor =
        container.querySelector('textarea')?.closest('form') ||
        container.querySelector('textarea')?.parentNode ||
        container;

    editor.parentNode.insertBefore(panel, editor.nextSibling);
}

// ==========================
// INIT
// ==========================
function addButton() {
    const candidates = document.querySelectorAll('textarea');

    candidates.forEach(textarea => {
        const container =
            textarea.closest('form') ||
            textarea.parentNode;

        if (!container) return;
        if (container.dataset.uploaderInit === "1") return;

        container.dataset.uploaderInit = "1";
        createUI(container);
    });
}

function transformAll() {
    transformCatboxLinks('.content a');
    transformCatboxLinks('.preview-box a');
}

const obs = new MutationObserver(addButton);
obs.observe(document.body, { childList: true, subtree: true });

    window.onload = function () {
    setTimeout(() => {
        addButton();
        transformAll();
    }, 100);

    const obs = new MutationObserver(() => {
        transformAll();
    });

    obs.observe(document.body, { childList: true, subtree: true });
};

})();
