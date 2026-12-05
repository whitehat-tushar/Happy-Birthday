// Small, self-hosted subset of the GSAP API used by this mini experience.
// Keeping this local avoids a third-party script dependency and CSP failures.
(() => {
  const transforms = new WeakMap();
  const seconds = (value) => `${Math.max(0, Number(value) || 0)}s`;

  function getTargets(target) {
    if (typeof target === 'string') return [...document.querySelectorAll(target)];
    if (target instanceof Element) return [target];
    return target && typeof target.length === 'number' ? [...target] : [];
  }

  function stateFor(element) {
    if (!transforms.has(element)) transforms.set(element, { x: 0, y: 0, scale: 1, rotation: 0 });
    return transforms.get(element);
  }

  function renderTransform(element, state) {
    element.style.transform = `translate(${state.x}px, ${state.y}px) rotate(${state.rotation}deg) scale(${state.scale})`;
  }

  function animate(target, vars, isFrom = false) {
    const elements = getTargets(target);
    const { duration = 0, ease = 'ease', onComplete, ...properties } = vars;
    const time = seconds(duration);
    const easing = ease.includes('elastic') || ease.includes('back') ? 'cubic-bezier(.2,.8,.2,1)' : ease === 'none' ? 'linear' : 'ease';

    elements.forEach((element) => {
      const state = stateFor(element);
      const final = {};
      Object.entries(properties).forEach(([key, value]) => {
        if (['x', 'y', 'scale', 'rotation'].includes(key)) {
          const current = state[key];
          if (isFrom) {
            state[key] = Number(value);
            final[key] = current;
          } else final[key] = Number(value);
        } else if (key === 'opacity') {
          if (isFrom) {
            final.opacity = getComputedStyle(element).opacity;
            element.style.opacity = value;
          } else final.opacity = value;
        } else if (key === 'onComplete' || key === 'repeat' || key === 'yoyo') {
          // These options need no separate handling for this site's simple effects.
        } else final[key] = value;
      });
      renderTransform(element, state);
      element.style.transition = `transform ${time} ${easing}, opacity ${time} ${easing}, scale ${time} ${easing}`;
      requestAnimationFrame(() => {
        Object.assign(state, Object.fromEntries(Object.entries(final).filter(([key]) => ['x', 'y', 'scale', 'rotation'].includes(key))));
        renderTransform(element, state);
        Object.entries(final).forEach(([key, value]) => {
          if (key === 'opacity') element.style.opacity = value;
          else if (!['x', 'y', 'scale', 'rotation'].includes(key)) element.style[key] = value;
        });
      });
    });

    if (typeof onComplete === 'function') window.setTimeout(onComplete, Number(duration) * 1000);
    return { kill() {} };
  }

  window.gsap = {
    to: (target, vars) => animate(target, vars),
    from: (target, vars) => animate(target, vars, true),
    getProperty: (target, key) => {
      const element = getTargets(target)[0];
      return element ? stateFor(element)[key] ?? getComputedStyle(element)[key] : 0;
    },
  };
})();
