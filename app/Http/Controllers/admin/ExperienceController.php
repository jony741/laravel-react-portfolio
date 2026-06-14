<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\Experience;
use App\Models\Profile;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ExperienceController extends Controller
{
    public function getExperience(): Response
    {
        $profile = Profile::first();

        return Inertia::render('admin/experience', [
            'profile' => $profile,
            'experiences' => $profile
                ? Experience::where('profile_id', $profile->id)
                    ->orderBy('sort_order')
                    ->orderByDesc('start_date')
                    ->get()
                : [],
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $profile = Profile::first();

        if (! $profile) {
            return back()->withErrors([
                'profile_id' => 'Please create a profile before adding experience.',
            ]);
        }

        $validated = $this->validateExperience($request);

        Experience::create([
            ...$validated,
            'profile_id' => $profile->id,
            'is_current' => $request->boolean('is_current'),
            'end_date' => $request->boolean('is_current') ? null : ($validated['end_date'] ?? null),
        ]);

        return redirect()->route('admin.experience.showExperienceData');
    }

    public function update(Request $request, Experience $experience): RedirectResponse
    {
        $profile = Profile::first();

        if (! $profile) {
            return back()->withErrors([
                'profile_id' => 'Please create a profile before updating experience.',
            ]);
        }

        $validated = $this->validateExperience($request);

        $experience->update([
            ...$validated,
            'profile_id' => $profile->id,
            'is_current' => $request->boolean('is_current'),
            'end_date' => $request->boolean('is_current') ? null : ($validated['end_date'] ?? null),
        ]);

        return redirect()->route('admin.experience.showExperienceData');
    }

    public function destroy(Experience $experience): RedirectResponse
    {
        $experience->delete();

        return redirect()->route('admin.experience.showExperienceData');
    }

    private function validateExperience(Request $request): array
    {
        return $request->validate([
            'company_name' => ['required', 'string', 'max:255'],
            'position' => ['required', 'string', 'max:255'],
            'location' => ['nullable', 'string', 'max:255'],
            'start_date' => ['required', 'date'],
            'end_date' => ['nullable', 'date', 'after_or_equal:start_date'],
            'is_current' => ['boolean'],
            'responsibility' => ['required', 'string'],
            'sort_order' => ['required', 'integer', 'min:0'],
        ]);
    }
}
