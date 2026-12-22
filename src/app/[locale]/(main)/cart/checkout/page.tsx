import CheckoutContent from './_components/checkout-content';

export default function Page() {
  return (
    <div className="checkout-page mb-16">
      <div className="container mx-auto mt-6 px-0 md:mt-16 md:px-5">
        {/* CheckoutContent - Create this Component to prevent make route client side */}
        <CheckoutContent />
      </div>
    </div>
  );
}
