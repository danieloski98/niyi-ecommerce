"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ChevronDown,
  ChevronUp,
  Edit2,
  LogOut,
  MapPin,
  Package,
  Plus,
  Trash2,
  User,
} from "lucide-react";
import { useStore } from "@/lib/store/use-store";
import type { ProfileTab, UserProfile } from "@/lib/types/commerce";
import { formatCurrency } from "@/lib/utils/format";
import { SafeImage } from "@/components/ui/safe-image";
import { StatusPill } from "@/components/ui/status-pill";

const VALID_TABS: readonly ProfileTab[] = ["orders", "details", "addresses"] as const;

function isProfileTab(value: string | null): value is ProfileTab {
  return value !== null && (VALID_TABS as readonly string[]).includes(value);
}

export function ProfileView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");

  const userProfile = useStore((state) => state.userProfile);
  const updateUserProfile = useStore((state) => state.updateUserProfile);
  const orders = useStore((state) => state.orders);
  const addresses = useStore((state) => state.addresses);
  const openCreateAddressModal = useStore((state) => state.openCreateAddressModal);
  const openEditAddressModal = useStore((state) => state.openEditAddressModal);
  const deleteAddress = useStore((state) => state.deleteAddress);
  const setDefaultAddress = useStore((state) => state.setDefaultAddress);
  const signOut = useStore((state) => state.signOut);

  const [tabOverride, setTabOverride] = useState<{
    forParam: string | null;
    value: ProfileTab;
  } | null>(null);
  const [expandedOrderId, setExpandedOrderId] = useState<string>(orders[0]?.id ?? "");

  const activeTab: ProfileTab =
    tabOverride && tabOverride.forParam === tabParam
      ? tabOverride.value
      : isProfileTab(tabParam)
        ? tabParam
        : "orders";

  const handleTabChange = (tab: ProfileTab) => {
    setTabOverride({ forParam: tabParam, value: tab });
    router.replace(`/profile?tab=${tab}`, { scroll: false });
  };

  const navTabs = [
    { id: "orders" as const, label: "Orders", icon: Package },
    { id: "details" as const, label: "Details", icon: User },
    { id: "addresses" as const, label: "Addresses", icon: MapPin },
  ];

  const handleLogout = () => {
    signOut();
    router.push("/login");
  };

  const profileKey = `${userProfile.firstName}|${userProfile.lastName}|${userProfile.email}|${userProfile.phone}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E5E2DC]">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B665E]">
            Client Account
          </p>
          <h1 className="font-serif text-4xl text-[#111111] mt-1">
            {userProfile.firstName} {userProfile.lastName}
          </h1>
          <p className="text-xs text-[#6B665E] mt-1">{userProfile.email}</p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#6B665E] hover:text-[#111111] self-start sm:self-auto cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" /> Sign Out
        </button>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3">
          <div className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabChange(tab.id)}
                  className={`flex items-center gap-3 px-4 py-3 text-xs uppercase tracking-[0.14em] rounded-[2px] border whitespace-nowrap transition-colors text-left cursor-pointer ${
                    isActive
                      ? "bg-[#111111] text-white border-[#111111]"
                      : "bg-white text-[#6B665E] border-[#E5E2DC] hover:border-[#111111] hover:text-[#111111]"
                  }`}
                >
                  <Icon className="w-4 h-4 stroke-[1.5]" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active Section */}
        <div className="lg:col-span-9">
          {/* ORDERS */}
          {activeTab === "orders" && (
            <div className="space-y-4">
              <h2 className="font-serif text-2xl text-[#111111] mb-4">Order History</h2>
              {orders.map((order) => {
                const isExpanded = expandedOrderId === order.id;
                return (
                  <div
                    key={order.id}
                    className="bg-white border border-[#E5E2DC] rounded-[3px] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedOrderId(isExpanded ? "" : order.id)}
                      className="w-full p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 text-left hover:bg-[#FAF9F6] transition-colors cursor-pointer"
                    >
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-[#111111]">#{order.id}</p>
                        <p className="text-xs text-[#6B665E]">
                          Placed {order.date} ·{" "}
                          {order.items.reduce((s, i) => s + i.qty, 0)} item(s)
                        </p>
                      </div>

                      <div className="flex items-center gap-5">
                        <StatusPill status={order.status} />
                        <span className="text-sm font-medium text-[#111111]">
                          {formatCurrency(order.total)}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 text-[#6B665E]" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[#6B665E]" />
                        )}
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-[#E5E2DC] bg-[#FAF9F6]/60">
                        <div className="divide-y divide-[#E5E2DC]">
                          {order.items.map((item, idx) => (
                            <div
                              key={idx}
                              className="py-3.5 flex items-center gap-4 text-xs"
                            >
                              <SafeImage
                                src={item.image}
                                alt={item.name}
                                sizes="48px"
                                className="w-12 h-16 rounded-[2px] border border-[#E5E2DC] shrink-0"
                              />
                              <div className="flex-1">
                                <p className="text-sm font-medium text-[#111111]">
                                  {item.name}
                                </p>
                                <p className="text-[#6B665E]">
                                  {item.color} / {item.size} × {item.qty}
                                </p>
                              </div>
                              <span className="text-[#111111] font-medium">
                                {formatCurrency(item.price * item.qty)}
                              </span>
                            </div>
                          ))}
                        </div>
                        <div className="mt-4 pt-4 border-t border-[#E5E2DC] text-xs text-[#6B665E] flex flex-col sm:flex-row justify-between gap-2">
                          <span>
                            Delivered to:{" "}
                            <strong className="font-normal text-[#111111]">
                              {order.addressSnapshot.street},{" "}
                              {order.addressSnapshot.cityState}
                            </strong>
                          </span>
                          <span>
                            Total:{" "}
                            <strong className="font-medium text-[#111111]">
                              {formatCurrency(order.total)}
                            </strong>
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* DETAILS */}
          {activeTab === "details" && (
            <AccountDetailsForm
              key={profileKey}
              initialProfile={userProfile}
              onSave={updateUserProfile}
            />
          )}

          {/* ADDRESSES */}
          {activeTab === "addresses" && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <h2 className="font-serif text-2xl text-[#111111]">Saved Addresses</h2>
                <button
                  type="button"
                  onClick={openCreateAddressModal}
                  className="px-5 py-2.5 bg-[#111111] text-white text-xs uppercase tracking-[0.14em] rounded-[2px] hover:bg-[#2A2A2A] inline-flex items-center gap-2 self-start sm:self-auto cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add New Address
                </button>
              </div>

              {addresses.length === 0 ? (
                <div className="p-12 border border-dashed border-[#E5E2DC] bg-white rounded-[3px] text-center">
                  <MapPin className="w-6 h-6 text-[#6B665E] mx-auto stroke-[1.4]" />
                  <p className="font-serif text-2xl mt-3">No saved addresses yet</p>
                  <button
                    type="button"
                    onClick={openCreateAddressModal}
                    className="mt-4 px-6 py-2.5 border border-[#111111] text-xs uppercase tracking-widest rounded-[2px] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
                  >
                    + Add Address
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="p-5 bg-white border border-[#E5E2DC] rounded-[3px] flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <span className="text-sm font-medium text-[#111111]">
                            {addr.fullName}
                          </span>
                          {addr.isDefault && (
                            <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-[#EFF4F1] text-[#2F4F3E] border border-[#D3E0D8] rounded-[2px]">
                              Default
                            </span>
                          )}
                        </div>
                        <div className="mt-2.5 text-xs text-[#6B665E] leading-relaxed space-y-0.5">
                          <p>
                            {addr.street}
                            {addr.apt ? `, ${addr.apt}` : ""}
                          </p>
                          <p>
                            {addr.city}
                            {addr.state ? `, ${addr.state}` : ""} {addr.postalCode}
                          </p>
                          <p>{addr.country}</p>
                          <p className="pt-1 text-[#111111]">{addr.phone}</p>
                        </div>
                      </div>

                      <div className="mt-5 pt-3 border-t border-[#E5E2DC] flex items-center justify-between text-xs">
                        <div className="flex items-center gap-4">
                          <button
                            type="button"
                            onClick={() => openEditAddressModal(addr)}
                            className="inline-flex items-center gap-1 text-[#111111] hover:underline cursor-pointer"
                          >
                            <Edit2 className="w-3 h-3" /> Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteAddress(addr.id)}
                            className="inline-flex items-center gap-1 text-[#6B665E] hover:text-[#8C4A32] cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" /> Delete
                          </button>
                        </div>

                        {!addr.isDefault && (
                          <button
                            type="button"
                            onClick={() => setDefaultAddress(addr.id)}
                            className="text-[#6B665E] hover:text-[#111111] underline underline-offset-2 cursor-pointer"
                          >
                            Set as default
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function AccountDetailsForm({
  initialProfile,
  onSave,
}: {
  initialProfile: UserProfile;
  onSave: (profile: UserProfile) => void;
}) {
  const [formDetails, setFormDetails] = useState<UserProfile>(initialProfile);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  return (
    <div className="bg-white border border-[#E5E2DC] rounded-[3px] p-6 sm:p-8">
      <h2 className="font-serif text-2xl text-[#111111] pb-4 border-b border-[#E5E2DC]">
        Account Details
      </h2>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave(formDetails);
          setCurrentPassword("");
          setNewPassword("");
        }}
        className="mt-6 space-y-5 max-w-xl"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[#6B665E] mb-1.5">
              First Name
            </label>
            <input
              type="text"
              value={formDetails.firstName}
              onChange={(e) =>
                setFormDetails({ ...formDetails, firstName: e.target.value })
              }
              className="w-full px-3.5 py-2.5 text-sm border border-[#E5E2DC] rounded-[2px] bg-[#FAF9F6] focus:bg-white focus:border-[#111111] outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[#6B665E] mb-1.5">
              Last Name
            </label>
            <input
              type="text"
              value={formDetails.lastName}
              onChange={(e) =>
                setFormDetails({ ...formDetails, lastName: e.target.value })
              }
              className="w-full px-3.5 py-2.5 text-sm border border-[#E5E2DC] rounded-[2px] bg-[#FAF9F6] focus:bg-white focus:border-[#111111] outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] uppercase tracking-wider text-[#6B665E] mb-1.5">
            Email Address
          </label>
          <input
            type="email"
            value={formDetails.email}
            onChange={(e) =>
              setFormDetails({ ...formDetails, email: e.target.value })
            }
            className="w-full px-3.5 py-2.5 text-sm border border-[#E5E2DC] rounded-[2px] bg-[#FAF9F6] focus:bg-white focus:border-[#111111] outline-none"
          />
        </div>

        <div>
          <label className="block text-[11px] uppercase tracking-wider text-[#6B665E] mb-1.5">
            Phone Number
          </label>
          <input
            type="tel"
            value={formDetails.phone}
            onChange={(e) =>
              setFormDetails({ ...formDetails, phone: e.target.value })
            }
            className="w-full px-3.5 py-2.5 text-sm border border-[#E5E2DC] rounded-[2px] bg-[#FAF9F6] focus:bg-white focus:border-[#111111] outline-none"
          />
        </div>

        <div className="pt-5 border-t border-[#E5E2DC]">
          <h3 className="text-xs uppercase tracking-[0.14em] text-[#111111] font-medium mb-4">
            Change Password
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Current password"
              className="w-full px-3.5 py-2.5 text-sm border border-[#E5E2DC] rounded-[2px] bg-[#FAF9F6] focus:bg-white focus:border-[#111111] outline-none"
            />
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="New password"
              className="w-full px-3.5 py-2.5 text-sm border border-[#E5E2DC] rounded-[2px] bg-[#FAF9F6] focus:bg-white focus:border-[#111111] outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="px-7 py-3 bg-[#111111] text-white text-xs uppercase tracking-[0.16em] rounded-[2px] hover:bg-[#2A2A2A] transition-colors cursor-pointer"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
