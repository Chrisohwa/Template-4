import { SEODATA } from "@constants/seoContants";
import RegisterForm from "@src/components/Form/RegisterForm";
import { Metadata } from "next";

const { description, title, ogImage, keywords } = SEODATA.register;
export const metadata: Metadata = {
	title,
	description,
	keywords,
	icons: ogImage,
	openGraph: { images: [{ url: ogImage ?? "" }] },
};

const page = () => <RegisterForm />;

export default page;
