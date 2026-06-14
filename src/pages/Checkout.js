import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Checkout.css';

const Checkout = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', pincode: '',
    cardNumber: '', cardName: '', expiry: '', cvv: '',
  });
  const [errors, setErrors] = useState({});

  const shipping = totalPrice >= 999 ? 0 : 99;
  const tax = Math.round(totalPrice * 0.18);
  const grandTotal = totalPrice + shipping + tax;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const validateStep1 = () => {
    const newErrors = {};
    if (!form.firstName.trim()) newErrors.firstName = 'Required';
    if (!form.lastName.trim()) newErrors.lastName = 'Required';
    if (!form.email.match(/^\S+@\S+\.\S+$/)) newErrors.email = 'Valid email required';
    if (!form.phone.match(/^\d{10}$/)) newErrors.phone = '10-digit number required';
    if (!form.address.trim()) newErrors.address = 'Required';
    if (!form.city.trim()) newErrors.city = 'Required';
    if (!form.pincode.match(/^\d{6}$/)) newErrors.pincode = '6-digit pincode required';
    return newErrors;
  };

  const validateStep2 = () => {
    const newErrors = {};
    if (!form.cardNumber.replace(/\s/g, '').match(/^\d{16}$/)) newErrors.cardNumber = 'Valid 16-digit card required';
    if (!form.cardName.trim()) newErrors.cardName = 'Required';
    if (!form.expiry.match(/^\d{2}\/\d{2}$/)) newErrors.expiry = 'MM/YY format required';
    if (!form.cvv.match(/^\d{3}$/)) newErrors.cvv = '3-digit CVV required';
    return newErrors;
  };

  const handleNext = () => {
    const errs = validateStep1();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setStep(2);
  };

  const handlePlaceOrder = () => {
    const errs = validateStep2();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setOrderPlaced(true);
    clearCart();
  };

  if (cart.length === 0 && !orderPlaced) {
    navigate('/cart');
    return null;
  }

  if (orderPlaced) {
    return (
      <div className="order-success container">
        <div className="success-icon">🎉</div>
        <h1>Order Placed!</h1>
        <p>Thank you, <strong>{form.firstName}</strong>! Your order has been confirmed.</p>
        <p className="order-id">Order ID: <strong>#SZ{Math.floor(Math.random() * 90000 + 10000)}</strong></p>
        <button onClick={() => navigate('/')} className="btn-home">Back to Home</button>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <h1>Checkout</h1>

        {/* Steps */}
        <div className="steps">
          <div className={`step ${step >= 1 ? 'active' : ''}`}><span>1</span> Shipping</div>
          <div className="step-line"></div>
          <div className={`step ${step >= 2 ? 'active' : ''}`}><span>2</span> Payment</div>
          <div className="step-line"></div>
          <div className={`step ${step >= 3 ? 'active' : ''}`}><span>3</span> Confirm</div>
        </div>

        <div className="checkout-layout">
          <div className="checkout-form">
            {step === 1 && (
              <div className="form-section">
                <h2>Shipping Information</h2>
                <div className="form-row">
                  <div className="form-group">
                    <label>First Name</label>
                    <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="John" />
                    {errors.firstName && <span className="error">{errors.firstName}</span>}
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Doe" />
                    {errors.lastName && <span className="error">{errors.lastName}</span>}
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Email</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="john@email.com" />
                    {errors.email && <span className="error">{errors.email}</span>}
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input name="phone" value={form.phone} onChange={handleChange} placeholder="9876543210" maxLength={10} />
                    {errors.phone && <span className="error">{errors.phone}</span>}
                  </div>
                </div>
                <div className="form-group">
                  <label>Address</label>
                  <input name="address" value={form.address} onChange={handleChange} placeholder="123, Main Street" />
                  {errors.address && <span className="error">{errors.address}</span>}
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>City</label>
                    <input name="city" value={form.city} onChange={handleChange} placeholder="Chennai" />
                    {errors.city && <span className="error">{errors.city}</span>}
                  </div>
                  <div className="form-group">
                    <label>Pincode</label>
                    <input name="pincode" value={form.pincode} onChange={handleChange} placeholder="600001" maxLength={6} />
                    {errors.pincode && <span className="error">{errors.pincode}</span>}
                  </div>
                </div>
                <button className="btn-next" onClick={handleNext}>Continue to Payment →</button>
              </div>
            )}

            {step === 2 && (
              <div className="form-section">
                <h2>Payment Details</h2>
                <div className="card-preview">
                  <div className="card-chip">💳</div>
                  <p className="card-num-display">{form.cardNumber || '•••• •••• •••• ••••'}</p>
                  <div className="card-bottom">
                    <span>{form.cardName || 'CARD HOLDER'}</span>
                    <span>{form.expiry || 'MM/YY'}</span>
                  </div>
                </div>
                <div className="form-group">
                  <label>Card Number</label>
                  <input name="cardNumber" value={form.cardNumber} onChange={handleChange} placeholder="1234 5678 9012 3456" maxLength={19} />
                  {errors.cardNumber && <span className="error">{errors.cardNumber}</span>}
                </div>
                <div className="form-group">
                  <label>Name on Card</label>
                  <input name="cardName" value={form.cardName} onChange={handleChange} placeholder="John Doe" />
                  {errors.cardName && <span className="error">{errors.cardName}</span>}
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Expiry Date</label>
                    <input name="expiry" value={form.expiry} onChange={handleChange} placeholder="MM/YY" maxLength={5} />
                    {errors.expiry && <span className="error">{errors.expiry}</span>}
                  </div>
                  <div className="form-group">
                    <label>CVV</label>
                    <input name="cvv" type="password" value={form.cvv} onChange={handleChange} placeholder="•••" maxLength={3} />
                    {errors.cvv && <span className="error">{errors.cvv}</span>}
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn-back-step" onClick={() => setStep(1)}>← Back</button>
                  <button className="btn-next" onClick={handlePlaceOrder}>Place Order 🎉</button>
                </div>
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="checkout-summary">
            <h2>Order Summary</h2>
            <div className="summary-items">
              {cart.map(item => (
                <div key={item.id} className="summary-item">
                  <img src={item.image} alt={item.name} />
                  <div>
                    <p>{item.name}</p>
                    <span>Qty: {item.quantity}</span>
                  </div>
                  <strong>₹{(item.price * item.quantity).toLocaleString()}</strong>
                </div>
              ))}
            </div>
            <div className="summary-totals">
              <div><span>Subtotal</span><span>₹{totalPrice.toLocaleString()}</span></div>
              <div><span>Shipping</span><span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span></div>
              <div><span>Tax (18%)</span><span>₹{tax.toLocaleString()}</span></div>
              <div className="grand-total"><span>Grand Total</span><span>₹{grandTotal.toLocaleString()}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
