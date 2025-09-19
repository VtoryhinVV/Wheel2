import { useState } from 'react'
import styles from './Wheel.module.css'

const prizes = [
	{ name: '90%', deg: '23' },
	{ name: '111 FS', deg: '68' },
	{ name: '555 FS', deg: '112' },
	{ name: 'RESPIN', deg: '157' },
	{ name: '200%', deg: '204' },
	{ name: '25 FS', deg: '249' },
	{ name: 'RESPIN', deg: '293' },
	{ name: '75 FS', deg: '339' },
]
export default function Wheel({ show, setShow }) {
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
					<img src='/border.png' alt='border' className={styles.borderImg} />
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
						<button
							className={styles.spinButton}
							onClick={handleSpin}
							disabled={spun}
						>
							SPIN
						</button>
					</div>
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
