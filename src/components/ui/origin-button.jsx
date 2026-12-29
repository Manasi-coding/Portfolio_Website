import { forwardRef, isValidElement, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

const FILL_DURATION = 0.5;
const FILL_EASE = [0.16, 1, 0.3, 1];

function readThemeColor(name, fallback) {
  if (typeof document === 'undefined') return fallback;
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
}

function getCoverDiameter(width, height, x, y) {
  return Math.ceil(
    2 *
      Math.max(
        Math.hypot(x, y),
        Math.hypot(width - x, y),
        Math.hypot(x, height - y),
        Math.hypot(width - x, height - y),
      ),
  );
}

function assignRef(ref, value) {
  if (typeof ref === 'function') {
    ref(value);
    return;
  }

  if (ref) {
    ref.current = value;
  }
}

function hasTextContent(node) {
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node).trim().length > 0;
  }

  if (Array.isArray(node)) {
    return node.some(hasTextContent);
  }

  if (isValidElement(node)) {
    return hasTextContent(node.props.children);
  }

  return false;
}

export const OriginButton = forwardRef(function OriginButton(
  {
    children,
    className,
    disabled = false,
    loading = false,
    href,
    type = 'button',
    onBlur,
    onClick,
    onFocus,
    onKeyDown,
    onKeyUp,
    onPointerCancel,
    onPointerDown,
    onPointerEnter,
    onPointerLeave,
    onPointerUp,
    ...rest
  },
  ref,
) {
  const buttonRef = useRef(null);
  const isDisabled = Boolean(disabled || loading);
  const [hovered, setHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const [coverSize, setCoverSize] = useState(0);

  const ariaLabel = rest['aria-label'];
  const ariaLabelledBy = rest['aria-labelledby'];

  useEffect(() => {
    if (process.env.NODE_ENV === 'production') {
      return;
    }

    if (hasTextContent(children) || ariaLabel?.trim() || ariaLabelledBy?.trim()) {
      return;
    }

    console.warn(
      'OriginButton: provide visible label text or aria-label / aria-labelledby so the control has an accessible name.',
    );
  }, [ariaLabel, ariaLabelledBy, children]);

  const updateOrigin = useCallback((x, y) => {
    const node = buttonRef.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    setOrigin({ x, y });
    setCoverSize(getCoverDiameter(rect.width, rect.height, x, y));
  }, []);

  const updateOriginFromPointer = useCallback(
    (event) => {
      const rect = event.currentTarget.getBoundingClientRect();
      updateOrigin(event.clientX - rect.left, event.clientY - rect.top);
    },
    [updateOrigin],
  );

  const updateOriginFromCenter = useCallback(() => {
    const node = buttonRef.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    updateOrigin(rect.width / 2, rect.height / 2);
  }, [updateOrigin]);

  const showFill = !isDisabled && (hovered || isPressed);

  useLayoutEffect(() => {
    const node = buttonRef.current;
    if (!(node && showFill)) return;

    const measure = () => {
      const rect = node.getBoundingClientRect();
      setCoverSize(getCoverDiameter(rect.width, rect.height, origin.x, origin.y));
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(node);

    const fonts = document.fonts;
    if (fonts?.ready) {
      fonts.ready.then(measure).catch(() => undefined);
    }

    return () => observer.disconnect();
  }, [showFill, origin.x, origin.y]);

  const fillTransition = { duration: FILL_DURATION, ease: FILL_EASE };
  // The fill's own gold color is solid from its very first visible frame, and it grows fast
  // (its ease-out curve covers most of the button within ~150ms). So the text needs to flip
  // dark just as fast, right as the fill starts arriving — not gradually alongside it — or
  // gold text sits unreadable on top of an already-mostly-gold circle for most of the hover.
  const colorTransition = { duration: 0.08 };

  const restColor = useMemo(() => readThemeColor('--accent', '#bb9457'), []);
  const activeColor = useMemo(() => readThemeColor('--bg-primary', '#0b0b0b'), []);

  const setMergedRef = useCallback(
    (node) => {
      buttonRef.current = node;
      assignRef(ref, node);
    },
    [ref],
  );

  const rootClassName = cn('origin-button', className);

  const sharedProps = {
    ...rest,
    animate: { color: showFill ? activeColor : restColor },
    'aria-busy': loading || undefined,
    className: rootClassName,
    'data-pressed': isPressed ? 'true' : 'false',
    onBlur: (event) => {
      onBlur?.(event);
      setIsPressed(false);
      if (!event.defaultPrevented) {
        setHovered(false);
      }
    },
    onClick,
    onFocus: (event) => {
      onFocus?.(event);
      if (isDisabled || event.defaultPrevented) return;
      if (event.currentTarget.matches(':focus-visible')) {
        updateOriginFromCenter();
        setHovered(true);
      }
    },
    onKeyDown: (event) => {
      onKeyDown?.(event);

      if (event.defaultPrevented || isDisabled || event.repeat) {
        return;
      }

      const isSpace = event.key === ' ';
      const isEnter = event.key === 'Enter';
      if (!isSpace && !isEnter) return;

      // A native <a> only ever activates on Enter, not Space, so don't hijack
      // Space's default page-scroll behavior on a link that won't actually fire from it.
      if (isSpace && href) return;

      if (isSpace) {
        event.preventDefault();
      }

      updateOriginFromCenter();
      setIsPressed(true);
      setHovered(true);
    },
    onKeyUp: (event) => {
      onKeyUp?.(event);

      if (event.key === ' ' || event.key === 'Enter') {
        setIsPressed(false);
        if (!event.currentTarget.matches(':focus-visible')) {
          setHovered(false);
        }
      }
    },
    onPointerCancel: (event) => {
      onPointerCancel?.(event);
      setIsPressed(false);
    },
    onPointerDown: (event) => {
      onPointerDown?.(event);

      if (event.defaultPrevented || isDisabled || event.button !== 0) {
        return;
      }

      updateOriginFromPointer(event);
      setIsPressed(true);
      setHovered(true);
    },
    onPointerEnter: (event) => {
      onPointerEnter?.(event);
      if (isDisabled || event.defaultPrevented) return;
      updateOriginFromPointer(event);
      setHovered(true);
    },
    onPointerLeave: (event) => {
      onPointerLeave?.(event);
      setHovered(false);
      setIsPressed(false);
    },
    onPointerUp: (event) => {
      onPointerUp?.(event);
      setIsPressed(false);
    },
    ref: setMergedRef,
    transition: { color: colorTransition },
    whileTap: isDisabled ? undefined : { scale: 0.985 },
  };

  const fill = (
    <motion.span
      animate={{ scale: showFill && coverSize > 0 ? 1 : 0 }}
      aria-hidden="true"
      className="origin-button-fill"
      initial={false}
      style={{
        height: coverSize,
        left: origin.x,
        top: origin.y,
        width: coverSize,
        x: '-50%',
        y: '-50%',
      }}
      transition={fillTransition}
    />
  );

  const label = <span className="origin-button-label">{children}</span>;

  if (href && !isDisabled) {
    return (
      <motion.a href={href} {...sharedProps}>
        {fill}
        {label}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} disabled={isDisabled} {...sharedProps}>
      {fill}
      {label}
    </motion.button>
  );
});
OriginButton.displayName = 'OriginButton';
