import PopularBrands from "./PopularBrands";
import SendPaymentGuarantee from "./SendPaymentGuarantee";
import FooterNavigator from "./FooterNavigator";
import FooterSocials from "./FooterSocials";
import FooterAbout from "./FooterAbout";
export default function Footer() {
  return (
    <footer>
      <div className="flex flex-col bg-white lg:bg-transparent ">
        <PopularBrands />
        <SendPaymentGuarantee />
        <FooterNavigator />
        <FooterSocials />
        <FooterAbout />
      </div>
    </footer>
  );
}
