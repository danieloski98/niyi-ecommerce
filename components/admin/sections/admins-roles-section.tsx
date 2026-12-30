"use client";

import { useState } from "react";
import { Edit2, Plus } from "lucide-react";
import { PERMISSION_MODULES } from "@/lib/data/admin";
import { useAdminStore } from "@/lib/store/use-admin-store";
import type { AdminMember, AdminRole } from "@/lib/types/admin";
import { ModalShell } from "@/components/admin/ui/modal-shell";
import { AdminStatusBadge } from "@/components/admin/ui/status-badge";

export function AdminsRolesSection() {
  const admins = useAdminStore((state) => state.admins);
  const roles = useAdminStore((state) => state.roles);
  const addAdmin = useAdminStore((state) => state.addAdmin);
  const createRole = useAdminStore((state) => state.createRole);
  const updateRole = useAdminStore((state) => state.updateRole);

  const [tab, setTab] = useState<"admins" | "roles">("admins");
  const [addAdminOpen, setAddAdminOpen] = useState(false);
  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<AdminRole | null>(null);

  const [newAdmin, setNewAdmin] = useState({
    name: "",
    email: "",
    password: "",
    roleId: roles[0]?.id ?? "",
  });

  const [roleForm, setRoleForm] = useState<{
    name: string;
    description: string;
    permissions: string[];
  }>({
    name: "",
    description: "",
    permissions: [],
  });

  const openCreateRole = () => {
    setEditingRole(null);
    setRoleForm({
      name: "",
      description: "",
      permissions: ["Overview: View", "Settings: Update Password"],
    });
    setRoleModalOpen(true);
  };

  const openEditRole = (role: AdminRole) => {
    setEditingRole(role);
    setRoleForm({
      name: role.name,
      description: role.description,
      permissions: [...role.permissions],
    });
    setRoleModalOpen(true);
  };

  const togglePermission = (permission: string) => {
    setRoleForm((prev) => ({
      ...prev,
      permissions: prev.permissions.includes(permission)
        ? prev.permissions.filter((p) => p !== permission)
        : [...prev.permissions, permission],
    }));
  };

  const handleSaveRole = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!roleForm.name.trim()) return;
    if (editingRole) {
      updateRole({
        ...editingRole,
        name: roleForm.name.trim(),
        description: roleForm.description.trim() || editingRole.description,
        permissions: roleForm.permissions,
      });
    } else {
      createRole({
        id: `role-${Date.now()}`,
        name: roleForm.name.trim(),
        description: roleForm.description.trim() || "Custom team role.",
        permissions: roleForm.permissions,
        isSystem: false,
      });
    }
    setRoleModalOpen(false);
  };

  const handleAddAdmin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newAdmin.name.trim() || !newAdmin.email.trim()) return;
    const created: AdminMember = {
      id: `adm-${Date.now()}`,
      name: newAdmin.name.trim(),
      email: newAdmin.email.trim(),
      roleId: newAdmin.roleId || roles[0]?.id || "role-clerk",
      status: "Active",
      lastActive: "Invited just now",
    };
    addAdmin(created);
    setAddAdminOpen(false);
    setNewAdmin({
      name: "",
      email: "",
      password: "",
      roleId: roles[0]?.id ?? "",
    });
  };

  return (
    <div className="space-y-5">
      {/* Sub-tabs + CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="inline-flex bg-white border border-[#EAEAEA] rounded-md p-1 text-xs">
          <button
            type="button"
            onClick={() => setTab("admins")}
            className={`px-4 py-1.5 rounded transition-colors cursor-pointer ${
              tab === "admins"
                ? "bg-[#141414] text-white font-medium"
                : "text-[#6B6B6B] hover:text-[#141414]"
            }`}
          >
            Admin Team ({admins.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("roles")}
            className={`px-4 py-1.5 rounded transition-colors cursor-pointer ${
              tab === "roles"
                ? "bg-[#141414] text-white font-medium"
                : "text-[#6B6B6B] hover:text-[#141414]"
            }`}
          >
            Roles &amp; Permissions ({roles.length})
          </button>
        </div>

        {tab === "admins" ? (
          <button
            type="button"
            onClick={() => {
              setNewAdmin({
                name: "",
                email: "",
                password: "",
                roleId: roles[0]?.id ?? "",
              });
              setAddAdminOpen(true);
            }}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#141414] text-white text-xs font-medium rounded-md hover:bg-neutral-800 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Admin
          </button>
        ) : (
          <button
            type="button"
            onClick={openCreateRole}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#141414] text-white text-xs font-medium rounded-md hover:bg-neutral-800 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Create Role
          </button>
        )}
      </div>

      {/* Admin Team Table */}
      {tab === "admins" && (
        <div className="bg-white border border-[#EAEAEA] rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#FAFAFA] text-[#6B6B6B] text-[11px] uppercase tracking-wider border-b border-[#EAEAEA]">
                <tr>
                  <th className="px-6 py-3 font-medium">Name</th>
                  <th className="px-6 py-3 font-medium">Email</th>
                  <th className="px-6 py-3 font-medium">Role</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium">Last Active</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAEAEA]">
                {admins.map((admin) => {
                  const role = roles.find((r) => r.id === admin.roleId);
                  return (
                    <tr key={admin.id} className="hover:bg-[#FAFAFA]/80">
                      <td className="px-6 py-3.5 font-medium text-[#141414]">
                        {admin.name}
                      </td>
                      <td className="px-6 py-3.5 text-xs text-[#6B6B6B]">
                        {admin.email}
                      </td>
                      <td className="px-6 py-3.5">
                        <span className="inline-flex items-center px-2.5 py-0.5 text-[11px] font-medium rounded-md bg-neutral-100 text-[#141414] border border-[#EAEAEA]">
                          {role?.name ?? "Custom"}
                        </span>
                      </td>
                      <td className="px-6 py-3.5">
                        <AdminStatusBadge status={admin.status} />
                      </td>
                      <td className="px-6 py-3.5 text-xs text-[#6B6B6B]">
                        {admin.lastActive}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Roles & Permissions Cards */}
      {tab === "roles" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {roles.map((role) => {
            const memberCount = admins.filter((a) => a.roleId === role.id).length;
            return (
              <div
                key={role.id}
                className="bg-white border border-[#EAEAEA] rounded-lg p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-semibold text-[#141414]">
                      {role.name}
                    </h3>
                    <span className="text-[11px] text-[#6B6B6B] bg-[#FAFAFA] border border-[#EAEAEA] px-2 py-0.5 rounded-full whitespace-nowrap">
                      {memberCount} member{memberCount !== 1 ? "s" : ""}
                    </span>
                  </div>
                  <p className="text-xs text-[#6B6B6B] mt-2 leading-relaxed">
                    {role.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-[#EAEAEA]">
                    <p className="text-[11px] uppercase tracking-wider text-[#6B6B6B] mb-2">
                      Permissions ({role.permissions.length})
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {role.permissions.slice(0, 6).map((perm) => (
                        <span
                          key={perm}
                          className="text-[10px] px-2 py-0.5 bg-[#FAFAFA] border border-[#EAEAEA] rounded text-[#444444]"
                        >
                          {perm}
                        </span>
                      ))}
                      {role.permissions.length > 6 && (
                        <span className="text-[10px] px-2 py-0.5 text-[#6B6B6B]">
                          +{role.permissions.length - 6} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-[#EAEAEA] flex justify-end">
                  <button
                    type="button"
                    onClick={() => openEditRole(role)}
                    className="text-xs font-medium text-[#141414] hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Edit2 className="w-3 h-3" /> Edit Permissions
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Admin Modal */}
      <ModalShell
        isOpen={addAdminOpen}
        onClose={() => setAddAdminOpen(false)}
        title="Add New Admin"
        subtitle="Invite a team member and assign an access role."
      >
        <form onSubmit={handleAddAdmin} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={newAdmin.name}
              onChange={(e) => setNewAdmin({ ...newAdmin, name: e.target.value })}
              placeholder="Seyi Adeola"
              className="w-full px-3 py-2 text-sm border border-[#EAEAEA] rounded-md focus:border-[#141414] outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={newAdmin.email}
              onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
              placeholder="seyi@ateliernoir.com"
              className="w-full px-3 py-2 text-sm border border-[#EAEAEA] rounded-md focus:border-[#141414] outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1">
              Temporary Password *
            </label>
            <input
              type="password"
              required
              value={newAdmin.password}
              onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })}
              placeholder="Minimum 8 characters"
              className="w-full px-3 py-2 text-sm border border-[#EAEAEA] rounded-md focus:border-[#141414] outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1">
              Assign Role
            </label>
            <select
              value={newAdmin.roleId}
              onChange={(e) => setNewAdmin({ ...newAdmin, roleId: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#EAEAEA] rounded-md bg-white outline-none focus:border-[#141414]"
            >
              {roles.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-3 border-t border-[#EAEAEA]">
            <button
              type="button"
              onClick={() => setAddAdminOpen(false)}
              className="px-4 py-2 text-xs border border-[#EAEAEA] rounded-md cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs bg-[#141414] text-white rounded-md hover:bg-neutral-800 cursor-pointer"
            >
              Add Admin
            </button>
          </div>
        </form>
      </ModalShell>

      {/* Create / Edit Role Modal */}
      <ModalShell
        isOpen={roleModalOpen}
        onClose={() => setRoleModalOpen(false)}
        title={editingRole ? `Edit Role — ${editingRole.name}` : "Create Custom Role"}
        subtitle="Configure module-level permissions for this role."
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleSaveRole} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1">
              Role Name *
            </label>
            <input
              type="text"
              required
              value={roleForm.name}
              onChange={(e) => setRoleForm({ ...roleForm, name: e.target.value })}
              placeholder="e.g. Inventory Analyst"
              className="w-full px-3 py-2 text-sm border border-[#EAEAEA] rounded-md focus:border-[#141414] outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1">
              Description
            </label>
            <input
              type="text"
              value={roleForm.description}
              onChange={(e) =>
                setRoleForm({ ...roleForm, description: e.target.value })
              }
              placeholder="Short summary of what this role manages"
              className="w-full px-3 py-2 text-sm border border-[#EAEAEA] rounded-md focus:border-[#141414] outline-none"
            />
          </div>

          <div className="border border-[#EAEAEA] rounded-md divide-y divide-[#EAEAEA]">
            {PERMISSION_MODULES.map((group) => (
              <div key={group.module} className="p-3.5">
                <p className="text-xs font-semibold text-[#141414] mb-2">
                  {group.module}
                </p>
                <div className="flex flex-wrap gap-3">
                  {group.actions.map((action) => {
                    const permKey = `${group.module}: ${action}`;
                    const checked = roleForm.permissions.includes(permKey);
                    return (
                      <label
                        key={permKey}
                        className="inline-flex items-center gap-1.5 text-xs text-[#444444] cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => togglePermission(permKey)}
                          className="accent-[#141414] rounded"
                        />
                        <span>{action}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-[#EAEAEA]">
            <button
              type="button"
              onClick={() => setRoleModalOpen(false)}
              className="px-4 py-2 text-xs border border-[#EAEAEA] rounded-md cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs bg-[#141414] text-white rounded-md hover:bg-neutral-800 cursor-pointer"
            >
              {editingRole ? "Save Role" : "Create Role"}
            </button>
          </div>
        </form>
      </ModalShell>
    </div>
  );
}
