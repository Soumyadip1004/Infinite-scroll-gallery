'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import Image from 'next/image';
import { scrollImages } from '@/constants/images';
import { buildSeamlessLoop } from '@/lib/gsap';

gsap.registerPlugin(ScrollTrigger);

export default function InfiniteScroll() {
  useGSAP(() => {
    let iteration = 0;
    const spacing = 0.05;
    const images = gsap.utils.toArray<HTMLElement>('.image');
    const seamlessLoop = buildSeamlessLoop(images, spacing);
    const snap = gsap.utils.snap(spacing);
    const scrub = gsap.to(seamlessLoop, {
      totalTime: 0,
      duration: 0.5,
      ease: 'power3',
      paused: true,
    });

    ScrollTrigger.create({
      start: 0,
      onUpdate(self) {
        const trigger = self as ScrollTrigger & { wrapping: boolean };

        if (
          trigger.progress === 1 &&
          trigger.direction > 0 &&
          !trigger.wrapping
        ) {
          wrapForward(trigger);
        } else if (
          trigger.progress < 1e-5 &&
          trigger.direction < 0 &&
          !trigger.wrapping
        ) {
          wrapBackward(trigger);
        } else {
          scrub.vars.totalTime = snap(
            (iteration + self.progress) * seamlessLoop.duration(),
          );
          scrub.invalidate().restart();
          trigger.wrapping = false;
        }
      },
      end: '+=3000',
      pin: '.gallery',
    });

    function wrapForward(trigger: ScrollTrigger & { wrapping: boolean }) {
      iteration++;
      trigger.wrapping = true;
      trigger.scroll(trigger.start + 1);
    }

    function wrapBackward(trigger: ScrollTrigger & { wrapping: boolean }) {
      iteration--;
      if (iteration < 0) {
        iteration = 9;
        seamlessLoop.totalTime(
          seamlessLoop.totalTime() + seamlessLoop.duration() * 10,
        );
        scrub.pause();
      }
      trigger.wrapping = true;
      trigger.scroll(trigger.end - 1);
    }
  });

  return (
    <section className='container mx-auto'>
      <div className='gallery container absolute h-screen overflow-hidden'>
        <div className='-translate-1/2 absolute top-[75%] left-1/2 h-[50vh] w-full'>
          {Array.from({ length: 2 }, () => scrollImages)
            .flat()
            .map((image, i) => (
              <Image
                src={image}
                key={`image-${i}`}
                alt={`image-${i}`}
                width={1500}
                height={1500}
                className='image absolute top-0 left-0 aspect-video w-full rounded-lg object-cover'
              />
            ))}
        </div>
      </div>
    </section>
  );
}
