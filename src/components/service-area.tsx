import { brand } from "@/config/brand";
import { SectionHeading } from "@/components/section-heading";

export function ServiceArea() {
  return (
    <section className="section band-sky" id="area" aria-labelledby="area-heading">
      <div className="wrap">
        <SectionHeading
          id="area-heading"
          kicker="Service area"
          title={brand.homeBase}
          lead="We clean in Lynchburg and the nearby towns listed here. If you are just outside that list, choose Other on the form and tell us the town."
        />
        <ul className="towns">
          {brand.towns.map((town) => (
            <li key={town}>{town}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
