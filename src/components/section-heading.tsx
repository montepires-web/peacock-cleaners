type SectionHeadingProps = {
  id: string;
  kicker: string;
  title: string;
  lead?: string;
};

export function SectionHeading({ id, kicker, title, lead }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <p className="kicker">{kicker}</p>
      <h2 id={id}>{title}</h2>
      {lead ? <p className="section-lead">{lead}</p> : null}
    </div>
  );
}
