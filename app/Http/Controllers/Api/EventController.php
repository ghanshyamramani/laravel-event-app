<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class EventController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $today = now()->format('Y-m-d');

        $events = [
            'today' => \App\Models\Event::whereDate('date', $today)->orderBy('time')->get(),
            'future' => \App\Models\Event::whereDate('date', '>', $today)->orderBy('date')->orderBy('time')->get(),
            'past' => \App\Models\Event::whereDate('date', '<', $today)->orderByDesc('date')->orderByDesc('time')->get(),
        ];

        return response()->json($events);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
