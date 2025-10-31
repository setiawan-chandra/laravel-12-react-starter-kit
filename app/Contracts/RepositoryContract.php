<?php

namespace App\Contracts;

interface RepositoryContract
{
    /**
     * Get all resources.
     *
     * @return \Illuminate\Database\Eloquent\Collection|array
     */
    public function all();
}