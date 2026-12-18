import Link from "next/link"

const Navbar = () => {
  return (
    <main className="flex flex-row justify-center gap-4 text-lg py-4">
        <Link href='/gallery/'>Normal</Link>
        <Link href='/gallery/blurry'>Blurry</Link>
        <Link href='/gallery/grayscale'>Grayscale</Link>
    </main>
  )
}

export default Navbar