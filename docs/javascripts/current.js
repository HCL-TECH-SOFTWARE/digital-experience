
window.ScCustomLangSelector = function(cfg) {
 cfg.location = 'TopRight';


    const icon = `
    
<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    

<path id="scLangCustomSelectorIcon" d="M16.4001 9.00156C16.4001 13.0885 13.087 16.4016 9.0001 16.4016M16.4001 9.00156C16.4001 4.91466 13.087 1.60156 9.0001 1.60156M16.4001 9.00156H1.6001M9.0001 16.4016C4.91319 16.4016 1.6001 13.0885 1.6001 9.00156M9.0001 16.4016C10.851 14.3752 11.9029 11.7455 11.9601 9.00156C11.9029 6.25767 10.851 3.62794 9.0001 1.60156M9.0001 16.4016C7.14915 14.3752 6.09726 11.7455 6.0401 9.00156C6.09726 6.25767 7.14915 3.62794 9.0001 1.60156M1.6001 9.00156C1.6001 4.91466 4.91319 1.60156 9.0001 1.60156"  stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    

</svg>`;

    const loader = `

<div class="sc-loader">
        

<span>

</span>

<span>

</span>
        

<span>

</span>

<span>

</span>
    

</div>
    `;

    const selectorStyles = `
   .scLangCustomSelectorLabel {
        display: flex;
		width: fit-content;
        align-items: center;
        background: #262626;
        padding: 10px 20px;
        color: white !important;
        line-height: 13px;
        border: 1px solid #d7d7d7;
        border-radius: 6px;
        font-size: 13px;
        box-shadow: rgba(100, 100, 111, 0.2) 0px 7px 19px 0px;
        cursor: pointer;
        transition: opacity 0.3s;
        opacity: 1;
        direction: ltr;
    }
	#scLangSelectorContainer {
		right: 40px;
		top: 20px;
		
	}
    .scLangCustomSelectorLabel span {
        display: inline-block;
    }

    .scLangCustomSelectorLabel span:first-letter, .scLangItem:first-letter {
        text-transform: capitalize;
    }

    #scLangCustomSelectorIcon {
        stroke: white;
    }

    .scLangCustomSelectorLabel:hover #scLangCustomSelectorIcon {
        stroke: white !important;
    }

    .scLangCustomSelectorLabel:hover {
        color: white !important;
    }

    .scLangCustomSelectorLabel svg {
        vertical-align: middle;
    }

    .scLangCustomSelectorLabel > span {
        vertical-align: middle;
        font-weight: 600;
        margin-left: 5px;
    }

    .scLangCustomSelectorLabel.scLangCustomSelectorLabel-open {
        opacity: 0.5;
    }

    .scLangPanel {
        position: absolute;
        right: 0;

        display: grid;
        gap: 6px;
        transform-origin: bottom right;
        min-width: 100%;
        box-sizing: border-box;

        border-radius: 10px;
        line-height: 13px;
        font-size: 13px;
        color: #6B6679;
        background: black !important;
        padding: 6px;
        box-shadow: 0 0 2px rgba(44, 36, 64, 0.48), 0 4px 10px rgba(44, 36, 64, 0.16);
    }

    .scLangPanel.scLangPanel-Top {
        bottom: unset;
        top: calc(100% + 3px);
    }

    .scLangPanel.hidden {
        display: none;
    }

    .scLangPanel.scLangPanel-Top:not(.hidden) {
        animation: scLangPanelEnter-Top .3s;
    }

    .scLangPanel.scLangPanel-Bottom:not(.hidden) {
        animation: scLangPanelEnter-Bottom .3s;
    }

    .scLangItem.scLangItem-selected {
        background: white;
        color: black;
    }

    .scLangItem:hover {
        background: #2e2e2e;
    }

    .scLangItem.scLangItem-selected:hover {
        background: white;
    }

    .scLangItem {
        transition: background 0.1s ease-out;
        flex: 0;
        border-radius: 6px;
        white-space: nowrap;
        font-size: 13px;
        padding: 10px 20px;
        text-align: center;
        color: white;
        cursor: pointer;
        font-weight: bold;
    }

    .scLangCustomSelectorWatermark {
        margin-top: 6px;
        color: #ABA7B3;
        font-size: 12px;
        line-height: 16px;
        font-weight: 400;
    }
	
	.scLangCustomSelector-arrow{
		display: inline-block;
		margin-left: 0.255em;
		vertical-align: 0.255em;
		content: "";
		border-top: 0.3em solid white;
		border-right: 0.3em solid transparent;
		border-bottom: 0;
		border-left: 0.3em solid transparent;
	}
    .scLangCustomSelectorWatermark a {
        color: #797389;
        text-decoration: underline;
    }

    .sc-loader {
        display: inline-block;
        position: relative;
        width: 18px;
        height: 18px;
    }

    .sc-loader span {
        box-sizing: border-box;
        display: block;
        position: absolute;
        width: 100%;
        height: 100%;
        border-width: 2px;
        border-style: solid;
        border-color: white transparent transparent transparent;
        border-radius: 50%;
        animation: sc-loader 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite;
    }

    .sc-loader span:nth-child(1) {
        animation-delay: -0.45s;
    }

    .sc-loader span:nth-child(2) {
        animation-delay: -0.3s;
    }

    .sc-loader span:nth-child(3) {
        animation-delay: -0.15s;
    }

    @keyframes scLangPanelEnter-Top {
        from {
            opacity: 0;
            transform: translate3d(0, -10px, 0);
        }
        to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
        }
    }

    @keyframes scLangPanelEnter-Bottom {
        from {
            opacity: 0;
            transform: translate3d(0, 10px, 0);
        }
        to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
        }
    }

    @keyframes sc-loader {
        0% {
            transform: rotate(0deg);
        }
        100% {
            transform: rotate(360deg);
        }
    }
    `;

    function genId() {
        const w = window;
        w.__scId = w.__scId || 0;
        w.__scId++;
        return 'sc' + w.__scId;
    }

    function HTMLElementInfo(tag, classes, innerHTML, parent, style) {
        this.tag = tag;
        this.classes = classes;
        this.innerHTML = innerHTML;
        this.parent = parent;
        this.style = style;
    }

    function ResilientStorage() {
        this.trySetItem = function(key, value) {
            try {
                window.localStorage.setItem(key, value);
            } catch (e) {
                console.error(e);
            }
        }

        this.tryGetItem = function(key) {
            try {
                return window.localStorage.getItem(key);
            } catch (e) {
                console.error(e);
                return null;
            }
        }
    }

    function onClickOutside(
        root,
        target,
        handler,
        preCondition = null,
        triggerOnWindowBlur = false
    ) {
        const internalHandler = (e) => {
            if (!e.target || (preCondition && !preCondition(e))) {
                return;
            }

            if (e.type === 'blur') {
                handler(e);
                return;
            }

            if (e.target !== target && !target.contains(e.target)) {
                handler(e);
            }
        };

        root.addEventListener('click', internalHandler);

        if (triggerOnWindowBlur) {
            window.addEventListener('blur', internalHandler);
        }

        return () => {
            root.removeEventListener('click', internalHandler);
            window.removeEventListener('blur', internalHandler);
        };
    }


    this.button = null;
    this.currentLocale = null;
    this.langs = null;
    this.panelIsHidden = true;
    this.langsPromise = null;
    this.storage = new ResilientStorage();
    this.id = genId();
    window[this.id] = this;
    this._cfg = cfg;
    this._renderedElements = new Map();
    this._isLoading = false;

    this.root = () => {
        return this.button.shadowRoot;
    };

    this.init = async () => {
        const langs = await this.loadLangs();
        this.currentLocale = this._cfg.getCurrentLang(langs);

        this.button = document.createElement('div');
        this.button.attachShadow({ mode: 'open' });
        this.button.setAttribute('sc-ignore', 'true');
        this.button.className = 'scLangCustomSelector';
        const container = document.getElementById('scLangSelectorContainer') || document.body;
        container.append(this.button);
        this.button.addEventListener('click', () => {
            if (this.panelIsHidden) {
                this.showPanel();
            } else {
                this.hidePanel();
            }
        });

        onClickOutside(document.body, this.button, () => {
            this.hidePanel();
        });

        this.render();

        if (this.isFirstTime()) {
            this.button.classList.add('fadeIn');
            setTimeout(() => {
                this.button.classList.add('shown');
                this.setFirstTimeFalse();
            }, 1500);
        } else {
            this.button.classList.add('shown');
        }
    };

    this.reloadLangs = async () => {
        this.langsPromise = null;
        await this.loadLangs();
        this.render();
    };

    this.updateConfig = (config) => {
        this._cfg = {
            ...this._cfg,
            ...config
        };
        this.root().innerHTML = '';
        this._renderedElements.clear();
        this.render();
    };

    this.render = () => {
        if (this.langs == null) {
            return;
        }

        if (!this.langs.find(x => x.locale === this.currentLocale.locale)) {
            return;
        }

        const currentLang = this.currentLocale;

        this.renderElement('styles', new HTMLElementInfo(
            'style',
            [],
            selectorStyles,
            this.root(),
            undefined
        ));

        const watermarkInfo = new HTMLElementInfo(
            'span',
            ['scLangCustomSelectorWatermark'],
            `Powered by 

<a href="https://smartcat.com/" target="_blank">Smartcat
</a>`,
            this.root(),
            undefined
        );

        const selectedLangInfo = new HTMLElementInfo(
            'div',
            ['scLangCustomSelectorLabel', `scLangCustomSelectorLabel-${!this.panelIsHidden && 'open'}`],
            `${this._isLoading ? loader : icon} <span>${currentLang.name} </span><span class='scLangCustomSelector-arrow'></span>`,
            this.root(),
            undefined
        );

        let { offsets, location } = this._cfg;
  // FIXED LOCATION  
  location = 'TopRight';
  
  
        if (location == 'BottomRight') {
            this.renderElement('selectedLang', selectedLangInfo);

            if (this._cfg.showWatermark) {
                this.renderElement('watermark', watermarkInfo);
            }
        } else {
            if (this._cfg.showWatermark) {
                this.renderElement('watermark', watermarkInfo);
            }

            this.renderElement('selectedLang', selectedLangInfo);
        }

        this.renderLangPanel();
        this.button.classList.toggle('scLangCustomSelector-None', location === 'None');
    };

    this.setIsLoading = (value) => {
        if (value !== this._isLoading) {
            this._isLoading = value;
            this.render();
        }
    };

    this.isFirstTime = () => {
        try {
            let v = this.storage.tryGetItem('selector-shown');
            return v !== 'true';
        } catch {
            return false;
        }
    };

    this.setFirstTimeFalse = () => {
        try {
            this.storage.trySetItem('selector-shown', 'true');
        } catch {
        }
    };

    this.renderElement = (name, elInfo) => {
        let el;

        if (this._renderedElements.has(name)) {
            el = this._renderedElements.get(name);
        } else {
            el = document.createElement(elInfo.tag);
            this._renderedElements.set(name, el);
            elInfo.parent.appendChild(el);
        }

        if (el.innerHTML != elInfo.innerHTML) {
            el.innerHTML = elInfo.innerHTML;
        }

        if (Array.isArray(elInfo.classes)) {
            el.className = elInfo.classes.join(' ');
        } else {
            Object.keys(elInfo.classes).forEach(key => {
                el.classList.toggle(key, elInfo.classes[key]);
            });
        }

        if (elInfo.style) {
            el.setAttribute('style', elInfo.style);
        }
    };

    this.loadLangs = () => {
        if (this.langsPromise) {
            return this.langsPromise;
        }
        this.langsPromise = this._cfg.langs();
        this.langsPromise.then((v) => {
            this.langs = v;
        });
        return this.langsPromise;
    };

    this.renderLangPanel = () => {
        if (!this.langs) {
            console.log('Can\'t render lang panel: no langs');
            return;
        }
        const langsHtml = this.renderLangButtons();
        const gridColumnCount = this.getColumnCount(this.langs.length - 1);

        this.renderElement('langGrid', new HTMLElementInfo(
            'div',
            {
                'scLangPanel': true,
                'scLangPanel-Top': this._cfg.location == 'TopRight',
                'scLangPanel-Bottom': this._cfg.location == 'BottomRight',
                'hidden': this.panelIsHidden
            },
            langsHtml,
            this.root(),
            `grid-template-columns: repeat(${gridColumnCount}, 1fr)`
        ));
    };

    this.renderLangButtons = () => {
        const renderItem = function (lang) {
            return `
<div onclick="${this.id}.switchLang('${lang.locale}', event)" class="scLangItem">${lang.name}

</div>`;
        }.bind(this);

        return this.langs
            .filter(x => x.isSource || x.isPublished)
            .map(l => renderItem(l))
            .join('');
    };

    this.getColumnCount = (langCount) => {
        if (langCount < 4) {
            return 1;
        }
        if (langCount < 7) {
            return 2;
        }
        return 3;
    };

    this.switchLang = async (locale, event) => {
        if (event) {
            event.stopPropagation();
            event.preventDefault();
        }
        this.hidePanel();

        this._cfg.switchLocale(locale);
        if (!this.langs) {
            await this.loadLangs();
        }
        this.currentLocale = this.langs.find(x => x.locale === locale);
        this.render();
    };

    this.hidePanel = () => {
        this.panelIsHidden = true;
        this.render();
    };

    this.showPanel = () => {
        this.panelIsHidden = false;
        this.render();
    };
}


  function onReady(handler) {
if (document.readyState !== 'loading') {
handler();
} else {
document.addEventListener('DOMContentLoaded', handler);
}
   }
  const observeUrlChange = () => {
  let oldHref = document.location.href;
  const body = document.querySelector("body");
  const observer = new MutationObserver(mutations => {
    if (oldHref !== document.location.href) {
      oldHref = document.location.href;
      if (!document.querySelector('.scLangCustomSelector'))
          sc.initLangSelector();
           }
        });
    observer.observe(body, { childList: true, subtree: true });
  };
  onReady(()=>setTimeout(observeUrlChange, 500));

  (() => {
	// Smartcat inflight search-query translation for help.hcl-software.com
	//
	// Served as javascripts/SearchTranslation.js on every page of the site.
	//
	// How it works:
	//   Stage 1 (typing): Material posts {type: 2, data: "<query>"} to its search
	//     web worker on every keystroke. We intercept that message, debounce it,
	//     translate the query into the site's source language (English) through
	//     the Smartcat realtime-translation API, and forward the translated query
	//     to the worker instead.
	//   Stage 2 (Enter): natively, Enter opens the highest-scoring result.
	//     While a translation is still in flight the worker holds the previous
	//     (zero-result) state, so native Enter would silently do nothing.
	//     We hold the Enter key and open the best result once results arrive.
	//   Stage 3 (result links): Material appends ?h=<matched terms> to every
	//     result link, but those terms come from the translated (English) query,
	//     so on a translated page they highlight nothing. Just before a result
	//     link is followed we rewrite ?h= to the query as the user typed it.
	//   Stage 4 (highlighting): on the destination page Material applies ?h= as
	//     soon as its search index has loaded, which is usually before Smartcat
	//     has swapped the English DOM for the translation — the marks then land on
	//     text that is about to be replaced. We re-run the pass once the
	//     translated DOM has settled.
	//
	// window.sc is created asynchronously by __translator.js and is frequently not
	// there yet when this file runs, so nothing here may depend on it at load time:
	// the worker hook is installed unconditionally and resolves the translator per
	// query. A query that was already posted while the translator was still booting
	// (a ?q= deep link, or fast typing) is re-run as soon as it shows up.

	const BUILD = '2026-08-30b';   // shown in the install log: confirms which build is live

	if (window.__scSearchFix) {
	  console.warn(`[sc-search-fix] already installed by another copy of this script, so build ${BUILD} is doing nothing — remove the other copy`);
	  return;
	}

	// Every keystroke that crosses this gap costs one translation request. At 350ms,
	// typing a sentence at normal speed fired 52 requests and the API degraded to
	// 2.8s each; 700ms brings that down to 3, for ~0.45s more after the last keystroke.
	const DEBOUNCE_MS = 700;
	const TRANSLATOR_POLL_MS = 100;
	const TRANSLATOR_WAIT_MS = 20000;
	const ENTER_GATE_TIMEOUT_MS = 8000;
	const HIGHLIGHT_SETTLE_MS = 400;
	const HIGHLIGHT_MAX_WAIT_MS = 20000;
	const HIGHLIGHT_MIN_TERM_LENGTH = 2;
	const HIGHLIGHT_MIN_STEM_LENGTH = 4;   // shortest term allowed to match by prefix
	const SEARCH_INPUT_SELECTOR = '[data-md-component="search-query"], .md-search__input';

	const state = {
	  translationCache: new Map(),   // raw query -> translated query
	  debounceTimer: null,           // pending debounce timer for the last keystroke
	  latestRequestId: 0,            // supersedes stale keystrokes
	  awaitingRequestId: 0,          // the one request whose answer the UI still needs
	  enterPending: false,           // Enter was held back while a translation was in flight
	  enterAwaitingResults: false,   // translated query posted; next result message replays Enter
	  enterGateTimer: null,
	  log: []                        // inspect via window.__scSearchFix.log
	};
	window.__scSearchFix = state;

	const log = (...messageParts) => {
	  state.log.push(messageParts.join(' '));
	  console.debug('[sc-search-fix]', ...messageParts);
	};

	const getTranslator = () => {
	  const translator = window.sc;
	  return translator && typeof translator.translateTexts === 'function' ? translator : null;
	};

	// The locale pair a query has to be translated across, or null when there is
	// nothing to do: translator not up yet, or a visitor reading the source language.
	const translationRoute = () => {
	  const translator = getTranslator();
	  if (!translator) {
		return null;
	  }
	  const currentLocale = translator.getLocale && translator.getLocale();
	  const sourceLocale = translator.getSourceLocale && translator.getSourceLocale();
	  if (!currentLocale || !sourceLocale || currentLocale === sourceLocale) {
		return null;
	  }
	  return { translator, currentLocale, sourceLocale };
	};

	const whenTranslatorReady = (onReady) => {
	  if (getTranslator()) {
		onReady();
		return;
	  }
	  const startedAt = Date.now();
	  const poll = setInterval(() => {
		if (getTranslator()) {
		  clearInterval(poll);
		  onReady();
		} else if (Date.now() - startedAt >= TRANSLATOR_WAIT_MS) {
		  clearInterval(poll);
		  console.warn('[sc-search-fix] Smartcat translator (window.sc) never appeared; queries stay untranslated');
		}
	  }, TRANSLATOR_POLL_MS);
	};

	const isTranslationPending = () =>
	  state.debounceTimer !== null || state.awaitingRequestId !== 0;

	// Drops whatever translation is scheduled or in flight: its answer has been
	// superseded, and letting it land would overwrite fresher results.
	const cancelPendingTranslation = () => {
	  clearTimeout(state.debounceTimer);
	  state.debounceTimer = null;
	  state.awaitingRequestId = 0;
	  state.latestRequestId++;
	};

	const clearEnterGate = () => {
	  state.enterPending = false;
	  state.enterAwaitingResults = false;
	  clearTimeout(state.enterGateTimer);
	  state.enterGateTimer = null;
	};

	// Replays a gated Enter press once the translated query's results have been
	// rendered. Material opens the result with the highest data-md-score, which is
	// not the first link in the DOM — that one is the page-level result, and its
	// ?h= is empty — so mirror its choice exactly.
	const openBestSearchResult = () => {
	  // Give Material two animation frames to render the results dropdown.
	  requestAnimationFrame(() => requestAnimationFrame(() => {
		const resultContainer = document.querySelector('[data-md-component="search-result"]');
		const resultLinks = resultContainer ? resultContainer.querySelectorAll(':first-child [href]') : [];
		let bestLink = null;
		let bestScore = -Infinity;
		for (const resultLink of resultLinks) {
		  const article = resultLink.firstElementChild;
		  const score = article ? parseFloat(article.getAttribute('data-md-score')) : NaN;
		  if (score > bestScore) {
			bestScore = score;
			bestLink = resultLink;
		  }
		}
		if (!bestLink) {
		  log('gated Enter -> translated query has no results');
		  return;
		}
		log('gated Enter -> opening', bestLink.href);
		bestLink.click();
	  }));
	};

	// ---- Stage 1 (typing): intercept the search worker's QUERY messages ----
	// The worker may already exist by the time this file runs, so patch the
	// prototype — instance postMessage calls resolve through it.
	const originalPostMessage = Worker.prototype.postMessage;
	const hookedWorkers = new WeakSet();
	let searchWorker = null;

	const forwardQuery = (worker, query) => {
	  if (state.enterPending) {
		// This is the message whose answer the held Enter is waiting for.
		state.enterPending = false;
		state.enterAwaitingResults = true;
		clearTimeout(state.enterGateTimer);
		state.enterGateTimer = setTimeout(() => {
		  state.enterAwaitingResults = false;
		  log('gated Enter -> no results arrived, dropping the held Enter');
		}, ENTER_GATE_TIMEOUT_MS);
	  }
	  return originalPostMessage.call(worker, { type: 2, data: query });
	};

	Worker.prototype.postMessage = function (message, ...transferables) {
	  const isSearchQueryMessage =
		message && message.type === 2 && typeof message.data === 'string';
	  if (!isSearchQueryMessage) {
		return originalPostMessage.call(this, message, ...transferables);
	  }

	  // The first QUERY message identifies the search worker. Listen for its
	  // results so the Enter gate knows when the translated query was answered.
	  searchWorker = this;
	  if (!hookedWorkers.has(this)) {
		hookedWorkers.add(this);
		this.addEventListener('message', (workerEvent) => {
		  const isResultMessage = workerEvent.data && workerEvent.data.type === 3;
		  if (!isResultMessage || !state.enterAwaitingResults) {
			return;
		  }
		  clearEnterGate();
		  openBestSearchResult();
		});
	  }

	  const rawQuery = message.data.trim();
	  const route = translationRoute();

	  // Pass through untouched: empty query (clearing the box must clear results
	  // instantly), source-language visitors, or a translator that is still booting
	  // (whenTranslatorReady re-runs the query once it is up).
	  if (!rawQuery || !route) {
		cancelPendingTranslation();
		return originalPostMessage.call(this, message, ...transferables);
	  }

	  if (state.translationCache.has(rawQuery)) {
		cancelPendingTranslation();
		const cachedTranslation = state.translationCache.get(rawQuery);
		log(`cache "${rawQuery}" -> "${cachedTranslation}"`);
		return forwardQuery(this, cachedTranslation);
	  }

	  // Debounce: only the last keystroke gets translated; stale ones are dropped.
	  clearTimeout(state.debounceTimer);
	  const requestId = ++state.latestRequestId;
	  const isStillLatestRequest = () => requestId === state.latestRequestId;
	  const worker = this;

	  state.debounceTimer = setTimeout(async () => {
		state.debounceTimer = null;
		state.awaitingRequestId = requestId;
		try {
		  const startedAt = performance.now();
		  const apiResponse = await route.translator.translateTexts([rawQuery], route.currentLocale, route.sourceLocale);
		  const translatedQuery =
			((apiResponse && apiResponse[0] && apiResponse[0].translation) || rawQuery).trim() || rawQuery;
		  state.translationCache.set(rawQuery, translatedQuery);
		  log(`translated "${rawQuery}" -> "${translatedQuery}" in ${Math.round(performance.now() - startedAt)}ms`);
		  if (isStillLatestRequest()) {
			forwardQuery(worker, translatedQuery);
		  }
		} catch (error) {
		  console.warn('[sc-search-fix] translation failed, forwarding raw query', error);
		  if (isStillLatestRequest()) {
			forwardQuery(worker, rawQuery);
		  }
		} finally {
		  if (state.awaitingRequestId === requestId) {
			state.awaitingRequestId = 0;
		  }
		}
	  }, DEBOUNCE_MS);
	};

	// Re-runs whatever is in the search box through the hook above. Covers the
	// queries Material posted before the translator existed — a ?q= deep link, or
	// the first keystrokes of a visitor who started typing straight away.
	const reissueCurrentQuery = () => {
	  const searchInput = document.querySelector(SEARCH_INPUT_SELECTOR);
	  const currentQuery = searchInput && searchInput.value.trim();
	  if (!currentQuery || !searchWorker) {
		return;
	  }
	  log(`re-running "${currentQuery}" now that the translator is up`);
	  searchWorker.postMessage({ type: 2, data: currentQuery });
	};

	// ---- Stage 2 (Enter): gate Enter while a translation is still in flight ----
	document.addEventListener('keydown', (keyEvent) => {
	  const target = keyEvent.target;
	  const isSearchInput =
		target && target.matches && target.matches(SEARCH_INPUT_SELECTOR);
	  if (!isSearchInput) {
		return;
	  }

	  if (keyEvent.key !== 'Enter') {
		// The user kept editing, or pressed Escape: a held Enter belongs to a query
		// they have moved on from, and replaying it would navigate them away.
		clearEnterGate();
		return;
	  }

	  if (isTranslationPending()) {
		log('Enter gated: waiting for translation');
		state.enterPending = true;
		keyEvent.preventDefault();
		keyEvent.stopImmediatePropagation();
	  }
	}, true);

	// ---- Stage 3 (result links): put the user's own words into ?h= ----
	// The destination page highlights whatever terms ?h= carries against its
	// visible (translated) text, so the terms must be in the page language, not
	// the source language Lunr was queried with. Capture phase runs before
	// Material's instant-navigation click handler reads the href, so rewriting
	// here covers both a mouse click and the synthetic click from the Enter gate.
	document.addEventListener('click', (clickEvent) => {
	  const resultLink = clickEvent.target instanceof Element &&
		clickEvent.target.closest('.md-search-result__link');
	  if (!resultLink || !translationRoute()) {
		return;
	  }

	  const searchInput = document.querySelector(SEARCH_INPUT_SELECTOR);
	  const rawQuery = searchInput && searchInput.value.trim();
	  const url = new URL(resultLink.href);
	  if (!rawQuery || !url.searchParams.get('h')) {
		return;
	  }

	  // Material only ever puts index terms it actually matched into ?h=, and Lunr has
	  // already dropped stopwords from those. The raw query has been through none of that,
	  // so a whole typed sentence would light up "die", "für", "Sie" across the destination
	  // page. Keep the words long enough to be worth marking — unless that leaves nothing,
	  // as it would for a short one-word query like "PDF".
	  const highlightWords = (rawQuery.match(/[\p{L}\p{N}]+/gu) || [])
		.filter((word) => word.length >= HIGHLIGHT_MIN_STEM_LENGTH);
	  const highlightQuery = highlightWords.length ? highlightWords.join(' ') : rawQuery;

	  url.searchParams.set('h', highlightQuery);
	  resultLink.href = url.toString();
	  log(`highlight param rewritten -> "h=${highlightQuery}"`);
	}, true);

	// ---- Stage 4 (highlighting): re-apply ?h= to the translated page ----
	// German inflection mutates the vowel: a page about "Anhang" only ever writes
	// "Anhänge" / "Anhängen", so literal matching (Material's and ours) finds nothing.
	// Compare with diacritics folded away, and treat a term as matching any longer word
	// it starts, or a shorter word that starts it. Terms below the stem length must match
	// exactly, so that stopwords in a long query do not light up half the page.
	const foldWord = (text) =>
	  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').toLowerCase();

	const wordMatchesTerm = (foldedWord, foldedTerm) => {
	  if (foldedWord === foldedTerm) {
		return true;
	  }
	  const isWordShorter = foldedWord.length < foldedTerm.length;
	  const shorter = isWordShorter ? foldedWord : foldedTerm;
	  const longer = isWordShorter ? foldedTerm : foldedWord;
	  return shorter.length >= HIGHLIGHT_MIN_STEM_LENGTH && longer.startsWith(shorter);
	};

	const highlightTerms = (terms) => {
	  const foldedTerms = (terms.match(/[\p{L}\p{N}]+/gu) || [])
		.filter((word) => word.length >= HIGHLIGHT_MIN_TERM_LENGTH)
		.map(foldWord);
	  if (!foldedTerms.length) {
		return;
	  }

	  let markCount = 0;
	  for (const root of document.querySelectorAll('[data-md-component="content"]')) {
		const candidateNodes = [];
		const textNodes = document.createNodeIterator(root, NodeFilter.SHOW_TEXT);
		for (let node = textNodes.nextNode(); node; node = textNodes.nextNode()) {
		  const parent = node.parentElement;
		  // Skip invisible text (Material does the same) and anything Material
		  // already marked, so a pass that lost the race cannot double-wrap it.
		  if (!parent || !parent.offsetHeight || parent.closest('mark[data-md-highlight]')) {
			continue;
		  }
		  candidateNodes.push(node);
		}
		for (const node of candidateNodes) {
		  // Odd pieces are words, even ones the spaces and punctuation between them.
		  const pieces = node.textContent.split(/([\p{L}\p{N}]+)/u);
		  const replacement = [];
		  let matchedHere = false;
		  pieces.forEach((piece, index) => {
			if (!piece) {
			  return;
			}
			const isWord = index % 2 === 1;
			if (isWord && foldedTerms.some((term) => wordMatchesTerm(foldWord(piece), term))) {
			  const mark = document.createElement('mark');
			  mark.setAttribute('data-md-highlight', '');
			  mark.textContent = piece;
			  replacement.push(mark);
			  markCount++;
			  matchedHere = true;
			} else {
			  replacement.push(document.createTextNode(piece));
			}
		  });
		  if (matchedHere) {
			node.replaceWith(...replacement);
		  }
		}
	  }
	  log(`re-highlighted "${terms}" -> ${markCount} marks`);
	};

	// Smartcat replaces the page text node by node, so wait for the DOM to stop
	// changing before highlighting; the deadline covers a page that never settles.
	const scheduleHighlightPass = () => {
	  const terms = new URL(location.href).searchParams.get('h');
	  const root = document.querySelector('[data-md-component="content"]');
	  if (!terms || !root) {
		return;
	  }

	  let settleTimer = null;
	  let deadlineTimer = null;
	  const observer = new MutationObserver(() => {
		clearTimeout(settleTimer);
		settleTimer = setTimeout(runPass, HIGHLIGHT_SETTLE_MS);
	  });

	  function runPass() {
		clearTimeout(settleTimer);
		clearTimeout(deadlineTimer);
		observer.disconnect();
		highlightTerms(terms);
	  }

	  observer.observe(root, { childList: true, subtree: true, characterData: true });
	  settleTimer = setTimeout(runPass, HIGHLIGHT_SETTLE_MS);
	  deadlineTimer = setTimeout(runPass, HIGHLIGHT_MAX_WAIT_MS);
	};

	log(`installed: build ${BUILD}, debounce ${DEBOUNCE_MS}ms`);
	whenTranslatorReady(() => {
	  const route = translationRoute();
	  log(`translator up: ${route ? `${route.currentLocale} -> ${route.sourceLocale}` : 'source language, nothing to translate'}`);
	  reissueCurrentQuery();
	  if (route) {
		scheduleHighlightPass();
	  }
	});
})();
