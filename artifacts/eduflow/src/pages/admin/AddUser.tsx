import AppLayout from "@/layouts/AppLayout";
import { useLocation } from "wouter";
import { ArrowLeft } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const schema = z.object({
  name: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email is required"),
  role: z.enum(["student", "graduate", "supervisor", "admin"]),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string().min(1, "Please confirm the password"),
}).refine((d) => d.password === d.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

type FormValues = z.infer<typeof schema>;

const ROLES = [
  { value: "student", label: "Student", desc: "Undergraduate student with task and study management" },
  { value: "graduate", label: "Graduate Student", desc: "Student with graduation project tracking" },
  { value: "supervisor", label: "Supervisor", desc: "Faculty member who supervises graduation projects" },
  { value: "admin", label: "Administrator", desc: "System administrator with full access" },
];

export default function AddUser() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", role: "student", password: "", confirmPassword: "" },
  });

  const onSubmit = (values: FormValues) => {
    toast({
      title: "User created",
      description: `${values.name} has been added as a ${values.role} successfully.`,
    });
    setLocation("/admin/users");
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <button
            data-testid="button-back-users"
            onClick={() => setLocation("/admin/users")}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to User Management
          </button>
          <h1 className="text-2xl font-bold text-secondary">Add New User</h1>
          <p className="text-muted-foreground text-sm mt-1">Create a new user account in the EduFlow system</p>
        </div>

        <div className="bg-white border border-border rounded-xl p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-foreground">Full Name *</FormLabel>
                    <FormControl>
                      <input
                        {...field}
                        data-testid="input-user-name"
                        placeholder="e.g. Sarah Ahmed"
                        className="w-full px-4 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </FormControl>
                    <FormMessage className="text-destructive text-xs" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-foreground">Email Address *</FormLabel>
                    <FormControl>
                      <input
                        {...field}
                        type="email"
                        data-testid="input-user-email"
                        placeholder="user@university.edu"
                        className="w-full px-4 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </FormControl>
                    <FormMessage className="text-destructive text-xs" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="role"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-foreground">Role *</FormLabel>
                    <div className="grid grid-cols-2 gap-3">
                      {ROLES.map((r) => (
                        <label
                          key={r.value}
                          data-testid={`radio-role-${r.value}`}
                          className={`flex items-start gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                            field.value === r.value
                              ? "border-accent bg-accent/5"
                              : "border-border hover:border-accent/40"
                          }`}
                        >
                          <input
                            type="radio"
                            className="mt-0.5 accent-[#6C4FBF]"
                            value={r.value}
                            checked={field.value === r.value}
                            onChange={() => field.onChange(r.value)}
                          />
                          <div>
                            <p className="font-medium text-sm text-foreground">{r.label}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">{r.desc}</p>
                          </div>
                        </label>
                      ))}
                    </div>
                    <FormMessage className="text-destructive text-xs" />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-foreground">Password *</FormLabel>
                      <FormControl>
                        <input
                          {...field}
                          type="password"
                          data-testid="input-user-password"
                          placeholder="Min. 6 characters"
                          className="w-full px-4 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        />
                      </FormControl>
                      <FormMessage className="text-destructive text-xs" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-foreground">Confirm Password *</FormLabel>
                      <FormControl>
                        <input
                          {...field}
                          type="password"
                          data-testid="input-user-confirm-password"
                          placeholder="Repeat password"
                          className="w-full px-4 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        />
                      </FormControl>
                      <FormMessage className="text-destructive text-xs" />
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  data-testid="button-cancel-add-user"
                  onClick={() => setLocation("/admin/users")}
                  className="flex-1 py-2.5 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  data-testid="button-submit-add-user"
                  className="flex-1 py-2.5 bg-primary text-white rounded-lg text-sm font-medium hover:bg-accent transition-colors"
                >
                  Create User
                </button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </AppLayout>
  );
}
