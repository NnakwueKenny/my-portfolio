/**
 * Project frames. Each frame holds a capture of the live site at one width; the buttons on it
 * switch width, and the captured page moves inside the frame as the reader scrolls past it.
 * Captures live in public/images/v3 as <key>-d.jpg, <key>-t.jpg and <key>-p.jpg.
 */
type Device = 'desktop' | 'tablet' | 'phone';

type Frame = {
  stage: HTMLElement;
  floor: HTMLElement;
  frame: HTMLElement;
  screen: HTMLElement;
  image: HTMLImageElement;
  key: string;
  device: Device;
  y: number;
  target: number;
  loaded: boolean;
  near: boolean;
};

const SUFFIX: Record<Device, string> = { desktop: 'd', tablet: 't', phone: 'p' };
/** How wide a frame is, as a share of the stage's height, for the two device shapes. */
const SHAPE: Record<Exclude<Device, 'desktop'>, number> = { tablet: 0.82, phone: 0.54 };
/** A frame holds its site at the top until it has scrolled this close to the top of the window. */
const HOLD = 96;

let frames: Frame[] = [];
let ticking = false;
let listening = false;
let nearby: IntersectionObserver | null = null;

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function size(f: Frame) {
  const width = f.floor.clientWidth;
  const height = f.floor.clientHeight;
  if (!width) return;
  const next = f.device === 'desktop' ? width : Math.min(width, height * SHAPE[f.device]);
  f.frame.style.width = `${Math.round(next)}px`;
  f.frame.dataset.showing = f.device;
}

function show(f: Frame) {
  const src = `/images/v3/${f.key}-${SUFFIX[f.device]}.jpg`;
  const ready = new Image();
  f.image.style.opacity = '0';
  ready.onload = () => {
    f.image.src = src;
    f.image.style.opacity = '1';
    f.image.style.transform = 'translate3d(0,0,0)';
    f.loaded = true;
    f.y = 0;
    schedule();
  };
  ready.src = src;
}

function setDevice(f: Frame, device: Device) {
  f.device = device;
  f.stage.querySelectorAll<HTMLButtonElement>('button[data-device]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.device === device));
  });
  size(f);
  if (f.near) show(f);
}

function paint() {
  ticking = false;
  const still = reduced();
  let moving = false;

  frames.forEach((f) => {
    if (!f.loaded || !f.image.naturalWidth || !f.stage.offsetParent) return;
    const box = f.stage.getBoundingClientRect();
    if (box.bottom < -200 || box.top > window.innerHeight + 200) return;

    const scaled = (f.image.naturalHeight * f.screen.clientWidth) / f.image.naturalWidth;
    const room = Math.max(0, scaled - f.screen.clientHeight);
    const progress = Math.max(0, Math.min(1, (HOLD - box.top) / (box.height * 0.9)));

    f.target = still ? 0 : -progress * room;
    f.y += (f.target - f.y) * 0.14;
    if (Math.abs(f.target - f.y) < 0.4) f.y = f.target;
    else moving = true;
    f.image.style.transform = `translate3d(0,${f.y.toFixed(1)}px,0)`;
  });

  if (moving) schedule();
}

function schedule() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(paint);
}

export function initFrames() {
  nearby?.disconnect();
  frames = [];

  document.querySelectorAll<HTMLElement>('[data-frame]').forEach((stage) => {
    const floor = stage.querySelector<HTMLElement>('[data-frame-floor]');
    const frame = stage.querySelector<HTMLElement>('[data-frame-window]');
    const screen = stage.querySelector<HTMLElement>('[data-frame-screen]');
    const image = stage.querySelector<HTMLImageElement>('[data-frame-image]');
    if (!floor || !frame || !screen || !image) return;

    const devices = (stage.dataset.devices ?? 'desktop').split(',') as Device[];
    const f: Frame = { stage, floor, frame, screen, image, key: stage.dataset.capture ?? '', device: devices[0] ?? 'desktop', y: 0, target: 0, loaded: false, near: false };

    stage.querySelectorAll<HTMLButtonElement>('button[data-device]').forEach((button) => {
      button.addEventListener('click', () => setDevice(f, button.dataset.device as Device));
    });
    size(f);
    frames.push(f);
  });

  /* Load each capture a little before its frame scrolls into view. */
  if ('IntersectionObserver' in window) {
    nearby = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const f = frames.find((candidate) => candidate.stage === entry.target);
          if (f && !f.near) {
            f.near = true;
            show(f);
          }
          nearby?.unobserve(entry.target);
        });
      },
      { rootMargin: '700px 0px' },
    );
    frames.forEach((f) => nearby?.observe(f.stage));
  } else {
    frames.forEach((f) => {
      f.near = true;
      show(f);
    });
  }

  schedule();
  if (listening) return;
  listening = true;
  window.addEventListener('scroll', schedule, { passive: true });
  let timer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      frames.forEach(size);
      schedule();
    }, 120);
  });
}
