import { iconCheck, iconCopy } from "../chrome/icons";
import type { ViewHandle } from "./homeView";

const SOURCE_CMD = `git clone https://github.com/Dbreen101/musicroom.git
cd musicroom
python3 -m venv venv && ./venv/bin/pip install -r requirements.txt
./run_gr.sh`;

export function mountDownloadView(container: HTMLElement): ViewHandle {
  let resetTimer: number | null = null;

  container.innerHTML = `
    <article class="channel-pad" aria-label="Download The Music Room">
      <p class="bracket-label">[GET THE MUSIC ROOM · v2026.11.24-2]</p>
      <h1 class="dossier-title">Install on your machine, or run from source.</h1>
      <p class="dossier-lead">
        Your library, settings, and records stay in Application Support on macOS or AppData on
        Windows — never inside the code folder, and never uploaded without your say.
      </p>

      <div class="download-grid">
        <section class="download-card">
          <div>
            <p class="bracket-label">[MAC · LATE 2020+]</p>
            <h2>Apple Silicon</h2>
            <p>
              Download Music Room (Apple Silicon).zip, drag to Applications, and allow once under
              Privacy &amp; Security.
            </p>
          </div>
          <a
            class="crt-action crt-action--primary"
            href="https://github.com/Dbreen101/musicroom/releases"
            target="_blank"
            rel="noopener noreferrer"
          >DOWNLOAD MAC ZIP</a>
        </section>

        <section class="download-card">
          <div>
            <p class="bracket-label">[MAC · OLDER INTEL]</p>
            <h2>Intel Mac</h2>
            <p>
              Download Music Room (Intel).zip for x86 Macs. Check Apple menu &gt; About This Mac &gt;
              Chip if unsure.
            </p>
          </div>
          <a
            class="crt-action"
            href="https://github.com/Dbreen101/musicroom/releases"
            target="_blank"
            rel="noopener noreferrer"
          >DOWNLOAD INTEL ZIP</a>
        </section>

        <section class="download-card">
          <div>
            <p class="bracket-label">[WINDOWS 10 OR 11]</p>
            <h2>Windows PC</h2>
            <p>
              Unzip Music Room (Windows).zip and open Music Room.exe. Choose More info &gt; Run
              anyway on first launch.
            </p>
          </div>
          <a
            class="crt-action"
            href="https://github.com/Dbreen101/musicroom/releases"
            target="_blank"
            rel="noopener noreferrer"
          >DOWNLOAD WINDOWS ZIP</a>
        </section>
      </div>

      <section class="source-box" aria-label="Run from source">
        <div class="deck-head">
          <span>[RUN FROM SOURCE · PYTHON 3.11 / 3.12]</span>
          <button type="button" class="crt-action" data-copy-cmd>
            ${iconCopy()}<span data-copy-label>COPY COMMANDS</span>
          </button>
        </div>
        <pre class="source-pre"><code>${SOURCE_CMD}</code></pre>
        <div class="dossier-actions">
          <a
            class="crt-action"
            href="https://github.com/Dbreen101/musicroom/blob/main/HOUSE_RULES.md"
            target="_blank"
            rel="noopener noreferrer"
          >READ HOUSE RULES</a>
          <a
            class="crt-action"
            href="https://github.com/Dbreen101/musicroom/issues"
            target="_blank"
            rel="noopener noreferrer"
          >OPEN GITHUB ISSUE</a>
        </div>
      </section>
    </article>
  `;

  const copyBtn = container.querySelector<HTMLButtonElement>("[data-copy-cmd]");

  const onCopy = (): void => {
    const markCopied = (): void => {
      if (!copyBtn) {
        return;
      }
      copyBtn.innerHTML = `${iconCheck()}<span data-copy-label>COPIED</span>`;
      if (resetTimer !== null) {
        window.clearTimeout(resetTimer);
      }
      resetTimer = window.setTimeout(() => {
        copyBtn.innerHTML = `${iconCopy()}<span data-copy-label>COPY COMMANDS</span>`;
      }, 2200);
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(SOURCE_CMD).then(markCopied, () => {
        markCopied();
      });
    } else {
      markCopied();
    }
  };

  copyBtn?.addEventListener("click", onCopy);

  return {
    dispose: () => {
      if (resetTimer !== null) {
        window.clearTimeout(resetTimer);
      }
      copyBtn?.removeEventListener("click", onCopy);
    },
  };
}
