<?php

namespace App\Http\Controllers;

use App\Models\Experience;
use App\Models\Profile;
use App\Models\Project;
use App\Models\StackItem;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        $profile = Profile::first();

        if (! $profile) {
            $profile = (object) [
                'full_name' => 'Khurshid Alam Jony',
                'designation' => 'Full Stack AI Developer',
                'short_description' => 'Full Stack AI Developer with 10+ years of expertise in building innovative software solutions.',
                'experience_summary' => 'Experienced developer specializing in AI integration and enterprise solutions.',
                'avatar_url' => 'assets/default-avatar.jpg',
                'portfolio_github_folder_link' => '#',
                'linked_link' => 'https://www.linkedin.com/in/khurshid-alam-43b4131aa/',
                'twitter_link' => 'https://twitter.com/khurshidalam',
                'email' => 'khurshidalam741@gmail.com',
            ];

            $experiences = collect();
            $projects = collect();
            $stackItems = collect();
        } else {
            $experiences = Experience::where('profile_id', $profile->id)
                ->orderBy('sort_order')
                ->orderByDesc('start_date')
                ->get();

            $projects = Project::where('profile_id', $profile->id)
                ->with('technologies')
                ->orderByDesc('is_featured')
                ->orderBy('sort_order')
                ->orderByDesc('created_at')
                ->get();

            $stackItems = StackItem::where('profile_id', $profile->id)
                ->with('technology')
                ->orderBy('sort_order')
                ->orderByDesc('proficiency_level')
                ->get();
        }

        return Inertia::render('Welcome', [
            'profile' => [
                ...($profile instanceof Profile ? $profile->toArray() : (array) $profile),
                'avatar_src' => $profile instanceof Profile && ! empty($profile->avatar_url)
                    ? asset($profile->avatar_url)
                    : asset('assets/avatars/default-avatar.jpeg'),
            ],
            'experiences' => $experiences,
            'projects' => $projects->map(fn (Project $project) => [
                ...$project->toArray(),
                'thumbnail_src' => $project->thumbnail_url ? asset($project->thumbnail_url) : null,
                'technologies' => $project->technologies,
            ])->values(),
            'stackItems' => $stackItems,
        ]);
    }
}
