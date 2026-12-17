import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";

const cards =
  ".entry > div,[data-scroll-card-image],.treatment-detail-image,[data-lens],.plate,.hydration";
const headings = "h1,h2,h3,[data-heading]";
const rows =
  ".row, a[href$='.pdf'],tbody tr,.filters button,.anatomy-list button,.facial-meta, .home-treatment-label";
const photos =
  ".entry img,[data-scroll-card-image] img,.plate img,.price-feature-image img,.treatment-detail-image,.lash-transition-hero,.map-panel,figure button[aria-label^='Enlarge'],[data-open-photo]";
const reveal = [headings, rows, photos, "p", ".eyebrow", "[data-count]"].join(
  ",",
);
export function animateContent() {
  gsap.registerPlugin(SplitText, ScrambleTextPlugin);
  const main = document.querySelector("main")!;
  const splits = new Set<SplitText>();
  const masks = new Set<Animation>();
  const actions = new Set<gsap.core.Tween>();
  function play(
    target: gsap.TweenTarget,
    from: gsap.TweenVars,
    to: gsap.TweenVars,
    done?: () => void,
  ) {
    const action = gsap.fromTo(target, from, {
      ease: "power3.out",
      ...to,
      onComplete() {
        actions.delete(action);
        done?.();
      },
    });
    actions.add(action);
  }
  function enter(el: HTMLElement, order: number) {
    const delay = Math.min(order, 5) * 0.055;
    if (el.matches("[data-count]")) {
      const value = Number(el.dataset.count);
      const obj = { count: 0 };
      play(
        obj,
        { count: 0 },
        {
          count: value,
          duration: 1.35,
          onUpdate() {
            el.textContent = String(Math.round(obj.count));
          },
        },
      );
      return;
    }
    if (el.matches(".eyebrow")) {
      if (
        el.closest("#research-intro") &&
        el.lastChild?.nodeType === Node.TEXT_NODE
      ) {
        const label = el.lastChild,
          holder = document.createElement("span");
        holder.className = "decode";
        holder.textContent = label.textContent;
        label.replaceWith(holder);
        play(
          holder,
          {},
          {
            scrambleText: {
              text: holder.textContent,
              chars: "ABCDE0123456789",
              speed: 0.6,
            },
            duration: 1.1,
          },
          () => holder.replaceWith(label),
        );
      } else
        play(
          el,
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            ease: "steps(24)",
            duration: 0.86,
            clearProps: "clipPath",
          },
        );
      return;
    }
    if (
      el.matches(headings) &&
      !el.querySelector("a,button,svg") &&
      el.innerText.length < 84
    ) {
      const split = SplitText.create(el, {
        type: "words,chars",
        tag: "span",
        aria: "auto",
        smartWrap: true,
      });
      splits.add(split);
      play(
        split.chars,
        { yPercent: 82, rotationX: -78, transformPerspective: 380, opacity: 0 },
        {
          yPercent: 0,
          rotationX: 0,
          opacity: 1,
          delay,
          duration: 0.82,
          stagger: {
            amount: Math.min(split.chars.length * 0.048, 0.68),
            from: "start",
          },
        },
        () => {
          split.revert();
          splits.delete(split);
        },
      );
      return;
    }
    if (el.matches(photos)) {
      const from = el.matches("figure button")
        ? "inset(25% 25% 25% 25%)"
        : "inset(0% 0% 78% 0%)";
      const mask = el.animate(
        [
          { clipPath: from, opacity: 0.18 },
          { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 },
        ],
        {
          fill: "backwards",
          duration: 950,
          delay: delay * 700,
          easing: "cubic-bezier(.18,.76,.2,1)",
        },
      );
      masks.add(mask);
      mask.onfinish = () => masks.delete(mask);
      return;
    }
    const horizontal = el.matches(rows);
    play(
      el,
      { opacity: 0, x: horizontal ? -38 : 0, y: horizontal ? 0 : 24 },
      {
        opacity: 1,
        x: 0,
        y: 0,
        delay,
        duration: 0.87,
        clearProps: "transform,opacity",
      },
    );
  }
  const observer = new IntersectionObserver(
    (entries) => {
      let n = 0;
      for (const item of entries) {
        const el = item.target as HTMLElement;
        if (item.isIntersecting && !el.hasAttribute("data-seen")) {
          el.setAttribute("data-seen", "");
          enter(el, n++);
        } else if (
          !item.isIntersecting &&
          item.boundingClientRect.top > innerHeight &&
          !el.matches(headings + ",.eyebrow,[data-count]")
        )
          el.removeAttribute("data-seen");
      }
    },
    { rootMargin: "0px 0px -3% 0px" },
  );
  function register(el: Element) {
    if (
      !el.closest(
        ".cover,.anatomy-detail,.entry h2,.coming-soon,[data-live],.compare,.skin-comparison-dialog,.price-feature-table tr p,a[href$='.pdf'] p,.eyebrow span,.map-intro",
      )
    )
      observer.observe(el);
  }
  main.querySelectorAll(reveal).forEach(register);
  // Filter changes replace service cards in place.
  const grid = main.querySelector(".directory");
  const changes = new MutationObserver((records) =>
    records.forEach((r) => {
      r.removedNodes.forEach((node) => {
        if (node instanceof Element)
          node.querySelectorAll(reveal).forEach((n) => observer.unobserve(n));
      });
      r.addedNodes.forEach((node) => {
        if (node instanceof Element && node.matches(".catalog"))
          node.querySelectorAll(reveal).forEach(register);
      });
    }),
  );
  if (grid) changes.observe(grid, { childList: true });
  return () => {
    changes.disconnect();
    observer.disconnect();
    masks.forEach((mask) => mask.cancel());
    actions.forEach((action) => action.revert());
    splits.forEach((split) => split.revert());
    main
      .querySelectorAll("[data-seen]")
      .forEach((el) => el.removeAttribute("data-seen"));
  };
}

export function interactiveLight() {
  const main = document.querySelector("main")!;
  const halo = document.createElement("div");
  halo.className = "lens-cursor";
  halo.ariaHidden = "true";
  document.body.append(halo);
  const xTo = gsap.quickTo(halo, "x", {
      duration: 0.52,
      ease: "elastic.out(1,.65)",
    }),
    yTo = gsap.quickTo(halo, "y", {
      duration: 0.52,
      ease: "elastic.out(1,.65)",
    });
  let active: HTMLElement | null = null,
    stamp = 0;
  const dots = new Set<HTMLElement>();
  function reset() {
    if (active) {
      active.removeAttribute("data-tracking");
      active.style.removeProperty("--tilt-x");
      active.style.removeProperty("--tilt-y");
      active.style.removeProperty("--tx");
      active.style.removeProperty("--ty");
      active = null;
    }
    halo.classList.remove("lit");
  }
  function dot(x: number, y: number, ripple = false) {
    const d = document.createElement("i");
    dots.add(d);
    d.className = ripple ? "light-ring" : "light-dot";
    d.style.cssText = "left:" + x + "px;top:" + y + "px";
    document.body.append(d);
    const dx = (Math.random() - 0.5) * 48;
    d.animate(
      [
        { opacity: 0.92, transform: "scale(1)" },
        {
          opacity: 0,
          transform: ripple
            ? "scale(6)"
            : `translate(${dx}px,${Math.random() * 42}px) scale(.1)`,
        },
      ],
      { duration: 650, easing: "ease-out" },
    ).onfinish = () => {
      dots.delete(d);
      d.remove();
    };
  }
  function move(e: PointerEvent) {
    if (e.pointerType !== "mouse") return;
    const box = (e.target as Element).closest<HTMLElement>(cards);
    if (active !== box) reset();
    if (!box) return;
    if (!active) {
      const glass = box.querySelector<HTMLElement>(".image-loupe"),
        source = box.querySelector("img");
      if (glass && source)
        glass.style.backgroundImage = 'url("' + source.currentSrc + '")';
    }
    active = box;
    const r = box.getBoundingClientRect(),
      x = (e.clientX - r.left) / r.width - 0.5,
      y = (e.clientY - r.top) / r.height - 0.5;
    box.setAttribute("data-tracking", "");
    box.style.setProperty("--tilt-x", -8 * y + "deg");
    box.style.setProperty("--tilt-y", 10 * x + "deg");
    box.style.setProperty("--tx", -x * 4 + "%");
    box.style.setProperty("--ty", -y * 4 + "%");
    box.style.setProperty("--px", 100 * x + 50 + "%");
    box.style.setProperty("--py", 100 * y + 50 + "%");
    xTo(e.clientX);
    yTo(e.clientY);
    halo.classList.add("lit");
    if (e.timeStamp - stamp > 38) {
      stamp = e.timeStamp;
      dot(e.clientX, e.clientY);
    }
  }
  function ripple(e: PointerEvent) {
    if ((e.target as Element).closest(cards)) dot(e.clientX, e.clientY, true);
  }
  main.addEventListener("pointermove", move);
  main.addEventListener("pointerleave", reset);
  main.addEventListener("pointerdown", ripple);
  window.addEventListener("scroll", reset, { passive: true });
  return () => {
    main.removeEventListener("pointermove", move);
    main.removeEventListener("pointerleave", reset);
    main.removeEventListener("pointerdown", ripple);
    window.removeEventListener("scroll", reset);
    reset();
    gsap.killTweensOf(halo);
    halo.remove();
    dots.forEach((d) => d.remove());
  };
}
