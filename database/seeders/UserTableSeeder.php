<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Kastanaz\Lutility\Models\Role;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;

class UserTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::factory()->create([
            'name' => 'SuperAdmin',
            'email' => 'superadmin@djgroup.com',
            'password' => bcrypt('Dragon123@'),
            'role_id' => Role::where('level', 1)->first()->id
        ]);
    }
}
