import ContactClient from "./ContactClient";

export const metadata = {
  title: "Contact EraOGames",
  description: "Contact EraOGames with game suggestions, bug reports, or general feedback.",
  alternates: {
    canonical: "/contact/",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
