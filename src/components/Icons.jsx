const base = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export function Icon({ name, size = 20, className = '', filled = false }) {
  const paths = {
    cart: (
      <>
        <circle cx="9" cy="20" r="1.5" />
        <circle cx="18" cy="20" r="1.5" />
        <path d="M2.5 3.5h2l2.2 11.2a1.5 1.5 0 0 0 1.5 1.2h9.1a1.5 1.5 0 0 0 1.5-1.2l1.7-7.7H6" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.8-3.8" />
      </>
    ),
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />,
    star: <path d="m12 2.8 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.2 6.3 20.3l1.1-6.3-4.6-4.5 6.4-.9L12 2.8Z" />,
    flame: <path d="M12 22c4 0 7-2.8 7-6.8 0-3.4-2-5.7-3.4-7.4-.4 1.6-1.4 2.6-2.5 3.1C13.4 8.4 12.7 5.6 11 3 9.6 5.8 5 9.4 5 15.2 5 19.2 8 22 12 22Z" />,
    close: <path d="M18 6 6 18M6 6l12 12" />,
    plus: <path d="M12 5v14M5 12h14" />,
    minus: <path d="M5 12h14" />,
    trash: (
      <>
        <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" />
        <path d="M10 11v5M14 11v5" />
      </>
    ),
    mapPin: (
      <>
        <path d="M20 10c0 5.5-8 12-8 12S4 15.5 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 2" />
      </>
    ),
    phone: (
      <path d="M21 16.4v2.6a2 2 0 0 1-2.2 2A17.8 17.8 0 0 1 3 5.2 2 2 0 0 1 5 3h2.6a2 2 0 0 1 2 1.7l.4 2.7a2 2 0 0 1-.6 1.8L8 10.4a14 14 0 0 0 5.6 5.6l1.2-1.4a2 2 0 0 1 1.8-.6l2.7.4a2 2 0 0 1 1.7 2Z" />
    ),
    check: <path d="m4 12.5 5 5L20 6.5" />,
    arrowRight: <path d="M4 12h16m-6-6 6 6-6 6" />,
    arrowLeft: <path d="M20 12H4m6-6-6 6 6 6" />,
    leaf: (
      <>
        <path d="M20 4C10 4 4 9 4 16a4 4 0 0 0 4 4c7 0 12-6 12-16Z" />
        <path d="M4 20c3-5 7-8 12-11" />
      </>
    ),
    bike: (
      <>
        <circle cx="5.5" cy="17" r="3.5" />
        <circle cx="18.5" cy="17" r="3.5" />
        <path d="M5.5 17 9 9h5l4.5 8M9 9l-1.5-3H5M14 9l2 4h3.5" />
      </>
    ),
    bag: (
      <>
        <path d="M4 8h16l-1.2 12H5.2L4 8Z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </>
    ),
    receipt: (
      <>
        <path d="M5 3h14v18l-2.5-1.5L14 21l-2-1.5L10 21l-2.5-1.5L5 21V3Z" />
        <path d="M9 8h6M9 12h6M9 16h3" />
      </>
    ),
    sparkle: (
      <path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2ZM19 17l.7 2.3L22 20l-2.3.7L19 23l-.7-2.3L16 20l2.3-.7L19 17Z" />
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    tag: (
      <>
        <path d="M3 12V4h8l9 9-8 8-9-9Z" />
        <circle cx="7.5" cy="7.5" r="1.2" fill="currentColor" stroke="none" />
      </>
    ),
    utensils: (
      <>
        <path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v18M17 3c-1.8 1.2-2.5 3.8-2.5 6.5S15.2 14 17 14v7" />
      </>
    ),
  }

  return (
    <svg
      {...base}
      width={size}
      height={size}
      className={className}
      fill={filled ? 'currentColor' : 'none'}
    >
      {paths[name] || null}
    </svg>
  )
}
