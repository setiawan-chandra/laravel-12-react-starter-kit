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
        if (isset($data['password']) && isset($data['password_confirmation'])) {
            $data['password'] = Hash::make($data['password']);
            unset($data['password_confirmation']);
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
        if (isset($data['password']) && isset($data['password_confirmation'])) {
            $data['password'] = Hash::make($data['password']);
            unset($data['password_confirmation']);
        }

        return parent::update($model, $data);
    }
}
