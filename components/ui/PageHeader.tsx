import Pendant from "./Pendant";

/** The opening of an inner page: eyebrow, large title, short intro, and the pendant swash. */
export default function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="wrap grid justify-items-center pt-[clamp(48px,8vw,104px)] pb-[clamp(40px,6vw,72px)] text-center">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="h1 mt-3.5">{title}</h1>
      <Pendant draw className="mt-[22px] w-[150px]" />
      {intro && <p className="lede mx-auto mt-[22px]">{intro}</p>}
      {children}
    </header>
  );
}
