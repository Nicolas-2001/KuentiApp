import "./Logo.css";

export default function Logo({ className = "" }) {
	return (
		<svg
			className={`logo ${className}`.trim()}
			viewBox="0 0 93 24"
			role="img"
			aria-label="Kuenti"
			xmlns="http://www.w3.org/2000/svg"
		>
			<path
				className="logo__mark"
				d="M2.15 10.45Q2.45 7.75 5.15 6.95L15.6 3.85L11.65 17.2L4.35 19.45Q2.15 20.1 2.15 17.8Z"
				fillRule="evenodd"
			/>
			<path
				className="logo__mark-accent"
				d="M18.75 3.5L20.5 3Q22.05 2.55 22.05 4.5V11.4Q22.05 14.05 19.7 14.75L15 16.15Z"
				fillRule="evenodd"
			/>
			<g className="logo__text" transform="translate(28 0)">
				<path
					d="M62 0V720H192V0ZM156 374 497 720H672L317 374ZM513 0 154 374H317L692 0Z"
					transform="translate(0 18.4) scale(0.02 -0.02)"
				/>
				<path
					d="M232 -10Q179 -10 140.5 12.5Q102 35 81.5 74Q61 113 61 162V510H187V188Q187 141 210.5 117Q234 93 277 93Q316 93 345.5 111Q375 129 392.5 161.5Q410 194 410 235L423 113Q398 57 348.5 23.5Q299 -10 232 -10ZM414 0V120H410V510H537V0Z"
					transform="translate(13.86 18.4) scale(0.02 -0.02)"
				/>
				<path
					d="M296 -10Q215 -10 154.5 24Q94 58 60.5 118Q27 178 27 256Q27 334 60.5 393.5Q94 453 154 486.5Q214 520 294 520Q370 520 426 488.5Q482 457 513 400Q544 343 544 267Q544 253 543 241Q542 229 540 217H105V305H443L417 281Q417 353 384 389Q351 425 292 425Q228 425 190.5 381Q153 337 153 254Q153 172 190.5 128.5Q228 85 297 85Q337 85 367 100Q397 115 411 146H530Q505 74 445.5 32Q386 -10 296 -10Z"
					transform="translate(25.56 18.4) scale(0.02 -0.02)"
				/>
				<path
					d="M67 0V510H190V390H193V0ZM425 0V322Q425 369 401 393Q377 417 331 417Q291 417 259.5 399Q228 381 210.5 349Q193 317 193 275L180 397Q206 453 256 486.5Q306 520 376 520Q459 520 505.5 473Q552 426 552 348V0Z"
					transform="translate(36.6 18.4) scale(0.02 -0.02)"
				/>
				<path
					d="M296 -10Q202 -10 157.5 34.5Q113 79 113 168V626L240 673V165Q240 128 260 110Q280 92 323 92Q340 92 353.5 94.5Q367 97 379 101V3Q367 -3 345 -6.5Q323 -10 296 -10ZM15 411V510H379V411Z"
					transform="translate(48.46 18.4) scale(0.02 -0.02)"
				/>
				<path d="M57.9 8.2H60.12V18.4H57.9Z" fillRule="evenodd" />
				<circle cx="59.01" cy="5.12" r="1.28" />
			</g>
		</svg>
	);
}
