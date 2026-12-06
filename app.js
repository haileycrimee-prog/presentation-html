(() => {
  "use strict";

  const content = window.SITE_CONTENT;
  const root = document.getElementById("storyRoot");
  if (!content || !root) return;

  const escapeHTML = value =>
    String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");

  const getImage = key => content.images?.[key] ?? { src: "", alt: "" };

  const renderKeywords = (keywords, className = "keyword-row") => {
    if (!keywords?.length) return "";
    return `
      <ul class="${className}">
        ${keywords.map(keyword => `<li>${escapeHTML(keyword)}</li>`).join("")}
      </ul>
    `;
  };

  const renderCitation = (citationId, variant = "compact") => {
    const citation = content.citations?.[citationId];
    if (!citation) return "";
    const isFeature = variant === "feature";
    return `
      <aside class="citation-card${isFeature ? " is-feature" : ""}" aria-label="${escapeHTML(citation.label)}">
        <p class="citation-label">${escapeHTML(citation.label)}</p>
        <blockquote class="citation-text">“${escapeHTML(citation.content)}”</blockquote>
      </aside>
    `;
  };

  const renderHero = () => {
    const hero = content.hero;
    const photos = hero.images
      .map((entry, index) => {
        const image = getImage(entry.image);
        return `
          <figure class="hero-photo ${escapeHTML(entry.className)}" style="--reveal-delay:${index * 80}ms">
            <img
              src="${escapeHTML(image.src)}"
              alt="${escapeHTML(image.alt)}"
              ${index > 1 ? 'loading="lazy"' : 'fetchpriority="high"'}
            >
          </figure>
        `;
      })
      .join("");

    return `
      <section class="hero" id="top" aria-labelledby="hero-title">
        <div class="hero-copy">
          ${hero.eyebrow ? `<p class="eyebrow reveal">${escapeHTML(hero.eyebrow)}</p>` : ""}
          <h1 id="hero-title" class="reveal">
            <span>${escapeHTML(hero.title)}</span>
            <em>${escapeHTML(hero.accent)}</em>
          </h1>
          ${renderKeywords(hero.keywords, "hero-keywords reveal")}
        </div>
        <div class="hero-archive" aria-label="High school photo archive">
          ${photos}
        </div>
        <a class="scroll-cue" href="#intro" aria-label="Continue to the next section">
          <i aria-hidden="true">
            <svg><use href="#icon-arrow-down"></use></svg>
          </i>
          ${hero.scrollLabel ? `<span>${escapeHTML(hero.scrollLabel)}</span>` : ""}
        </a>
      </section>
    `;
  };

  const renderIntro = () => {
    const intro = content.intro;
    return `
      <section class="intro" id="intro" aria-labelledby="intro-title">
        <div class="intro-left">
          <p class="eyebrow reveal">${escapeHTML(intro.eyebrow)}</p>
          <h2 class="reveal" id="intro-title">${escapeHTML(intro.title)}</h2>
        </div>
        <div class="intro-right">
          <p class="reveal">${escapeHTML(intro.statement)}</p>
        </div>
      </section>
    `;
  };

  const renderChart = () => {
    const framework = content.framework;
    const columns = framework.dimensions
      .map((dimension, index) => {
        const delay = index * 110;
        return `
          <div
            class="chart-column${dimension.focus ? " is-focus" : ""}"
            style="--height:${Number(dimension.score)};--delay:${delay}ms"
            aria-label="${escapeHTML(dimension.name)}: ${Number(dimension.score)}"
          >
            <div class="chart-well">
              <span class="chart-value">${Number(dimension.score)}</span>
              <i class="chart-bar" aria-hidden="true"></i>
            </div>
            <span class="chart-label">${escapeHTML(dimension.name)}</span>
          </div>
        `;
      })
      .join("");

    const tableRows = framework.dimensions
      .map(
        dimension =>
          `<tr><th scope="row">${escapeHTML(dimension.name)}</th><td>${Number(dimension.score)}</td></tr>`
      )
      .join("");

    return `
      <section class="framework" id="${escapeHTML(framework.id)}" aria-labelledby="framework-title">
        <div class="framework-stage">
          <div class="framework-head">
            <div>
              <p class="eyebrow reveal">${escapeHTML(framework.eyebrow)}</p>
              <h2 class="reveal" id="framework-title">${escapeHTML(framework.title)}</h2>
            </div>
            ${
              framework.statement
                ? `<p class="framework-statement reveal">${escapeHTML(framework.statement)}</p>`
                : ""
            }
          </div>
          <div class="framework-layout">
            <div class="framework-side">
              <div class="framework-state framework-citation-state">
                ${renderCitation(framework.citationId, "feature")}
              </div>
              ${
                framework.question
                  ? `
                    <div class="framework-state framework-question-state">
                      <p class="framework-question">${escapeHTML(framework.question)}</p>
                    </div>
                  `
                  : ""
              }
            </div>
            <div class="chart-card reveal" id="hofstedeChart">
              <div class="chart-shell">
                <div class="chart-y-axis" aria-hidden="true">
                  <span>100</span>
                  <span>75</span>
                  <span>50</span>
                  <span>25</span>
                  <span>0</span>
                </div>
                <div class="chart-main" role="img" aria-label="${escapeHTML(framework.chartLabel)}">
                  <div class="chart-grid" aria-hidden="true">
                    <i></i><i></i><i></i><i></i><i></i>
                  </div>
                  <div class="chart-columns">${columns}</div>
                </div>
              </div>
              ${
                framework.dataNote
                  ? `<div class="chart-note"><span>${escapeHTML(framework.dataNote)}</span></div>`
                  : ""
              }
              <div class="sr-only">
                <table>
                  <caption>${escapeHTML(framework.chartLabel)}</caption>
                  <thead><tr><th scope="col">Dimension</th><th scope="col">Score</th></tr></thead>
                  <tbody>${tableRows}</tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  };

  const renderTransitions = transitions => {
    if (!transitions?.length) return "";
    return `
      <div class="transition-list reveal" aria-label="Cultural patterns">
        ${transitions
          .map(
            item => `
              <div class="transition-row">
                <strong>${escapeHTML(item.from)}</strong>
                <span class="transition-arrow" aria-hidden="true"></span>
                <strong>${escapeHTML(item.to)}</strong>
              </div>
            `
          )
          .join("")}
      </div>
    `;
  };

  const renderRuleVisual = chapter => {
    const cells = Array.from({ length: 48 }, (_, index) => {
      const delay = ((index % 8) + Math.floor(index / 8)) * 24;
      return `<i style="transition-delay:${delay}ms"></i>`;
    }).join("");

    return `
      <div class="rule-visual" aria-label="${escapeHTML(chapter.scoreLabel)}">
        <div class="rule-pattern" aria-hidden="true">${cells}</div>
        <p class="rule-score">
          <strong data-count="${Number(chapter.score)}">0</strong>
          <span>${escapeHTML(chapter.scoreLabel)}</span>
        </p>
        <div class="rule-scale" aria-hidden="true">
          <i></i>
          <span><b>0</b><b>100</b></span>
        </div>
        <p class="rule-caution">
          ${escapeHTML(chapter.caution)}
          ${chapter.visualNote ? `<span>${escapeHTML(chapter.visualNote)}</span>` : ""}
        </p>
      </div>
    `;
  };

  const renderChapter = chapter => {
    const isRules = chapter.visualType === "rules";
    const image = chapter.image ? getImage(chapter.image) : null;
    const promptLayer = chapter.prompts?.length
      ? `
        <div class="chapter-shade" aria-hidden="true"></div>
        <div class="chapter-prompt-stack">
          ${chapter.prompts
            .map(
              prompt =>
                `<p class="chapter-prompt${prompt.style === "quote" ? " is-quote" : ""}">${escapeHTML(prompt.text)}</p>`
            )
            .join("")}
        </div>
      `
      : "";
    const visual = isRules
      ? renderRuleVisual(chapter)
      : `
        <div class="chapter-visual">
          <img
            class="chapter-image"
            src="${escapeHTML(image.src)}"
            alt="${escapeHTML(chapter.imageAlt || image.alt)}"
            loading="lazy"
          >
          <span class="chapter-number" aria-hidden="true">${escapeHTML(chapter.number)}</span>
          ${promptLayer}
          ${
            chapter.annotation
              ? `<div class="chapter-annotation">${escapeHTML(chapter.annotation)}</div>`
              : ""
          }
        </div>
      `;

    const copy = `
      <div class="chapter-copy">
        <p class="eyebrow reveal">${escapeHTML(chapter.number)} · ${escapeHTML(chapter.eyebrow)}</p>
        <h2 class="reveal" id="${escapeHTML(chapter.id)}-title">${escapeHTML(chapter.title)}</h2>
        ${chapter.transitionsFirst ? renderTransitions(chapter.transitions) : ""}
        <p class="chapter-statement reveal">${escapeHTML(chapter.statement)}</p>
        ${
          chapter.quote
            ? `
              <figure class="chapter-quote reveal">
                <blockquote>“${escapeHTML(chapter.quote)}”</blockquote>
                ${
                  chapter.quoteLabel
                    ? `<figcaption>${escapeHTML(chapter.quoteLabel)}</figcaption>`
                    : ""
                }
              </figure>
            `
            : ""
        }
        ${chapter.transitionsFirst ? "" : renderTransitions(chapter.transitions)}
        ${chapter.citationId ? renderCitation(chapter.citationId) : ""}
      </div>
    `;
    const content = `${visual}${copy}`;

    return `
      <article
        class="chapter ${escapeHTML(chapter.layout)}${chapter.prompts ? ` has-prompts${chapter.promptSize === "large" ? " prompt-large" : ""}` : ""}"
        id="${escapeHTML(chapter.id)}"
        ${chapter.image ? `data-image="${escapeHTML(chapter.image)}"` : ""}
        aria-labelledby="${escapeHTML(chapter.id)}-title"
      >
        ${chapter.prompts ? `<div class="chapter-stage">${content}</div>` : content}
      </article>
    `;
  };

  const renderReflection = () => {
    const reflection = content.reflection;
    return `
      <section class="reflection" id="${escapeHTML(reflection.id)}" aria-labelledby="reflection-title">
        <div class="reflection-sticky">
          <div class="reflection-title-panel">
            <p class="eyebrow reveal">${escapeHTML(reflection.eyebrow)}</p>
            <h2 class="reveal" id="reflection-title">${escapeHTML(reflection.title)}</h2>
          </div>
        </div>
        <div class="reflection-flow">
          ${reflection.paragraphs
            .map(
              paragraph =>
                `<p class="reflection-step reveal">${escapeHTML(paragraph)}</p>`
            )
            .join("")}
            </div>
      </section>
    `;
  };

  const renderReferences = () => {
    const references = content.references;
    const rows = references.order
      .map((citationId, index) => {
        const citation = content.citations?.[citationId];
        if (!citation) return "";
        return `
          <article class="reference-row reveal">
            <div class="reference-index" aria-hidden="true">${index + 1}.</div>
            <div class="reference-copy">
              <p>${escapeHTML(citation.reference)}</p>
            </div>
          </article>
        `;
      })
      .join("");

    return `
      <section class="references" id="${escapeHTML(references.id)}" aria-labelledby="references-title">
        <div class="references-head">
          <div>
            <p class="eyebrow reveal">${escapeHTML(references.eyebrow)}</p>
            <h2 class="reveal" id="references-title">${escapeHTML(references.title)}</h2>
          </div>
          ${
            references.statement
              ? `<p class="references-statement reveal">${escapeHTML(references.statement)}</p>`
              : ""
          }
        </div>
        <div class="reference-list">${rows}</div>
        <footer class="site-footer">
          <span>${escapeHTML(content.pageTitle)}</span>
        </footer>
      </section>
    `;
  };

  const renderNavigation = () => {
    const nav = document.getElementById("siteNav");
    if (!nav) return;
    nav.innerHTML = content.navigation
      .map(
        item =>
          `<a href="#${escapeHTML(item.id)}" data-nav="${escapeHTML(item.id)}">${escapeHTML(item.label)}</a>`
      )
      .join("");
  };

  document.title = content.pageTitle;
  document.getElementById("brandText").textContent = content.pageTitle;
  document.getElementById("siteBrand").setAttribute("aria-label", content.pageTitle);

  renderNavigation();
  root.innerHTML = [
    renderHero(),
    renderIntro(),
    renderChart(),
    ...content.chapters.map(renderChapter),
    renderReflection(),
    renderReferences()
  ].join("");

  const setRevealDelays = () => {
    document.querySelectorAll(".reveal").forEach((element, index) => {
      if (!element.style.getPropertyValue("--reveal-delay")) {
        element.style.setProperty(
          "--reveal-delay",
          `${Math.min(index % 4, 3) * 70}ms`
        );
      }
    });
  };

  const setupReveals = () => {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach(element => element.classList.add("is-visible"));
      document.querySelector(".hero")?.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    elements.forEach(element => observer.observe(element));
    requestAnimationFrame(() => {
      document.querySelector(".hero")?.classList.add("is-visible");
    });
  };

  const setupChapters = () => {
    const chapters = Array.from(document.querySelectorAll(".chapter"));
    if (!("IntersectionObserver" in window)) {
      chapters.forEach(chapter => chapter.classList.add("is-visible"));
      return;
    }

    const chapterObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          const counter = entry.target.querySelector("[data-count]");
          if (counter && !counter.dataset.counted) {
            counter.dataset.counted = "true";
            animateCounter(counter);
          }
        });
      },
      { threshold: 0.3 }
    );

    chapters.forEach(chapter => chapterObserver.observe(chapter));
  };

  const animateCounter = element => {
    const target = Number(element.dataset.count) || 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      element.textContent = String(target);
      return;
    }

    const start = performance.now();
    const duration = 1200;
    const tick = now => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = String(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const setupChart = () => {
    const chart = document.getElementById("hofstedeChart");
    if (!chart) return;
    if (!("IntersectionObserver" in window)) {
      chart.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        requestAnimationFrame(() => chart.classList.add("is-visible"));
        observer.disconnect();
      },
      { threshold: 0.35 }
    );
    observer.observe(chart);
  };

  const setupFrameworkSequence = () => {
    const section = document.getElementById("framework");
    const stage = section?.querySelector(".framework-stage");
    const citation = section?.querySelector(".framework-citation-state");
    const question = section?.querySelector(".framework-question-state");
    if (!section || !stage || !citation || !question) return;

    const desktopQuery = window.matchMedia("(min-width: 901px)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const clamp = (value, min = 0, max = 1) =>
      Math.min(Math.max(value, min), max);
    const smoothstep = (start, end, value) => {
      const amount = clamp((value - start) / (end - start));
      return amount * amount * (3 - 2 * amount);
    };

    const reset = () => {
      citation.removeAttribute("style");
      question.removeAttribute("style");
      citation.removeAttribute("aria-hidden");
      question.removeAttribute("aria-hidden");
      citation.inert = false;
      question.inert = false;
    };

    const update = () => {
      frame = 0;
      if (!desktopQuery.matches) {
        reset();
        return;
      }

      const travel = Math.max(section.offsetHeight - stage.offsetHeight, 1);
      const progress = clamp(-section.getBoundingClientRect().top / travel);
      const citationOut = smoothstep(0.04, 0.38, progress);
      const questionIn = smoothstep(0.24, 0.62, progress);
      const reduce = reducedMotionQuery.matches;

      citation.style.opacity = String(reduce ? (progress < 0.48 ? 1 : 0) : 1 - citationOut);
      citation.style.transform = reduce
        ? "none"
        : `translate3d(0, ${-38 * citationOut}px, 0)`;
      question.style.opacity = String(reduce ? (progress >= 0.48 ? 1 : 0) : questionIn);
      question.style.transform = reduce
        ? "none"
        : `translate3d(0, ${68 * (1 - questionIn)}px, 0)`;

      const citationHidden = progress >= 0.62;
      const questionHidden = progress < 0.2;
      citation.toggleAttribute("aria-hidden", citationHidden);
      question.toggleAttribute("aria-hidden", questionHidden);
      citation.inert = citationHidden;
      question.inert = questionHidden;
    };

    const queueUpdate = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", queueUpdate);
    desktopQuery.addEventListener("change", queueUpdate);
    reducedMotionQuery.addEventListener("change", queueUpdate);
    update();
  };

  const setupPromptSequences = () => {
    const sections = Array.from(document.querySelectorAll(".chapter.has-prompts"));
    const desktopQuery = window.matchMedia("(min-width: 901px)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const clamp = (value, min = 0, max = 1) =>
      Math.min(Math.max(value, min), max);
    const smoothstep = (start, end, value) => {
      const amount = clamp((value - start) / (end - start));
      return amount * amount * (3 - 2 * amount);
    };

    sections.forEach(section => {
      const stage = section.querySelector(".chapter-stage");
      const prompts = Array.from(section.querySelectorAll(".chapter-prompt"));
      const shade = section.querySelector(".chapter-shade");
      const image = section.querySelector(".chapter-image");
      if (!stage || !prompts.length || !shade || !image) return;

      const revealRanges =
        prompts.length === 2
          ? [
              [0.18, 0.36],
              [0.52, 0.7]
            ]
          : [
              [0.1, 0.24],
              [0.32, 0.46],
              [0.55, 0.69]
            ];
      let frame = 0;

      const reset = () => {
        prompts.forEach(prompt => {
          prompt.removeAttribute("style");
          prompt.removeAttribute("aria-hidden");
        });
        shade.removeAttribute("style");
        image.removeAttribute("style");
      };

      const update = () => {
        frame = 0;
        if (!desktopQuery.matches) {
          reset();
          return;
        }

        const travel = Math.max(section.offsetHeight - stage.offsetHeight, 1);
        const progress = clamp(-section.getBoundingClientRect().top / travel);
        const veil = smoothstep(0.06, 0.72, progress);

        prompts.forEach((prompt, index) => {
          const [start, end] = revealRanges[index] ?? [0.8, 0.9];
          const amount = smoothstep(start, end, progress);
          prompt.style.opacity = String(amount);
          prompt.style.transform = reducedMotionQuery.matches
            ? "none"
            : `translate3d(0, ${36 * (1 - amount)}px, 0)`;
          prompt.toggleAttribute("aria-hidden", amount < 0.04);
        });

        shade.style.opacity = String(veil * 0.64);
        image.style.filter =
          `saturate(${0.84 - veil * 0.28}) ` +
          `contrast(1.04) brightness(${1 - veil * 0.3}) ` +
          `blur(${veil * 4.5}px)`;
      };

      const queueUpdate = () => {
        if (frame) return;
        frame = requestAnimationFrame(update);
      };

      window.addEventListener("scroll", queueUpdate, { passive: true });
      window.addEventListener("resize", queueUpdate);
      desktopQuery.addEventListener("change", queueUpdate);
      reducedMotionQuery.addEventListener("change", queueUpdate);
      update();
    });
  };

  const setupPageState = () => {
    const header = document.getElementById("siteHeader");
    const progress = document.getElementById("pageProgress");
    const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
    const sectionIds = content.navigation.map(item => item.id);
    let queued = false;

    const update = () => {
      queued = false;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const amount = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      header?.classList.toggle("is-scrolled", window.scrollY > 42);
      if (progress) progress.style.transform = `scaleX(${amount})`;

      let current = "";
      sectionIds.forEach(id => {
        const section = document.getElementById(id);
        if (!section) return;
        const rect = section.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.36 && rect.bottom > window.innerHeight * 0.36) {
          current = id;
        }
      });

      if (!current) {
        const insideChapter = Array.from(document.querySelectorAll(".chapter")).some(
          chapter => {
            const rect = chapter.getBoundingClientRect();
            return (
              rect.top <= window.innerHeight * 0.5 &&
              rect.bottom > window.innerHeight * 0.5
            );
          }
        );
        if (insideChapter) {
          current = "power-distance";
        }
      }

      navLinks.forEach(link => {
        link.classList.toggle("is-active", link.dataset.nav === current);
      });
    };

    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  };

  setRevealDelays();
  setupReveals();
  setupChapters();
  setupChart();
  setupFrameworkSequence();
  setupPromptSequences();
  setupPageState();
})();
