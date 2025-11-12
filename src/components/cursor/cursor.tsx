"use client";

import React, { useEffect, useRef } from 'react';
import './CursorEffect.css'

export const CursorEffect: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
  const cursor = cursorRef.current;
  const cursorDot = cursorDotRef.current;

  if (!cursor || !cursorDot) return;

  const onMouseMove = (e: MouseEvent) => {
    const { clientX, clientY } = e;
    cursor.style.left = `${clientX}px`;
    cursor.style.top = `${clientY}px`;
    cursor.style.opacity = '1';

    setTimeout(() => {
      cursorDot.style.left = `${clientX}px`;
      cursorDot.style.top = `${clientY}px`;
      cursorDot.style.opacity = '1';
    }, 50);
  };

  const onMouseLeave = () => {
    cursor.style.opacity = '0';
    cursorDot.style.opacity = '0';
  };

  const onMouseEnter = () => {
    cursor.style.opacity = '1';
    cursorDot.style.opacity = '1';
  };

  const handleInteractiveHoverIn = () => {
    cursor.classList.add('cursor-active');
    cursorDot.classList.add('cursor-dot-active');
    cursor.style.animation = 'hoverBounce 0.3s ease-out';
    cursorDot.style.animation = 'hoverBounceDot 0.3s ease-out';
  };

  const handleInteractiveHoverOut = () => {
    cursor.classList.remove('cursor-active');
    cursorDot.classList.remove('cursor-dot-active');
    cursor.style.animation = '';
    cursorDot.style.animation = '';
  };

  // Attach with delegation (new safe method)
  const delegateHover = (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('a, button, .interactive-card, .dish-card')) {
      handleInteractiveHoverIn();
    }
  };

  const delegateUnhover = (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('a, button, .interactive-card, .dish-card')) {
      handleInteractiveHoverOut();
    }
  };

  document.addEventListener('mousemove', onMouseMove);
  document.addEventListener('mouseleave', onMouseLeave);
  document.addEventListener('mouseenter', onMouseEnter);

  // Delegate hover to the document (this is the key change)
  document.addEventListener('mouseover', delegateHover);
  document.addEventListener('mouseout', delegateUnhover);

  return () => {
    document.removeEventListener('mousemove', onMouseMove);
    document.removeEventListener('mouseleave', onMouseLeave);
    document.removeEventListener('mouseenter', onMouseEnter);

    document.removeEventListener('mouseover', delegateHover);
    document.removeEventListener('mouseout', delegateUnhover);
  };
}, []);


  return (
    <>
      <div ref={cursorRef} className="custom-cursor"></div>
      <div ref={cursorDotRef} className="cursor-dot"></div>
    </>
  );
};