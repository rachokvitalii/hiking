import Link from "next/link"
import { TentTree } from "lucide-react"

export const Logo = () => {
  return (
    <Link href="/" className="flex items-center p-2">
      <TentTree width={40} height={40} />
    </Link>
  )
}