import { Form, Head } from '@inertiajs/react';
import ProfileController from '@/actions/App/Http/Controllers/admin/ProfileController';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { showProfile } from '@/routes/admin/profile';

type Profile = {
    id: number;
    full_name: string;
    designation: string;
    short_description: string | null;
    experience_summary: string | null;
    avatar_url: string | null;
    portfolio_github_folder_link: string | null;
    linked_link: string | null;
    email: string | null;
    is_active: boolean;
} | null;

type PageProps = {
    profile: Profile;
};

export default function AdminProfile({ profile }: PageProps) {
    return (
        <>
            <Head title="Profile" />

            <div className="space-y-6 px-4 py-6">
                <Heading
                    title="Profile"
                    description={
                        profile
                            ? 'Update your portfolio profile information.'
                            : 'Create your portfolio profile.'
                    }
                />

                <Form
                    {...ProfileController.store.form()}
                    options={{
                        preserveScroll: true,
                    }}
                    className="max-w-2xl space-y-6"
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-2">
                                <Label htmlFor="full_name">Full name</Label>
                                <Input
                                    id="full_name"
                                    name="full_name"
                                    defaultValue={profile?.full_name ?? ''}
                                    required
                                    autoComplete="name"
                                    placeholder="John Doe"
                                />
                                <InputError message={errors.full_name} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="designation">Designation</Label>
                                <Input
                                    id="designation"
                                    name="designation"
                                    defaultValue={profile?.designation ?? ''}
                                    required
                                    placeholder="Full Stack Developer"
                                />
                                <InputError message={errors.designation} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    defaultValue={profile?.email ?? ''}
                                    autoComplete="email"
                                    placeholder="you@example.com"
                                />
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="short_description">
                                    Short description
                                </Label>
                                <textarea
                                    id="short_description"
                                    name="short_description"
                                    defaultValue={
                                        profile?.short_description ?? ''
                                    }
                                    rows={3}
                                    placeholder="A short tagline that appears on the home page."
                                    className="border-input bg-transparent ring-offset-background placeholder:text-muted-foreground focus-visible:ring-ring flex w-full rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                                />
                                <InputError
                                    message={errors.short_description}
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="experience_summary">
                                    Experience summary
                                </Label>
                                <textarea
                                    id="experience_summary"
                                    name="experience_summary"
                                    defaultValue={
                                        profile?.experience_summary ?? ''
                                    }
                                    rows={6}
                                    placeholder="A longer summary of your experience and skills."
                                    className="border-input bg-transparent ring-offset-background placeholder:text-muted-foreground focus-visible:ring-ring flex w-full rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                                />
                                <InputError
                                    message={errors.experience_summary}
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="avatar_url">Avatar URL</Label>
                                <Input
                                    id="avatar_url"
                                    name="avatar_url"
                                    type="url"
                                    defaultValue={profile?.avatar_url ?? ''}
                                    placeholder="https://example.com/avatar.png"
                                />
                                <InputError message={errors.avatar_url} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="linked_link">
                                    LinkedIn URL
                                </Label>
                                <Input
                                    id="linked_link"
                                    name="linked_link"
                                    type="url"
                                    defaultValue={profile?.linked_link ?? ''}
                                    placeholder="https://linkedin.com/in/username"
                                />
                                <InputError message={errors.linked_link} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="portfolio_github_folder_link">
                                    Portfolio GitHub folder link
                                </Label>
                                <Input
                                    id="portfolio_github_folder_link"
                                    name="portfolio_github_folder_link"
                                    type="url"
                                    defaultValue={
                                        profile?.portfolio_github_folder_link ??
                                        ''
                                    }
                                    placeholder="https://github.com/user/portfolio"
                                />
                                <InputError
                                    message={
                                        errors.portfolio_github_folder_link
                                    }
                                />
                            </div>

                            <div className="flex items-center gap-3">
                                <Checkbox
                                    id="is_active"
                                    name="is_active"
                                    defaultChecked={
                                        profile ? profile.is_active : true
                                    }
                                    value="1"
                                />
                                <Label htmlFor="is_active">
                                    Active (use this profile on the public site)
                                </Label>
                                <InputError message={errors.is_active} />
                            </div>

                            <div className="flex items-center gap-4">
                                <Button
                                    type="submit"
                                    disabled={processing}
                                    data-test="save-profile-button"
                                >
                                    {profile
                                        ? 'Update profile'
                                        : 'Create profile'}
                                </Button>
                            </div>
                        </>
                    )}
                </Form>
            </div>
        </>
    );
}

AdminProfile.layout = {
    breadcrumbs: [
        {
            title: 'Profile',
            href: showProfile(),
        },
    ],
};
