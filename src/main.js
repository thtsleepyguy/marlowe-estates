import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/dm-sans/latin-600.css';
import './site.css';

const stage = document.querySelector('#model-stage');
const mount = document.querySelector('#model');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

import('./pavilion.js').then(({ initPavilion }) => initPavilion(stage, mount, reduceMotion))
  .catch(error => console.info('Using the still image for the architectural study.', error.message));

if (!reduceMotion.matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.animate(
        [{ opacity: .15, transform: 'translateY(22px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 650, easing: 'cubic-bezier(.16,1,.3,1)' },
      );
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -9% 0px' });
  document.querySelectorAll('.section-header, .property, .approach-copy').forEach(element => observer.observe(element));
}
