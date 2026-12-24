import {
  brand,
  communityDiscountDetail,
  recurringDiscountLabel,
  referralDetail,
  referralOfferLine,
} from "@/config/brand";

export function Savings() {
  return (
    <div className="savings-block" id="savings" aria-labelledby="savings-heading">
      <p className="kicker">Savings</p>
      <h3 id="savings-heading">Ways to save</h3>
      <p className="discount-note">
        <strong>{brand.communityDiscount.title}:</strong> {communityDiscountDetail()}
      </p>
      <div className="savings-recurring">
        <p className="includes-lead">{brand.recurringDiscounts.title}</p>
        <p className="savings-lead">{brand.recurringDiscounts.lead}</p>
        <ul className="savings-pills">
          {brand.recurringDiscounts.items.map((item) => (
            <li key={item.id}>{recurringDiscountLabel(item)}</li>
          ))}
        </ul>
      </div>
      <div className="referral-callout">
        <p className="kicker">{brand.referralProgram.title}</p>
        <p className="referral-offer">{referralOfferLine()}</p>
        <p>{referralDetail()}</p>
      </div>
    </div>
  );
}
