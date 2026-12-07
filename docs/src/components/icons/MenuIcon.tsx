interface Props {
  open: boolean
}

export default function MenuIcon({ open }: Props) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      className="size-4 shrink-0"
    >
      {open ? (
        <path d="m4 4 8 8M12 4l-8 8" />
      ) : (
        <path d="M2.5 5.5h11M2.5 10.5h11" />
      )}
    </svg>
  )
}
