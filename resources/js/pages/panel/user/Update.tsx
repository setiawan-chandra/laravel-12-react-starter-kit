import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, router } from '@inertiajs/react';
import { Icon } from '@/components/ui/icon';
import { ArrowLeft, Save } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
    {
        title: 'Users',
        href: '/user',
    },
    {
        title: 'Edit',
        href: '#',
    },
];

// Form validation schema for update
const userUpdateFormSchema = z.object({
    name: z.string().min(3, { message: 'Name must be at least 3 characters' }),
    email: z.string().email({ message: 'Please enter a valid email address' }),
    password: z.string().optional(),
    password_confirmation: z.string().optional(),
    role_id: z.string().min(1, { message: 'Please select a role' }),
}).refine((data) => {
    // Only validate password match if password is provided
    if (data.password && data.password.length > 0) {
        if (data.password.length < 8) {
            return false;
        }
        return data.password === data.password_confirmation;
    }
    return true;
}, {
    message: "Passwords don't match or password must be at least 8 characters",
    path: ["password_confirmation"],
});

type UserUpdateFormValues = z.infer<typeof userUpdateFormSchema>;

type Role = {
    id: string;
    name: string;
};

type User = {
    id: string;
    name: string;
    email: string;
    role_id: string;
};

type Props = {
    user: User;
    roles: Role[];
};

export default function UserUpdate({ user, roles }: Props) {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm<UserUpdateFormValues>({
        resolver: zodResolver(userUpdateFormSchema),
        defaultValues: {
            name: user.name,
            email: user.email,
            password: '',
            password_confirmation: '',
            role_id: user.role_id,
        },
    });

    const selectedRoleId = watch('role_id');

    const onSubmit = (data: UserUpdateFormValues) => {
        setIsSubmitting(true);

        // Remove password fields if empty
        const submitData: any = { ...data };
        if (!submitData.password || submitData.password.length === 0) {
            delete submitData.password;
            delete submitData.password_confirmation;
        }

        router.put(`/user/${user.id}`, submitData, {
            onSuccess: () => {
                // Redirect will be handled by Inertia
            },
            onError: (errors) => {
                console.error('Validation errors:', errors);
                setIsSubmitting(false);
            },
            onFinish: () => {
                setIsSubmitting(false);
            },
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit User" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle>Edit User</CardTitle>
                                <CardDescription>
                                    Update user information and role
                                </CardDescription>
                            </div>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => router.visit('/user')}
                            >
                                <Icon iconNode={ArrowLeft} className="mr-2 size-4" />
                                Back
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            {/* Name Field */}
                            <div className="space-y-2">
                                <Label htmlFor="name">
                                    Name <span className="text-destructive">*</span>
                                </Label>
                                <Input
                                    id="name"
                                    placeholder="Enter user's full name"
                                    {...register('name')}
                                    className={errors.name ? 'border-destructive' : ''}
                                />
                                {errors.name && (
                                    <p className="text-sm text-destructive">
                                        {errors.name.message}
                                    </p>
                                )}
                            </div>

                            {/* Email Field */}
                            <div className="space-y-2">
                                <Label htmlFor="email">
                                    Email <span className="text-destructive">*</span>
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="user@example.com"
                                    {...register('email')}
                                    className={errors.email ? 'border-destructive' : ''}
                                />
                                {errors.email && (
                                    <p className="text-sm text-destructive">
                                        {errors.email.message}
                                    </p>
                                )}
                            </div>

                            {/* Password Field */}
                            <div className="space-y-2">
                                <Label htmlFor="password">
                                    Password <span className="text-muted-foreground text-sm">(Leave blank to keep current password)</span>
                                </Label>
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="Enter new password (min. 8 characters)"
                                    {...register('password')}
                                    className={errors.password ? 'border-destructive' : ''}
                                />
                                {errors.password && (
                                    <p className="text-sm text-destructive">
                                        {errors.password.message}
                                    </p>
                                )}
                            </div>

                            {/* Password Confirmation Field */}
                            <div className="space-y-2">
                                <Label htmlFor="password_confirmation">
                                    Confirm Password
                                </Label>
                                <Input
                                    id="password_confirmation"
                                    type="password"
                                    placeholder="Re-enter new password"
                                    {...register('password_confirmation')}
                                    className={errors.password_confirmation ? 'border-destructive' : ''}
                                />
                                {errors.password_confirmation && (
                                    <p className="text-sm text-destructive">
                                        {errors.password_confirmation.message}
                                    </p>
                                )}
                            </div>

                            {/* Role Field */}
                            <div className="space-y-2">
                                <Label htmlFor="role_id">
                                    Role <span className="text-destructive">*</span>
                                </Label>
                                <Select
                                    value={selectedRoleId}
                                    onValueChange={(value) => setValue('role_id', value)}
                                >
                                    <SelectTrigger
                                        className={errors.role_id ? 'border-destructive' : ''}
                                    >
                                        <SelectValue placeholder="Select a role" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {roles.map((role) => (
                                            <SelectItem key={role.id} value={role.id}>
                                                {role.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.role_id && (
                                    <p className="text-sm text-destructive">
                                        {errors.role_id.message}
                                    </p>
                                )}
                            </div>

                            {/* Submit Buttons */}
                            <div className="flex justify-end gap-4 pt-4">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => router.visit('/user')}
                                    disabled={isSubmitting}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={isSubmitting}>
                                    <Icon iconNode={Save} className="mr-2 size-4" />
                                    {isSubmitting ? 'Updating...' : 'Update User'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
