import { CSSProperties } from 'react'

export const generatePostsStyles = {
  container: (isFullScreen: boolean): CSSProperties => ({
    position: isFullScreen ? 'fixed' as const : 'relative' as const,
    top: isFullScreen ? '0' : 'auto',
    left: isFullScreen ? '0' : 'auto',
    right: isFullScreen ? '0' : 'auto',
    bottom: isFullScreen ? '0' : 'auto',
    zIndex: isFullScreen ? 9999 : 'auto',
    background: 'var(--card-bg-color)',
    padding: isFullScreen ? '24px' : '0',
    overflow: 'auto',
    height: isFullScreen ? '100vh' : 'auto'
  }),

  tableHeader: (isFullScreen: boolean): CSSProperties => ({
    borderBottom: '1px solid var(--card-border-color)',
    position: 'sticky' as const,
    top: isFullScreen ? '24px' : '0',
    background: 'var(--card-bg-color)',
    zIndex: 1000,
    padding: '12px',
    marginBottom: '16px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  }),

  postRow: {
    padding: '12px',
    borderRadius: '4px',
    background: 'var(--card-code-bg-color)',
    marginBottom: '8px'
  } as CSSProperties,

  postStack: {
    marginTop: '16px',
    paddingBottom: '24px'
  } as CSSProperties,

  select: {
    background: 'var(--card-code-bg-color)',
    color: 'var(--card-fg-color)',
    border: '1px solid var(--card-border-color)',
    borderRadius: '4px',
    padding: '6px',
    width: '100%'
  } as CSSProperties,

  imageContainer: {
    position: 'relative' as const,
    width: '100%',
    minHeight: '100px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid var(--card-border-color)',
    borderRadius: '4px',
    overflow: 'hidden'
  } as CSSProperties,

  image: {
    width: '100%',
    height: '100px',
    objectFit: 'cover' as const,
    borderRadius: '4px',
    display: 'block'
  } as CSSProperties
} as const; 