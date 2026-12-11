export interface MacbookStore {
	color: string;
	setColor: (color: string) => void;
	scale: number;
	setScale: (scale: number) => void;
	texture: string;
	setTexture: (texture: string) => void;
	reset: () => void;
}

export interface ProductViewerProps {
	color: string;
	setColor: (color: string) => void;
	scale: number;
	setScale: (scale: number) => void;
}

export interface ModelSwitcherProps {
	scale: number;
	isMobile: boolean;
}

export interface ControlsConfig {
	snap: boolean;
	speed: number;
	zoom: number;
	polar?: [number, number];
	azimuth: [number, number];
	config: {
		mass: number;
		tension: number;
		friction: number;
	};
}

export interface ImagePosition {
	id: string;
	left?: number;
	right?: number;
	bottom?: number;
	transform?: string;
}

export interface FooterLinkProps {
	label: string;
	link: string;
}
