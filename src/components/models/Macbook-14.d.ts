import type {JSX} from 'react';

interface Macbook14Props {
	scale: number;
}

declare module './Macbook-14' {
	const MacbookModel14: (props: Macbook14Props) => JSX.Element;
	export default MacbookModel14;
}
