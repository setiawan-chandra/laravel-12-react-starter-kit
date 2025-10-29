<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Role;

class RoleTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Role::factory()->create([
            'name' => 'Superadmin',
            'level' => 1,
        ]);
        Role::factory()->create([
            'name' => 'Admin',
            'level' => 2,
        ]);
        Role::factory()->create([
            'name' => 'User',
            'level' => 3,
        ]);
    }
}
