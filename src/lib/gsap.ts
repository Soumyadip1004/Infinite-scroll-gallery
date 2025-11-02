/** biome-ignore-all lint/suspicious/noAssignInExpressions: The assignment should not be in an expression. */
import gsap from 'gsap';

export function buildSeamlessLoop(items: HTMLElement[], spacing: number) {
  let overlap = Math.ceil((1 / spacing) * 2),
    startTime = items.length * spacing + 0.5,
    loopTime = (items.length + overlap) * spacing + 1,
    rawSequence = gsap.timeline({ paused: true }),
    seamlessLoop = gsap.timeline({
      paused: true,
      repeat: -1,
      onRepeat() {
        this._time === this._dur && (this._tTime += this._dur - 0.05);
      },
    }),
    l = items.length + overlap * 2,
    time = 0,
    i: number,
    index: number,
    item: HTMLElement;

  gsap.set(items, { yPercent: 400, opacity: 1, scale: 0 });

  for (i = 0; i < l; i++) {
    index = i % items.length;
    item = items[index];
    time = i * spacing;
    rawSequence
      .fromTo(
        item,
        { scale: 0, opacity: 1 },
        {
          scale: 1,
          opacity: 1,

          zIndex: 100,
          duration: 0.5,
          yoyo: true,
          repeat: 1,
          ease: 'power1.in',
          immediateRender: false,
        },
        time,
      )
      .fromTo(
        item,
        { yPercent: 300 },
        {
          yPercent: -200,
          duration: 1,
          ease: 'none',
          immediateRender: false,
        },
        time,
      );
    i <= items.length && seamlessLoop.add('label' + i, time);
  }

  rawSequence.time(startTime);
  seamlessLoop
    .to(rawSequence, {
      time: loopTime,
      duration: loopTime - startTime,
      ease: 'none',
    })
    .fromTo(
      rawSequence,
      { time: overlap * spacing + 1 },
      {
        time: startTime,
        duration: startTime - (overlap * spacing + 1),
        immediateRender: false,
        ease: 'none',
      },
    );
  return seamlessLoop;
}
