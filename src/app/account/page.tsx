"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { mockProducts } from "@/data/mockData";
import { ProductCard } from "@/components/ProductCard";
import { User, ClipboardList, MapPin, Heart, ShieldCheck, Sparkles, LogOut, ArrowRight, Printer } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function AccountContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user, setUser, wishlist, toggleWishlist, addToCart } = useApp();

  // Active tab state (synced with params)
  const initialTab = searchParams.get("tab") || "dashboard";
  const [activeTab, setActiveTab] = useState(initialTab);

  // Profile forms
  const [profileForm, setProfileForm] = useState({
    name: user?.name || "Sophie Bennett",
    email: user?.email || "sophie.b@pomyfamily.com"
  });
  
  // Addresses form
  const [addressFormOpen, setAddressFormOpen] = useState(false);
  const [newAddress, setNewAddress] = useState({
    label: "",
    fullName: "",
    street: "",
    city: "",
    postalCode: "",
    country: "",
  });

  useEffect(() => {
    setActiveTab(searchParams.get("tab") || "dashboard");
  }, [searchParams]);

  // Sync tab with URL
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    router.push(`/account?tab=${tab}`);
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (user) {
      setUser({
        ...user,
        name: profileForm.name,
        email: profileForm.email
      });
      alert("✨ Profile details successfully updated!");
    }
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const newAddr = {
      id: `addr-new-${Date.now()}`,
      label: newAddress.label,
      fullName: newAddress.fullName,
      street: newAddress.street,
      city: newAddress.city,
      postalCode: newAddress.postalCode,
      country: newAddress.country,
      isDefault: false
    };

    setUser({
      ...user,
      addresses: [...user.addresses, newAddr]
    });
    
    // Reset form
    setNewAddress({
      label: "",
      fullName: "",
      street: "",
      city: "",
      postalCode: "",
      country: ""
    });
    setAddressFormOpen(false);
  };

  const handleDeleteAddress = (id: string) => {
    if (!user) return;
    setUser({
      ...user,
      addresses: user.addresses.filter((a) => a.id !== id)
    });
  };

  // Find wishlist products
  const wishlistProducts = mockProducts.filter((p) => wishlist.includes(p.id));

  // Invoice simulation
  const handlePrintInvoice = (orderId: string) => {
    alert(`🖨️ Simulating printing invoice PDF for ${orderId}...`);
  };

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-charcoal">Access Denied</h2>
        <p className="text-xs text-slate-grey">Please login or register to view your slow play dashboard.</p>
        <button
          onClick={() => router.push("/shop")}
          className="px-6 py-2 bg-pomy-sage text-white rounded-xl text-xs font-semibold"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Account Navigation Sidebar */}
        <aside className="lg:col-span-3 bg-white p-6 rounded-3xl border border-sand shadow-2xs space-y-6">
          
          {/* User badge */}
          <div className="flex items-center space-x-3 pb-4 border-b border-cream">
            <div className="w-12 h-12 bg-pomy-blue-light text-pomy-blue rounded-2xl flex items-center justify-center font-bold text-lg font-display">
              {user.name.split(" ").map((n) => n[0]).join("")}
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-charcoal truncate">{user.name}</h3>
              <p className="text-[10px] text-slate-grey truncate">{user.email}</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col space-y-1.5 text-xs font-semibold">
            {[
              { id: "dashboard", label: "Overview", icon: User },
              { id: "orders", label: "My Orders", icon: ClipboardList, badge: user.orders.length },
              { id: "wishlist", label: "Wishlist", icon: Heart, badge: wishlist.length },
              { id: "addresses", label: "Address Book", icon: MapPin },
              { id: "profile", label: "Settings", icon: ShieldCheck }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`flex justify-between items-center py-2.5 px-3.5 rounded-xl transition-all ${
                    isActive
                      ? "bg-pomy-sage text-white shadow-sm font-bold"
                      : "text-slate-grey hover:bg-cream hover:text-charcoal"
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <Icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </div>
                  {tab.badge !== undefined && (
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-full ${
                      isActive ? "bg-white/20 text-white" : "bg-cream text-slate-grey"
                    }`}>
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Right Column: Tab Contents Panel */}
        <div className="lg:col-span-9 w-full">
          <AnimatePresence mode="wait">
            
            {/* Tab: Dashboard Overview */}
            {activeTab === "dashboard" && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* Welcoming and point card */}
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-sand shadow-2xs flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="space-y-2 text-center md:text-left">
                    <span className="text-xs font-bold text-pomy-sage uppercase tracking-wider bg-pomy-sage-light px-3 py-1 rounded-full">
                      slow play parent
                    </span>
                    <h2 className="text-2xl font-display font-bold text-charcoal">
                      Welcome back, {user.name.split(" ")[0]}!
                    </h2>
                    <p className="text-xs text-slate-grey">
                      Manage your developmental milestones, shipping, and redeemable points.
                    </p>
                  </div>
                  
                  {/* Loyalty Points display */}
                  <div className="bg-cream border border-sand p-5 rounded-2xl text-center min-w-[180px] space-y-1">
                    <div className="flex items-center justify-center space-x-1 text-pomy-coral font-bold text-xs uppercase tracking-wider">
                      <Sparkles className="h-4 w-4" />
                      <span>Pomy Stars</span>
                    </div>
                    <p className="text-3xl font-extrabold text-charcoal font-display">{user.points}</p>
                    <p className="text-[10px] text-slate-grey">Earned on play items</p>
                  </div>
                </div>

                {/* Quick summaries cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Recent Order box */}
                  <div className="bg-white p-6 rounded-3xl border border-sand shadow-2xs flex flex-col justify-between">
                    <div>
                      <h3 className="text-xs font-bold text-charcoal uppercase tracking-wider mb-4">Latest Order</h3>
                      {user.orders.length > 0 ? (
                        <div className="space-y-2.5 text-xs text-slate-grey">
                          <div className="flex justify-between">
                            <span>Order Reference</span>
                            <span className="text-charcoal font-bold">{user.orders[0].id}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Status</span>
                            <span className="text-pomy-sage font-bold bg-pomy-sage-light px-2 py-0.5 rounded-md">
                              {user.orders[0].status}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Total Price</span>
                            <span className="text-charcoal font-bold">${user.orders[0].total}</span>
                          </div>
                        </div>
                      ) : (
                        <p className="text-xs text-slate-grey">You haven&rsquo;t placed any orders yet.</p>
                      )}
                    </div>
                    {user.orders.length > 0 && (
                      <button
                        onClick={() => handleTabChange("orders")}
                        className="mt-6 flex items-center space-x-1 text-xs font-bold text-pomy-sage hover:underline"
                      >
                        <span>View Order History</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Primary address box */}
                  <div className="bg-white p-6 rounded-3xl border border-sand shadow-2xs flex flex-col justify-between">
                    <div>
                      <h3 className="text-xs font-bold text-charcoal uppercase tracking-wider mb-4">Primary Address</h3>
                      {user.addresses.length > 0 ? (
                        <div className="text-xs text-slate-grey leading-relaxed">
                          <p className="font-bold text-charcoal">{user.addresses[0].fullName}</p>
                          <p>{user.addresses[0].street}</p>
                          <p>{user.addresses[0].city}, {user.addresses[0].postalCode}</p>
                          <p>{user.addresses[0].country}</p>
                        </div>
                      ) : (
                        <p className="text-xs text-slate-grey">No address entries found.</p>
                      )}
                    </div>
                    <button
                      onClick={() => handleTabChange("addresses")}
                      className="mt-6 flex items-center space-x-1 text-xs font-bold text-pomy-sage hover:underline"
                    >
                      <span>Manage Address Book</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Tab: Orders Archive */}
            {activeTab === "orders" && (
              <motion.div
                key="orders"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-sand shadow-2xs space-y-6">
                  <h2 className="text-lg font-display font-bold text-charcoal">Your Order History</h2>

                  {user.orders.length === 0 ? (
                    <div className="text-center py-10">
                      <ClipboardList className="h-10 w-10 text-slate-grey/30 mx-auto mb-3" />
                      <p className="text-xs text-slate-grey">No records of orders. Visit catalog to purchase.</p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {user.orders.map((ord) => (
                        <div key={ord.id} className="p-5 rounded-2xl border border-sand cream space-y-4">
                          {/* Order Header summary */}
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2.5 pb-3 border-b border-sand text-xs text-slate-grey">
                            <div>
                              <span>Order: <b className="text-charcoal font-bold">{ord.id}</b></span>
                              <span className="mx-2">•</span>
                              <span>Placed on: <b className="text-charcoal">{ord.date}</b></span>
                            </div>
                            <span className={`px-3 py-0.5 rounded-full font-bold ${
                              ord.status === "Delivered" ? "bg-pomy-sage-light text-pomy-sage" : "bg-pomy-yellow-light text-pomy-yellow"
                            }`}>
                              {ord.status}
                            </span>
                          </div>

                          {/* Items Grid */}
                          <div className="space-y-3">
                            {ord.items.map((item, index) => (
                              <div key={index} className="flex justify-between items-center text-xs">
                                <div>
                                  <span className="font-semibold text-charcoal">{item.product.name}</span>
                                  <span className="text-slate-grey ml-2">Qty: {item.quantity}</span>
                                  {item.selectedColor && <span className="text-[10px] text-slate-grey bg-cream border px-1.5 py-0.5 rounded ml-2">{item.selectedColor}</span>}
                                </div>
                                <span className="font-bold text-charcoal">${item.product.price * item.quantity}</span>
                              </div>
                            ))}
                          </div>

                          {/* Actions buttons */}
                          <div className="flex flex-wrap justify-between items-center gap-4 pt-3 border-t border-cream text-xs">
                            <div className="text-slate-grey">
                              Total Paid: <span className="text-charcoal font-bold">${ord.total.toFixed(2)}</span>
                            </div>
                            <div className="flex space-x-3">
                              {ord.status !== "Delivered" && (
                                <button
                                  onClick={() => router.push(`/order-tracking?trackingNumber=${ord.trackingNumber}`)}
                                  className="px-3.5 py-1.5 rounded-xl bg-pomy-sage hover:bg-pomy-sage/90 text-white font-bold smooth-transition shadow-2xs"
                                >
                                  Track Transit
                                </button>
                              )}
                              <button
                                onClick={() => handlePrintInvoice(ord.id)}
                                className="px-3.5 py-1.5 rounded-xl border border-sand bg-white hover:bg-cream text-charcoal font-bold flex items-center space-x-1.5 smooth-transition"
                              >
                                <Printer className="h-3.5 w-3.5" />
                                <span>Invoice PDF</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Tab: Wishlist products details */}
            {activeTab === "wishlist" && (
              <motion.div
                key="wishlist"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-sand shadow-2xs space-y-6">
                  <h2 className="text-lg font-display font-bold text-charcoal">Your Liked Elements</h2>
                  
                  {wishlistProducts.length === 0 ? (
                    <div className="text-center py-10">
                      <Heart className="h-10 w-10 text-slate-grey/30 mx-auto mb-3" />
                      <p className="text-xs text-slate-grey">No saved toys. Star products to add them here.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                      {wishlistProducts.map((prod) => (
                        <ProductCard key={prod.id} product={prod} />
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Tab: Address Book Management */}
            {activeTab === "addresses" && (
              <motion.div
                key="addresses"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-sand shadow-2xs space-y-6">
                  <div className="flex justify-between items-center">
                    <h2 className="text-lg font-display font-bold text-charcoal">Address Book</h2>
                    <button
                      onClick={() => setAddressFormOpen(!addressFormOpen)}
                      className="px-4 py-2 bg-pomy-sage hover:bg-pomy-sage/90 text-white rounded-xl text-xs font-bold shadow-2xs smooth-transition"
                    >
                      {addressFormOpen ? "Close Form" : "Add Address"}
                    </button>
                  </div>

                  {/* Add Address Form overlay */}
                  {addressFormOpen && (
                    <form onSubmit={handleAddAddress} className="bg-cream border border-sand p-5 rounded-2xl space-y-4 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-grey uppercase tracking-wider mb-1">Label (e.g. Work, Home)</label>
                          <input
                            type="text"
                            required
                            value={newAddress.label}
                            onChange={(e) => setNewAddress({ ...newAddress, label: e.target.value })}
                            className="w-full text-xs p-3 rounded-xl border border-sand bg-white focus:outline-none focus:border-pomy-sage text-charcoal font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-grey uppercase tracking-wider mb-1">Full Name</label>
                          <input
                            type="text"
                            required
                            value={newAddress.fullName}
                            onChange={(e) => setNewAddress({ ...newAddress, fullName: e.target.value })}
                            className="w-full text-xs p-3 rounded-xl border border-sand bg-white focus:outline-none focus:border-pomy-sage text-charcoal font-medium"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-grey uppercase tracking-wider mb-1">Street Address</label>
                        <input
                          type="text"
                          required
                          value={newAddress.street}
                          onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                          className="w-full text-xs p-3 rounded-xl border border-sand bg-white focus:outline-none focus:border-pomy-sage text-charcoal font-medium"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-grey uppercase tracking-wider mb-1">City</label>
                          <input
                            type="text"
                            required
                            value={newAddress.city}
                            onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                            className="w-full text-xs p-3 rounded-xl border border-sand bg-white focus:outline-none focus:border-pomy-sage text-charcoal font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-grey uppercase tracking-wider mb-1">Postal Code</label>
                          <input
                            type="text"
                            required
                            value={newAddress.postalCode}
                            onChange={(e) => setNewAddress({ ...newAddress, postalCode: e.target.value })}
                            className="w-full text-xs p-3 rounded-xl border border-sand bg-white focus:outline-none focus:border-pomy-sage text-charcoal font-medium"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-grey uppercase tracking-wider mb-1">Country</label>
                        <input
                          type="text"
                          required
                          value={newAddress.country}
                          onChange={(e) => setNewAddress({ ...newAddress, country: e.target.value })}
                          className="w-full text-xs p-3 rounded-xl border border-sand bg-white focus:outline-none focus:border-pomy-sage text-charcoal font-medium"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-6 py-2.5 bg-pomy-sage hover:bg-pomy-sage/90 text-white rounded-xl text-xs font-bold shadow-2xs"
                      >
                        Save Address
                      </button>
                    </form>
                  )}

                  {/* List addresses cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {user.addresses.map((addr) => (
                      <div key={addr.id} className="p-5 rounded-2xl border border-sand cream flex flex-col justify-between h-full space-y-4">
                        <div className="text-xs leading-relaxed space-y-1 text-slate-grey">
                          <div className="flex justify-between items-center pb-2 border-b border-cream">
                            <span className="font-bold text-charcoal uppercase tracking-wider text-[10px]">{addr.label}</span>
                            {addr.isDefault && (
                              <span className="text-[9px] font-bold text-pomy-sage bg-pomy-sage-light px-1.5 py-0.5 rounded-md">
                                DEFAULT
                              </span>
                            )}
                          </div>
                          <p className="font-bold text-charcoal mt-2">{addr.fullName}</p>
                          <p>{addr.street}</p>
                          <p>{addr.city}, {addr.postalCode}</p>
                          <p>{addr.country}</p>
                        </div>
                        
                        {!addr.isDefault && (
                          <button
                            onClick={() => handleDeleteAddress(addr.id)}
                            className="text-pomy-coral hover:underline text-[10px] font-bold text-left self-start"
                          >
                            Delete address
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                </div>
              </motion.div>
            )}

            {/* Tab: Settings / Profiles details */}
            {activeTab === "profile" && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-sand shadow-2xs space-y-6">
                  <h2 className="text-lg font-display font-bold text-charcoal font-display">Profile Settings</h2>

                  <form onSubmit={handleProfileSave} className="space-y-4 max-w-md text-xs">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-grey uppercase tracking-wider mb-1">Your Full Name</label>
                      <input
                        type="text"
                        required
                        value={profileForm.name}
                        onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                        className="w-full text-xs p-3 rounded-xl border border-sand bg-cream focus:outline-none focus:border-pomy-sage text-charcoal font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-grey uppercase tracking-wider mb-1">Your Email Address</label>
                      <input
                        type="email"
                        required
                        value={profileForm.email}
                        onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                        className="w-full text-xs p-3 rounded-xl border border-sand bg-cream focus:outline-none focus:border-pomy-sage text-charcoal font-semibold"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-6 py-3 bg-pomy-sage hover:bg-pomy-sage/90 text-white rounded-xl text-xs font-bold shadow-2xs smooth-transition"
                    >
                      Save Configuration
                    </button>
                  </form>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 rounded-full border-4 border-pomy-sage border-t-transparent animate-spin" />
      </div>
    }>
      <AccountContent />
    </Suspense>
  );
}
