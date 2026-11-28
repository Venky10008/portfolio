import { useEffect, useRef } from "react"

const blobs = [
	{ x: -4, y: 0, cls: "top-0 -left-4 md:w-96 md:h-96 w-72 h-72 from-purple-500/40 md:from-purple-500/20" },
	{ x: -4, y: 0, cls: "top-0 -right-4 w-96 h-96 from-cyan-500/40 md:from-cyan-500/20 hidden sm:block" },
	{ x: 20, y: -8, cls: "-bottom-8 left-[-40%] md:left-20 w-96 h-96 from-blue-500/40 md:from-blue-500/20" },
	{ x: 20, y: -8, cls: "-bottom-10 right-20 w-96 h-96 from-blue-500/20 md:from-blue-500/10 hidden sm:block" },
]

const AnimatedBackground = () => {
	const blobRefs = useRef([])

	useEffect(() => {
		let ticking = false

		const update = () => {
			const scroll = window.pageYOffset
			blobRefs.current.forEach((blob, index) => {
				if (!blob) return
				const x = blobs[index].x + Math.sin(scroll / 1200 + index * 0.5) * 90
				const y = blobs[index].y + Math.cos(scroll / 1200 + index * 0.5) * 30
				blob.style.transform = `translate3d(${x}px, ${y}px, 0)`
			})
			ticking = false
		}

		const onScroll = () => {
			if (ticking) return
			ticking = true
			requestAnimationFrame(update)
		}

		update()
		window.addEventListener("scroll", onScroll, { passive: true })
		return () => window.removeEventListener("scroll", onScroll)
	}, [])

	return (
		<div className="fixed inset-0 pointer-events-none">
			<div className="absolute inset-0 overflow-hidden">
				{blobs.map((b, i) => (
					<div
						key={i}
						ref={(ref) => (blobRefs.current[i] = ref)}
						style={{ willChange: "transform", background: "radial-gradient(circle at center, var(--tw-gradient-from) 0%, transparent 70%)" }}
						className={`absolute rounded-full bg-gradient-to-b ${b.cls}`}></div>
				))}
			</div>
			<div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f10_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f10_1px,transparent_1px)] bg-[size:24px_24px]"></div>
		</div>
	)
}

export default AnimatedBackground
