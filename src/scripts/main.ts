import { initNav } from './nav';
import { initTabs } from './tabs';
import { initFilter } from './filter';
import { initReveal } from './reveal';
import { initTilt } from './tilt';
import { initParallax } from './parallax';
import { initFlip } from './flip';
import { initCounters } from './counters';
import { initSfx } from './sfx';
import { initContact } from './contact';
import { initIntro } from './intro';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

initIntro();
initNav();
initTabs();
initFilter();
initFlip();
initContact();
initReveal(reduced);
initCounters(reduced);
if (!reduced) {
    initTilt();
    initParallax();
    initSfx();
}
