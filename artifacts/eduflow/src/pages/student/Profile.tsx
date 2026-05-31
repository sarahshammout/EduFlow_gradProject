import { useState } from "react";
import AppLayout from "@/layouts/AppLayout";
import { useAuth } from "@/contexts/AuthContext";
import { Camera, Save, Eye, EyeOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

const profileSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
});

const passwordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(6, "New password must be at least 6 characters"),
  confirmPassword: z.string().min(1, "Please confirm your password"),
}).refine((d) => d.newPassword === d.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

type ProfileValues = z.infer<typeof profileSchema>;
type PasswordValues = z.infer<typeof passwordSchema>;

export default function Profile() {
  const { currentUser } = useAuth();
  const { toast } = useToast();
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);

  const profileForm = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: currentUser?.name || "", email: currentUser?.email || "" },
  });

  const passwordForm = useForm<PasswordValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
  });

  const onProfileSave = (_values: ProfileValues) => {
    toast({ title: "Profile updated", description: "Your profile information has been saved." });
  };

  const onPasswordSave = (_values: PasswordValues) => {
    toast({ title: "Password changed", description: "Your password has been updated successfully." });
    passwordForm.reset();
  };

  const getInitials = (name: string) =>
    name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();

  const getRoleLabel = (role: string) => {
    const map: Record<string, string> = {
      student: "Student",
      graduate: "Graduate Student",
      supervisor: "Supervisor",
      admin: "Administrator",
    };
    return map[role] || role;
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-secondary">Profile & Settings</h1>
          <p className="text-muted-foreground text-sm mt-1">Manage your account information and preferences</p>
        </div>

        {/* Avatar */}
        <div className="bg-white border border-border rounded-xl p-8 flex items-center gap-6">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center text-white text-2xl font-bold">
              {currentUser ? getInitials(currentUser.name) : "?"}
            </div>
            <button
              data-testid="button-change-avatar"
              className="absolute bottom-0 right-0 w-7 h-7 bg-accent text-white rounded-full flex items-center justify-center hover:bg-primary transition-colors"
            >
              <Camera className="w-3.5 h-3.5" />
            </button>
          </div>
          <div>
            <h2 className="text-xl font-bold text-secondary">{currentUser?.name}</h2>
            <p className="text-muted-foreground text-sm">{currentUser?.email}</p>
            <span className="mt-2 inline-block text-xs font-medium bg-accent/10 text-accent px-3 py-1 rounded-full">
              {currentUser ? getRoleLabel(currentUser.role) : ""}
            </span>
          </div>
        </div>

        {/* Profile form */}
        <div className="bg-white border border-border rounded-xl p-6">
          <h2 className="font-semibold text-secondary mb-5">Personal Information</h2>
          <Form {...profileForm}>
            <form onSubmit={profileForm.handleSubmit(onProfileSave)} className="space-y-5">
              <FormField
                control={profileForm.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-foreground">Full Name</FormLabel>
                    <FormControl>
                      <input
                        {...field}
                        data-testid="input-profile-name"
                        className="w-full px-4 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </FormControl>
                    <FormMessage className="text-destructive text-xs" />
                  </FormItem>
                )}
              />
              <FormField
                control={profileForm.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-foreground">Email Address</FormLabel>
                    <FormControl>
                      <input
                        {...field}
                        type="email"
                        data-testid="input-profile-email"
                        className="w-full px-4 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </FormControl>
                    <FormMessage className="text-destructive text-xs" />
                  </FormItem>
                )}
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  data-testid="button-save-profile"
                  className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-lg text-sm font-medium hover:bg-accent transition-colors"
                >
                  <Save className="w-4 h-4" />
                  Save Changes
                </button>
              </div>
            </form>
          </Form>
        </div>

        {/* Password form */}
        <div className="bg-white border border-border rounded-xl p-6">
          <h2 className="font-semibold text-secondary mb-5">Change Password</h2>
          <Form {...passwordForm}>
            <form onSubmit={passwordForm.handleSubmit(onPasswordSave)} className="space-y-5">
              {(["currentPassword", "newPassword", "confirmPassword"] as const).map((fieldName) => {
                const labels: Record<string, string> = {
                  currentPassword: "Current Password",
                  newPassword: "New Password",
                  confirmPassword: "Confirm New Password",
                };
                const showState = fieldName === "currentPassword" ? showCurrent : showNew;
                const toggle = fieldName === "currentPassword"
                  ? () => setShowCurrent((v) => !v)
                  : () => setShowNew((v) => !v);

                return (
                  <FormField
                    key={fieldName}
                    control={passwordForm.control}
                    name={fieldName}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-foreground">{labels[fieldName]}</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <input
                              {...field}
                              type={showState ? "text" : "password"}
                              data-testid={`input-${fieldName}`}
                              className="w-full px-4 py-2.5 pr-10 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                            />
                            <button
                              type="button"
                              onClick={toggle}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                            >
                              {showState ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                          </div>
                        </FormControl>
                        <FormMessage className="text-destructive text-xs" />
                      </FormItem>
                    )}
                  />
                );
              })}
              <div className="flex justify-end">
                <button
                  type="submit"
                  data-testid="button-change-password"
                  className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-lg text-sm font-medium hover:bg-accent transition-colors"
                >
                  <Save className="w-4 h-4" />
                  Update Password
                </button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </AppLayout>
  );
}
