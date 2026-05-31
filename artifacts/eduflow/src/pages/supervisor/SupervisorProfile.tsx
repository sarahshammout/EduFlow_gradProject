import AppLayout from "@/layouts/AppLayout";
import { useAuth } from "@/contexts/AuthContext";
import { Save, Camera } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  department: z.string().min(1, "Department is required"),
  specialization: z.string().min(1, "Specialization is required"),
});

type FormValues = z.infer<typeof schema>;

export default function SupervisorProfile() {
  const { currentUser } = useAuth();
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: currentUser?.name || "",
      email: currentUser?.email || "",
      department: "Computer Science",
      specialization: "Software Engineering & AI",
    },
  });

  const onSubmit = (_v: FormValues) => {
    toast({ title: "Profile updated", description: "Your supervisor profile has been saved." });
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-secondary">Profile & Settings</h1>
          <p className="text-muted-foreground text-sm mt-1">Manage your supervisor account</p>
        </div>

        <div className="bg-white border border-border rounded-xl p-8 flex items-center gap-6">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center text-white text-2xl font-bold">
              {currentUser?.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
            </div>
            <button className="absolute bottom-0 right-0 w-7 h-7 bg-accent text-white rounded-full flex items-center justify-center">
              <Camera className="w-3.5 h-3.5" />
            </button>
          </div>
          <div>
            <h2 className="text-xl font-bold text-secondary">{currentUser?.name}</h2>
            <p className="text-muted-foreground text-sm">{currentUser?.email}</p>
            <span className="mt-2 inline-block text-xs font-medium bg-primary/10 text-primary px-3 py-1 rounded-full">
              Supervisor
            </span>
          </div>
        </div>

        <div className="bg-white border border-border rounded-xl p-6">
          <h2 className="font-semibold text-secondary mb-5">Academic Information</h2>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              {(["name", "email", "department", "specialization"] as const).map((fieldName) => {
                const labels: Record<string, string> = {
                  name: "Full Name",
                  email: "Email Address",
                  department: "Department",
                  specialization: "Area of Specialization",
                };
                return (
                  <FormField
                    key={fieldName}
                    control={form.control}
                    name={fieldName}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-foreground">{labels[fieldName]}</FormLabel>
                        <FormControl>
                          <input
                            {...field}
                            data-testid={`input-${fieldName}`}
                            className="w-full px-4 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                          />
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
      </div>
    </AppLayout>
  );
}
