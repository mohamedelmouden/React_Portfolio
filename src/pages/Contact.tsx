import { Helmet } from "react-helmet-async";
export default function Contact() {
  return (
    <section>
      <Helmet>
        <title>Contact — Mon Portfolio</title>
        <meta
          name="description"
          content="Contactez Mohamed EL MOUDEN, développeur Full Stack."
        />
      </Helmet>
      <h2 className="text-2xl font-semibold">Contact</h2>
      <p className="text-muted-foreground mt-2">À compléter.</p>
    </section>
  );
}
