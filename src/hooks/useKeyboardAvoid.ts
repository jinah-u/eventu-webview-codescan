import { useEffect, useState } from 'react';
import { PostMessageService } from 'services';
import { keyboardStore } from 'stores/keyboard.store';

export const useKeyboardAvoid = ({ isWebView, platform }: PostMessageService) => {
  const rootEl = document.getElementById('root')!;
  const [focusedEl, setFocusedEl] = useState<HTMLElement>(null);

  const keyboardHeight = keyboardStore(state => state.height);

  const lifterId = 'lifter-for-keyboard-avoid';
  const shouldWork = isWebView && platform.os === 'android';
  const isKeyboardShowing = keyboardHeight > 0;

  /**
   *
   */
  useEffect(() => {
    if (!shouldWork) return;

    const handleFocusEvent = (ev: FocusEvent) => {
      const _focusedEl = ev.target as HTMLElement;
      if (['INPUT', 'TEXTAREA'].includes(_focusedEl.tagName)) {
        setFocusedEl(_focusedEl);
      }
    };

    document.addEventListener('focusin', handleFocusEvent);
    return () => document.removeEventListener('focusin', handleFocusEvent);
  }, [setFocusedEl, shouldWork]);

  /**
   * HTML 하단에 OS 키보드만큼의 패딩 부여
   */
  useEffect(() => {
    if (!shouldWork) return;

    const rootEl = document.getElementById('root');
    const lifterEl = document.getElementById(lifterId);

    if (isKeyboardShowing) {
      if (!lifterEl) {
        const div = document.createElement('div');
        div.setAttribute('id', lifterId);
        div.setAttribute('style', `padding-bottom: ${keyboardHeight / 2}px`);
        rootEl.appendChild(div);
      }
    } else {
      if (lifterEl) {
        rootEl.removeChild(lifterEl);
      }
    }
  }, [keyboardHeight, shouldWork, isKeyboardShowing]);

  /**
   * 포커스된 요소의 스크롤 조정
   */
  useEffect(() => {
    if (!shouldWork) return;
    if (!focusedEl) return;

    const prettifyMarginOffset = 4; // 요소가 소프트 키보드 하단에 딱 붙지 않도록 마진 부여
    const distFromBottom =
      window.innerHeight - (focusedEl.getBoundingClientRect().bottom + prettifyMarginOffset);

    const diff = keyboardHeight - distFromBottom;
    if (diff <= 0) {
      return;
    }

    // 스크롤
    rootEl.scrollBy({
      top: diff,
      behavior: 'smooth',
    });
  }, [focusedEl, keyboardHeight, rootEl, shouldWork]);
};
