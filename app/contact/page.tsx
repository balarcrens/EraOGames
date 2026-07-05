import ContactClient from "./ContactClient";

export const metadata = {
  title: "Contact Us - EraOGames | OG Era Games & Era of Games",
  description: "Have game submissions, general suggestions, or bug reports? Drop our support team a line here.",
  alternates: {
    canonical: "/contact/",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
