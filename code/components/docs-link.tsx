import Link from "next/link"

export function DocsLink() {
  return (
    <Link href="/docs" className="text-primary hover:text-accent transition-colors font-semibold">
      Documentation
    </Link>
  )
}
