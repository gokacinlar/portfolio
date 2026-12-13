import type * as bootstrap from "bootstrap";

declare global {
	interface Window {
		bootstrap: typeof bootstrap;
	}
}

type GenericString = {
	[key: string]: string;
};

type PromoCardData = {
	postName: string;
	postDesc: string;
	postImgSrc: string;
	postLangType: string;
	postLangTypeImgSrc: string;
	projectLink: string;
};

type PromoSkills = {
	skillName: string;
	skillLogoSrc: string;
	skillAnchor: string;
};

type PromoSocials = {
	socialName: string;
	socialClass: string;
	socialLink: string;
};

type HTMXOptions = {
	hxget: string;
	hxtrigger: "click" | "change" | "mouseover";
	hxswap:
		| "innerHTML transition:true"
		| "outerHTML"
		| "beforebegin"
		| "afterbegin"
		| "beforeend"
		| "afterend";
	hxpushurl: boolean;
	hxtarget?: string;
};

type Education = {
	institution: string;
	field: string;
	degree: string;
};

type NavLink = {
	id: string;
	icon: string;
	label: string;
};

type TableRow = string[];

type NonceElement = HTMLScriptElement | HTMLStyleElement;

export type {
	Education,
	GenericString,
	HTMXOptions,
	NavLink,
	NonceElement,
	PromoCardData,
	PromoSkills,
	PromoSocials,
	TableRow,
};
