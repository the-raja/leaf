import './styles/main.css';
import { ASSETS } from './config/assets.js';
import { loadImage, processDunes, processFlowers, processFunnel } from './utils/canvasKey.js';
import { collectDom } from './core/renderer.js';
import { initScrollController } from './core/scrollController.js';

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

const dom = collectDom();
initScrollController(dom);

let revealed = false;
const reveal = () => {
  if (revealed) return;
  revealed = true;
  document.body.classList.add('ready');
};

const failsafe = setTimeout(reveal, 2500);

Promise.all([
  document.fonts ? document.fonts.ready : Promise.resolve(),
  loadImage(ASSETS.dunes).then((img) => processDunes(img, dom.dunes)),
  loadImage(ASSETS.flowers).then((img) => processFlowers(img, dom.flL, dom.flR)),
  loadImage(ASSETS.funnel).then((img) => processFunnel(img, dom.funnelC)),
  loadImage(ASSETS.ingr),
  loadImage(ASSETS.tins),
]).then(() => {
  clearTimeout(failsafe);
  reveal();
});
