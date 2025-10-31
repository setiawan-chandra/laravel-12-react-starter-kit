<?php

namespace App\Repositories;

use App\Models\User;
use App\Repositories\Repository;
use App\Contracts\RepositoryContract;
use Illuminate\Support\Facades\Hash;

class UserRepository extends Repository implements RepositoryContract
{
    /**
     * Construct
     *
     * @param User $user
     */
    public function __construct(User $user)
    {
        parent::__construct($user);
    }

    /**
     * Create a new user
     *
     * @param array $data
     * @return \Illuminate\Database\Eloquent\Model
     */
    public function create(array $data)
    {
        // Remove password_confirmation
        unset($data['password_confirmation']);

        // Hash password if provided
        if (isset($data['password'])) {
            $data['password'] = Hash::make($data['password']);
        }

        return parent::create($data);
    }

    /**
     * Update user
     *
     * @param \Illuminate\Database\Eloquent\Model $model
     * @param array $data
     * @return \Illuminate\Database\Eloquent\Model
     */
    public function update(\Illuminate\Database\Eloquent\Model $model, array $data)
    {
        // Remove password_confirmation
        unset($data['password_confirmation']);

        // Hash password if provided and not empty
        if (isset($data['password']) && !empty($data['password'])) {
            $data['password'] = Hash::make($data['password']);
        } else {
            // Remove password if empty (don't update)
            unset($data['password']);
        }

        return parent::update($model, $data);
    }
}
