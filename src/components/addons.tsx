import { brand } from "@/config/brand";

export function Addons() {
  return (
    <div className="addons-block" id="addons" aria-labelledby="addons-heading">
      <p className="kicker">Add-ons</p>
      <h3 id="addons-heading">Extra rooms and tasks</h3>
      <p className="addons-lead">
        Add any of these to a package. Organization visits can also be quoted on their own.
      </p>
      <ul className="addon-list">
        {brand.addons.map((item) => (
          <li key={item.id}>
            <span>{item.title}</span>
            <strong>{item.price}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}
