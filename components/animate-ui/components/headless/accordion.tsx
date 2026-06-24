'use client';
import React, { createContext, useContext, useState, useId } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/* ── Root context ──────────────────────────────────────────────────── */
interface RootCtx { openId: string | null; setOpenId: (id: string | null) => void }
const RootCtx = createContext<RootCtx>({ openId: null, setOpenId: () => {} });

/* ── Item context ──────────────────────────────────────────────────── */
interface ItemCtx { isOpen: boolean; toggle: () => void }
const ItemCtx = createContext<ItemCtx>({ isOpen: false, toggle: () => {} });

/* ── Accordion ─────────────────────────────────────────────────────── */
export function Accordion({
  children,
  className = '',
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [openId, setOpenId] = useState<string | null>(null);
  return (
    <RootCtx.Provider value={{ openId, setOpenId }}>
      <div className={className} style={style}>{children}</div>
    </RootCtx.Provider>
  );
}

/* ── AccordionItem ─────────────────────────────────────────────────── */
export function AccordionItem({
  children,
  className = '',
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const id = useId();
  const { openId, setOpenId } = useContext(RootCtx);
  const isOpen = openId === id;
  const toggle = () => setOpenId(isOpen ? null : id);
  return (
    <ItemCtx.Provider value={{ isOpen, toggle }}>
      <div className={className} style={style}>{children}</div>
    </ItemCtx.Provider>
  );
}

/* ── AccordionButton ───────────────────────────────────────────────── */
export function AccordionButton({
  children,
  showArrow = true,
  className = '',
  style,
}: {
  children: React.ReactNode;
  showArrow?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const { isOpen, toggle } = useContext(ItemCtx);
  return (
    <button
      type="button"
      onClick={toggle}
      className={className}
      style={{
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        ...style,
      }}
    >
      <span style={{ flex: 1, textAlign: 'left' }}>{children}</span>
      {showArrow && (
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
          style={{ display: 'inline-block', lineHeight: 1, fontSize: '20px', flexShrink: 0, color: '#C8A84B' }}
        >
          +
        </motion.span>
      )}
    </button>
  );
}

/* ── AccordionPanel ────────────────────────────────────────────────── */
export function AccordionPanel({
  children,
  keepRendered = false,
  className = '',
  style,
}: {
  children: React.ReactNode;
  keepRendered?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const { isOpen } = useContext(ItemCtx);

  if (keepRendered) {
    return (
      <motion.div
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
        style={{ overflow: 'hidden', ...style }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          key="panel"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
          style={{ overflow: 'hidden', ...style }}
          className={className}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
