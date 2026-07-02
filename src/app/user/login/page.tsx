import { SEODATA } from "@constants/seoContants";
import LoginForm from "@src/components/Form/LoginForm";
import { Metadata } from "next";

const { description, title, ogImage, keywords } = SEODATA.login;
export const metadata: Metadata = {
	title,
	description,
	keywords,
	icons: ogImage,
	openGraph: { images: [{ url: ogImage ?? "" }] },
};

const page = () => <LoginForm />;

export default page;
