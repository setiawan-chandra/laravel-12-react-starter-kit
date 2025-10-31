<?php

namespace App\Helpers;

use Illuminate\Http\RedirectResponse;

class ResponseHelper
{
    /**
     * Success response with redirect
     *
     * @param string $route
     * @param string $message
     * @param array $params
     * @return RedirectResponse
     */
    public static function success(string $route, string $message, array $params = []): RedirectResponse
    {
        return redirect()->route($route, $params)->with('flash', [
            'type' => 'success',
            'message' => $message
        ]);
    }

    /**
     * Error response with redirect
     *
     * @param string $route
     * @param string $message
     * @param array $params
     * @return RedirectResponse
     */
    public static function error(string $route, string $message, array $params = []): RedirectResponse
    {
        return redirect()->route($route, $params)->with('flash', [
            'type' => 'error',
            'message' => $message
        ]);
    }

    /**
     * Info response with redirect
     *
     * @param string $route
     * @param string $message
     * @param array $params
     * @return RedirectResponse
     */
    public static function info(string $route, string $message, array $params = []): RedirectResponse
    {
        return redirect()->route($route, $params)->with('flash', [
            'type' => 'info',
            'message' => $message
        ]);
    }

    /**
     * Warning response with redirect
     *
     * @param string $route
     * @param string $message
     * @param array $params
     * @return RedirectResponse
     */
    public static function warning(string $route, string $message, array $params = []): RedirectResponse
    {
        return redirect()->route($route, $params)->with('flash', [
            'type' => 'warning',
            'message' => $message
        ]);
    }

    /**
     * Success response with back redirect
     *
     * @param string $message
     * @return RedirectResponse
     */
    public static function successBack(string $message): RedirectResponse
    {
        return back()->with('flash', [
            'type' => 'success',
            'message' => $message
        ]);
    }

    /**
     * Error response with back redirect
     *
     * @param string $message
     * @return RedirectResponse
     */
    public static function errorBack(string $message): RedirectResponse
    {
        return back()->with('flash', [
            'type' => 'error',
            'message' => $message
        ]);
    }
}