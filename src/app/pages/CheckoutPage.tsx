import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { ArrowLeft, CreditCard, Truck, MapPin, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';

export default function CheckoutPage() {
  const { items, getTotalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    province: '',
    district: '',
    zipcode: '',
    paymentMethod: 'credit-card',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      clearCart();
      navigate('/profile');
      alert('สั่งซื้อสำเร็จ! ขอบคุณที่ใช้บริการ');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="bg-background min-h-screen pb-24">
      {/* Header */}
      <div className="bg-white border-b border-border sticky top-16 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3 mb-4">
            <Link to="/cart" className="text-foreground hover:text-primary transition">
              <ArrowLeft className="w-6 h-6" />
            </Link>
            <h1 className="text-2xl">ชำระเงิน</h1>
          </div>

          {/* Steps */}
          <div className="flex items-center justify-between max-w-2xl mx-auto">
            {[
              { num: 1, label: 'ข้อมูลจัดส่ง', icon: MapPin },
              { num: 2, label: 'วิธีชำระเงิน', icon: CreditCard },
              { num: 3, label: 'ยืนยันคำสั่งซื้อ', icon: CheckCircle },
            ].map(({ num, label, icon: Icon }) => (
              <div key={num} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition ${
                      step >= num ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className={`text-sm hidden md:block ${step >= num ? 'text-primary' : 'text-muted-foreground'}`}>
                    {label}
                  </span>
                </div>
                {num < 3 && (
                  <div className={`h-1 flex-1 ${step > num ? 'bg-primary' : 'bg-muted'} transition`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <form onSubmit={handleSubmit}>
          {/* Step 1: Shipping Info */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl p-6 md:p-8 shadow-lg"
            >
              <h2 className="text-2xl mb-6">ข้อมูลการจัดส่ง</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-2">ชื่อ-นามสกุล *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-border focus:border-primary focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-2">เบอร์โทรศัพท์ *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-border focus:border-primary focus:outline-none"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block mb-2">อีเมล *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-border focus:border-primary focus:outline-none"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block mb-2">ที่อยู่ *</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-border focus:border-primary focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-2">จังหวัด *</label>
                  <input
                    type="text"
                    name="province"
                    value={formData.province}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-border focus:border-primary focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-2">เขต/อำเภอ *</label>
                  <input
                    type="text"
                    name="district"
                    value={formData.district}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-border focus:border-primary focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-2">รหัสไปรษณีย์ *</label>
                  <input
                    type="text"
                    name="zipcode"
                    value={formData.zipcode}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-border focus:border-primary focus:outline-none"
                    required
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 2: Payment Method */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl p-6 md:p-8 shadow-lg"
            >
              <h2 className="text-2xl mb-6">วิธีการชำระเงิน</h2>
              <div className="space-y-4">
                <label className="flex items-center gap-4 p-4 border-2 border-border rounded-xl hover:border-primary transition cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="credit-card"
                    checked={formData.paymentMethod === 'credit-card'}
                    onChange={handleChange}
                    className="w-5 h-5"
                  />
                  <CreditCard className="w-6 h-6 text-primary" />
                  <div className="flex-1">
                    <div>บัตรเครดิต/เดบิต</div>
                    <div className="text-sm text-muted-foreground">Visa, Mastercard, JCB</div>
                  </div>
                </label>
                <label className="flex items-center gap-4 p-4 border-2 border-border rounded-xl hover:border-primary transition cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="promptpay"
                    checked={formData.paymentMethod === 'promptpay'}
                    onChange={handleChange}
                    className="w-5 h-5"
                  />
                  <div className="w-6 h-6 bg-primary rounded flex items-center justify-center text-white text-xs">฿</div>
                  <div className="flex-1">
                    <div>พร้อมเพย์</div>
                    <div className="text-sm text-muted-foreground">สแกน QR Code</div>
                  </div>
                </label>
                <label className="flex items-center gap-4 p-4 border-2 border-border rounded-xl hover:border-primary transition cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="bank-transfer"
                    checked={formData.paymentMethod === 'bank-transfer'}
                    onChange={handleChange}
                    className="w-5 h-5"
                  />
                  <Truck className="w-6 h-6 text-primary" />
                  <div className="flex-1">
                    <div>โอนเงินผ่านธนาคาร</div>
                    <div className="text-sm text-muted-foreground">กรุณาโอนภายใน 24 ชั่วโมง</div>
                  </div>
                </label>
              </div>
            </motion.div>
          )}

          {/* Step 3: Confirmation */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
                <h2 className="text-2xl mb-6">ยืนยันคำสั่งซื้อ</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="mb-2">ข้อมูลการจัดส่ง</h3>
                    <div className="text-muted-foreground space-y-1">
                      <p>{formData.name}</p>
                      <p>{formData.phone}</p>
                      <p>{formData.email}</p>
                      <p>{formData.address}</p>
                      <p>
                        {formData.district} {formData.province} {formData.zipcode}
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-border pt-4">
                    <h3 className="mb-2">วิธีการชำระเงิน</h3>
                    <p className="text-muted-foreground">
                      {formData.paymentMethod === 'credit-card' && 'บัตรเครดิต/เดบิต'}
                      {formData.paymentMethod === 'promptpay' && 'พร้อมเพย์'}
                      {formData.paymentMethod === 'bank-transfer' && 'โอนเงินผ่านธนาคาร'}
                    </p>
                  </div>
                  <div className="border-t border-border pt-4">
                    <h3 className="mb-2">รายการสินค้า ({items.length} รายการ)</h3>
                    <div className="space-y-2">
                      {items.map((item) => (
                        <div key={item.id} className="flex justify-between text-muted-foreground">
                          <span>
                            {item.name} x {item.quantity}
                          </span>
                          <span>฿{(item.price * item.quantity).toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="border-t border-border pt-4">
                    <div className="flex justify-between text-2xl text-primary">
                      <span>ยอดรวมทั้งสิ้น</span>
                      <span>฿{getTotalPrice().toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="flex-1 py-4 border-2 border-primary text-primary rounded-xl hover:bg-primary hover:text-white transition"
              >
                ย้อนกลับ
              </button>
            )}
            <button
              type="submit"
              className="flex-1 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl hover:shadow-lg hover:scale-105 transition"
            >
              {step === 3 ? 'ยืนยันคำสั่งซื้อ' : 'ถัดไป'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
