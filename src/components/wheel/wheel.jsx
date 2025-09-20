import { useState } from 'react'
import styles from './Wheel.module.css'

const prizes = [
	{ name: '90%', deg: '44' },
	{ name: '111 FS', deg: '91' },
	{ name: '555 FS', deg: '136' },
	{ name: 'RESPIN', deg: '180' },
	{ name: '200%', deg: '225' },
	{ name: '25 FS', deg: '271' },
	{ name: 'RESPIN', deg: '317' },
	{ name: '75 FS', deg: '0' },
]
export default function Wheel() {
	const [spinning, setSpinning] = useState(false)
	const [spun, setSpun] = useState(false)
	const [showModal, setShowModal] = useState(false)

	const handleSpin = () => {
		if (spun) return
		setSpinning(true)

		setTimeout(() => {
			setSpun(true)
			setShowModal(true)
		}, 4000)
	}

	return (
		<>
			<div className={styles.container}>
				<div className={styles.border}>
					<img src='/select.png' alt='pointer' className={styles.select} />
					<div className={`${styles.wheel} ${spinning ? styles.spin : ''}`}>
						{prizes.map((prize, i) => (
							<div
								key={i}
								className={styles.label}
								style={{ transform: `rotate(${prize.deg}deg)` }}
							>
								{prize.name}
							</div>
						))}
					</div>
					<button
						className={styles.spinButton}
						onClick={handleSpin}
						disabled={spun}
					>
						SPIN
					</button>
					<img src='/foot.png' alt='foot' className={styles.foot} />
				</div>
			</div>
			{showModal && (
				<div className={styles.modal}>
					<div className={styles.modalContent}>
						<h2>Congrats!</h2>
						<img src='/modal.png' alt='trophy' />
						<p>
							YOU WON <br /> <span className={styles.fps}>555 FPS</span>
						</p>
						<a href='https://example.com' className={styles.modalBtn}>
							Grab It Now
						</a>
					</div>
				</div>
			)}
		</>
	)
}
