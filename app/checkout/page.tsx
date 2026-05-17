export default function CheckoutPage() {
  return (
    <div className="p-8">
      <h1>Checkout</h1>
      <form>
        <input type="email" data-testid="checkout-email-input" placeholder="Email" />
        <div data-testid="checkout-shipping-address">
          <input type="text" placeholder="Address" />
        </div>
        <button type="button" data-testid="checkout-submit-button">Submit Payment</button>
      </form>
    </div>
  )
}
