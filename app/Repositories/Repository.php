<?php

namespace App\Repositories;

use Illuminate\Database\Eloquent\Model;

abstract class Repository
{
    /**
     * The Eloquent model instance.
     *
     * @var \Illuminate\Database\Eloquent\Model
     */
    protected Model $model;

    /**
     * Construct
     *
     * @param Model $model
     */
    public function __construct(Model $model)
    {
        $this->model = $model;
    }

    /**
     * Create a new resource in storage.
     *
     * @param  array  $data
     * @return \Illuminate\Database\Eloquent\Model
     */
    public function create(array $data)
    {
        return $this->model->create($data);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Database\Eloquent\Model  $model
     * @param  array  $data
     * @return bool
     */
    public function update(\Illuminate\Database\Eloquent\Model $model, array $data)
    {
        $model->update($data);

        return $model;
    }

    /**
     * Delete the specified resource from storage.
     *
     * @param  \Illuminate\Database\Eloquent\Model  $model
     * @return bool|null
     */
    public function delete(\Illuminate\Database\Eloquent\Model $model)
    {
        return $model->delete();
    }

    /**
     * Get all resources.
     *
     * @return \Illuminate\Database\Eloquent\Collection
     */
    public function all()
    {
        return $this->model->all();
    }
}